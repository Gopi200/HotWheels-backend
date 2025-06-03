import { UserData } from "../model/userdata";
import * as passwordUtil from "../util/password";
import { Err, Ok, Result } from "../util/result";
import { ReturnBody, SessionManager } from "../util/sessionmanager";
import { ResponseBodyLogin, UserCount } from "../util/jsonobjects";
import { UserDatabase } from "../data/interfaces/userdatabase";
import { PasswordChange } from "../model/passwordchange";
import { LoginData } from "../model/logindata";
import { AccountCreationData } from "../model/accountcreationdata";
import { UserModelFactory } from "../util/usermodelfactory";
import { UpdateUser } from "../model/updateuser";
import { Role } from "../model/role";

/**
 * Is the service class for users.
 * @author Finn Tigchelaar
 */
export class UserService {
	private factory: UserModelFactory = UserModelFactory.initializer();

	/**
	 * Creates an instance of UserService.
	 * @param databaseUserObject An object of the user database implementation currently in use
	 * @author Finn Tigchelaar
	 */
	public constructor(private databaseUserObject: UserDatabase) {}

	/**
	 * Handles the business logic of the login.
	 * @param email The email of the user who is logging in
	 * @param password The password of the user who is logging in
	 * @returns A result containing a login response body
	 * @author Finn Tigchelaar
	 */
	public async handleLogin(email: string, password: string): Promise<Result<ResponseBodyLogin>> {
		const loginData: LoginData = this.factory.createLoginData(email, password);
		const sessions: SessionManager = SessionManager.initializer();

		if (loginData.verify()) {
			const result: Result<UserData> = await this.databaseUserObject.getUserByEmail(email);

			if (result.isOk()) {
				if (await passwordUtil.verifyPasswordWithArgon(result.unwrap().password, password)) {
					const session: ReturnBody = sessions.createSession(result.unwrap().email, result.unwrap().role).unwrap();
					const response: ResponseBodyLogin = { sessionId: session.sessionId, expiryTime: session.expiryTime, role: result.unwrap().role };
					return new Ok(response);
				}
			}
		}

		return new Err(401, "Invalid email/password");
	}

	/**
	 * Handles the business logic of the accountlist.
	 * @param pageId is the id of the page in the frontend.
	 * @returns a userdata object array
	 * @author Finn Tigchelaar
	 */
	public async handleAccounts(pageId: number): Promise<Result<UserData[]>> {
		const offset: number = pageId * 50;
		return this.databaseUserObject.getUsers(offset);
	}

	/**
	 * Handles the business logic of the accountlistamount.
	 * @returns a usercount object.
	 * @author Finn Tigchelaar
	 */
	public async handleAccountAmount(): Promise<Result<UserCount>> {
		return this.databaseUserObject.getUsersAmount();
	}

	/**
	 * Handles the business logic of the password change.
	 * @param oldPassword is the password the user already has.
	 * @param newPassword is the new password the user wants.
	 * @param email is the email of the user.
	 * @returns a result type.
	 * @author Finn Tigchelaar
	 */
	public async handlePasswordChange(oldPassword: string, newPassword: string, email: string): Promise<Result> {
		const passwords: PasswordChange = this.factory.createPasswordChange(email, oldPassword);
		await passwords.setHash(newPassword);

		if (!passwords.verifyPassword(newPassword)) {
			return new Err(400, "Does not meet the minimum requirements");
		}

		const result: Result<UserData> = await this.databaseUserObject.getUserByEmail(email);

		if (!(await passwordUtil.verifyPasswordWithArgon(result.unwrap().password, oldPassword))) {
			return new Err(400, "Invalid credentials");
		}

		return this.databaseUserObject.updatePassword(passwords);
	}

	/**
	 * Handles the business logic of the account creation.
	 * @param email of the new account.
	 * @param firstname of the new account.
	 * @param lastname of the new account.
	 * @param department of the new account.
	 * @returns The password of the new account.
	 * @author Finn Tigchelaar
	 */
	public async handleAccountCreation(email: string, firstname: string, lastname: string, department: string): Promise<Result<{ password: string }>> {
		const newAccount: AccountCreationData = this.factory.createAccountCreationData(email, firstname, lastname, department);

		if (newAccount.newAccountVerify()) {
			await newAccount.makeHash(newAccount.password);
			const result: Result = await this.databaseUserObject.createUser(newAccount);

			if (result.isOk()) {
				return new Ok({ password: newAccount.password });
			}

			return new Err(...result.getErr());
		}

		return new Err(400, "Invalid credentials");
	}

	/**
	 * Handles the business logic of the account deletion.
	 * @param email is the email of the user that needs to be deleted.
	 * @returns an object of type result.
	 * @author Finn Tigchelaar
	 */
	public async handleAccountDeletion(email: string): Promise<Result> {
		if (!email) {
			throw new Error("Email is required");
		}

		return this.databaseUserObject.deleteUserAccount(email);
	}

	/**
	 * Handles the business logic of the account deletion.
	 * @param email is the email of the user u want to update.
	 * @param department is the new department of the user u want to update.
	 * @param role is the new role of the user u want to update.
	 * @returns an object of type result.
	 * @author Finn Tigchelaar
	 */
	public async handleAccountUpdate(email: string, department: string, role: string): Promise<Result> {
		const userData: UpdateUser = this.factory.createUpdateUser(email, department, role);

		return this.databaseUserObject.updateUserAccount(userData);
	}

	/**
	 * Handles the business logic of the Roles.
	 * @returns a usercount object.
	 * @author Finn Tigchelaar
	 */
	public async handleRoles(): Promise<Result<Role[]>> {
		return this.databaseUserObject.getAllRoles();
	}

	/**
	 * Deletes a session from the session manager.
	 * @param sessionId The id of the session to be deleted
	 * @returns Whether a session exists
	 * @author Robin Walthuis
	 */
	public handleLogout(sessionId: string): Result {
		const sessionManager: SessionManager = SessionManager.initializer();

		if (sessionManager.getInfoBySession(sessionId)) {
			sessionManager.deleteSession(sessionId);
			return new Ok();
		} else {
			return new Err(401);
		}
	}
}
