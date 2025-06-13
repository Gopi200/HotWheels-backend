import { AccountCreationData } from "../model/accountcreationdata";
import { LoginData } from "../model/logindata";
import { PasswordChange } from "../model/passwordchange";
import { Role } from "../model/role";
import { UpdateUser } from "../model/updateuser";
import { UserData } from "../model/userdata";

/**
 * Factory to create businessmodels.
 * @author Finn Tigchelaar
 */
export class UserModelFactory {
	private static obj: UserModelFactory | null = null;

	private constructor() {}

	/**
	 * This function makes this class a singleton.
	 * @returns The endpointfactory singleton object
	 * @author Finn Tigchelaar
	 */
	public static initializer(): UserModelFactory {
		if (UserModelFactory.obj == null) {
			UserModelFactory.obj = new UserModelFactory();
		}

		return UserModelFactory.obj;
	}

	/**
	 * Creates an LoginData object and returns it.
	 * @param email is the email of the user.
	 * @param password is the password of the user.
	 * @returns a logindata object.
	 * @author Finn Tigchelaar
	 */
	public createLoginData(email: string, password: string): LoginData {
		return new LoginData(email, password);
	}

	/**
	 * Creates an AccountCreationData object and returns it.
	 * @param email is the email of the user.
	 * @param firstname is the firstname of the user.
	 * @param lastname is the lastname of the user.
	 * @param department is the department of the user.
	 * @returns a AccountCreationData object.
	 * @author Finn Tigchelaar
	 */
	public createAccountCreationData(email: string, firstname: string, lastname: string, department: string): AccountCreationData {
		return new AccountCreationData(email, firstname, lastname, department);
	}

	/**
	 * Creates an PasswordChange object and returns it.
	 * @param email is the email of the user.
	 * @param oldPassword is the oldPassword of the user.
	 * @returns a PasswordChange object.
	 * @author Finn Tigchelaar
	 */
	public createPasswordChange(email: string, oldPassword: string): PasswordChange {
		return new PasswordChange(email, oldPassword);
	}

	/**
	 * Creates an UserData object and returns it.
	 * @param email is the email of the user.
	 * @param password is the password of the user.
	 * @param role is the role of the user.
	 * @param firstname is the firstname of the user.
	 * @param lastname is the lastname of the user.
	 * @param department is the department of the user.
	 * @param emission is the emission of the user.
	 * @returns a UserData object.
	 * @author Finn Tigchelaar
	 */
	public createUserData(email: string, password: string, role: string, firstname: string, lastname: string, department: string, emission?: number): UserData {
		return new UserData(email, password, role, firstname, lastname, department, emission);
	}

	/**
	 * Creates an UpdateUser object and returns it.
	 * @param email is the email of the user.
	 * @param deparment is the department of the user.
	 * @param role is the role of the user.
	 * @returns a UpdateUser object
	 * @author Finn Tigchelaar
	 */
	public createUpdateUser(email: string, deparment: string, role: string): UpdateUser {
		return new UpdateUser(email, deparment, role);
	}

	/**
	 * Creates an Role object and returns it.
	 * @param role is the role.
	 * @returns a Role object
	 * @author Finn Tigchelaar
	 */
	public createRole(role: string): Role {
		return new Role(role);
	}
}
