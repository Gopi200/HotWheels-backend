import { isEmail } from "validator";

/**
 * Is the class to make an userobject.
 * @author Finn Tigchelaar
 */
export class UserData {
	private _email: string;
	private _password: string;
	private _role?: string;

	/**
	 * Creates an instance of UserData.
	 * @param email The users email address
	 * @param password The users password
	 * @param role The users role
	 * @author Finn Tigchelaar
	 */
	public constructor(email: string, password: string, role?: string) {
		this._email = email;
		this._password = password;
		this._role = role;
	}

	public get email(): string {
		return this._email;
	}
	private set email(value: string) {
		this._email = value;
	}
	public get password(): string {
		return this._password;
	}
	private set password(value: string) {
		this._password = value;
	}
	public get role(): string {
		if (this._role !== undefined) {
			return this._role;
		}

		throw new Error("This is wrong");
	}
	private set role(value: string) {
		this._role = value;
	}

	/**
	 * Verifies the email using the isEmail function.
	 * @returns Whether the email is valid
	 * @author Finn Tigchelaar
	 */
	private emailVerifier(): boolean {
		if (this.email !== null) {
			return isEmail(this.email);
		}

		return false;
	}

	/**
	 * Verifies the password of a user.
	 * @returns Whether the password is valid
	 * @author Finn Tigchelaar
	 */
	private passwordVerifier(): boolean {
		const regex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
		return regex.test(this.password);
	}

	/**
	 * Calls the emailverifier and passwordverifier function to verify the data in the object.
	 * @returns Whether both the email and password are valid
	 * @author Finn Tigchelaar
	 */
	public verify(): boolean {
		return this.emailVerifier() && this.passwordVerifier();
	}
}
