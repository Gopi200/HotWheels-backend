import { UserData } from "../model/userdata";
import * as passwordUtil from "../util/password";
import { Err, Ok, Result } from "../util/result";
import { ReturnBody, SessionManager } from "../util/sessionmanager";
import { UserMysql } from "../data/models/usermysql";
import { UserSequilize } from "../data/models/user.sequelize";
import { ResponseBodyLogin, UserCount } from "../util/jsonobjects";
import { UserDatabase } from "../data/interfaces/userdatabase";
import { LoginData } from "../model/logindata";
import { AccountCreationData } from "../model/accountcreationdata";

/**
 * Is the service class for users.
 * @author Finn Tigchelaar
 */
export class UserService {
    private databaseUserObject: UserDatabase;

    /**
     * Creates an instance of UserService.
     * @param databaseUserObject An object of the user database implementation currently in use
     * @author Finn Tigchelaar
     */
    public constructor(databaseUserObject?: UserDatabase) {
        if (databaseUserObject) {
            this.databaseUserObject = databaseUserObject;
        } else {
            this.databaseUserObject = process.env.DATABASE_TYPE === "sequelize" ? new UserSequilize() : new UserMysql();
        }
    }

    /**
     * Handles the business logic of the login.
     * @param email The email of the user who is logging in
     * @param password The password of the user who is logging in
     * @returns A result containing a login response body
     * @author Finn Tigchelaar
     */
    public async handleLogin(email: string, password: string): Promise<Result<ResponseBodyLogin>> {
        const loginData: LoginData = new LoginData(email, password);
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
     * @param id is the id of the page in the frontend.
     * @returns a userdata object array
     * @author Finn Tigchelaar
     */
    public async handleAccounts(id: number): Promise<Result<UserData[]>> {
        const offset: number = id * 50;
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
     * Handles the business logic of the account creation.
     * @param email of the new account.
     * @param firstname of the new account.
     * @param lastname of the new account.
     * @param department of the new account.
     * @returns The password of the new account.
     * @author Finn Tigchelaar
     */
    public async handleAccountCreation(email: string, firstname: string, lastname: string, department: string): Promise<Result<{ password: string; }>> {
        const newAccount: AccountCreationData = new AccountCreationData(email, firstname, lastname, department);

        if (newAccount.newAccountVerify()) {
            await newAccount.makeHash(newAccount.password);
            const result: Result<void> = await this.databaseUserObject.createUser(newAccount);

            if (result.isOk()) {
                return new Ok({ password: newAccount.password });
            }

            return new Err(...result.getErr());
        }

        return new Err(400, "Invalid credentials");
    }

    /**
     * Deletes a session from the session manager.
     * @param sessionId The id of the session to be deleted
     * @returns Whether a session exists
     * @author Robin Walthuis
     */
    public handleLogout(sessionId: string): Result {
        const sessionManager: SessionManager = SessionManager.initializer();

        if (sessionManager.validateSession(sessionId)) {
            SessionManager.initializer().deleteSession(sessionId);
            return new Ok();
        } else {
            return new Err(401);
        }
    }
}