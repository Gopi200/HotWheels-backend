import { hashWithArgon } from "../util/password";
import { BusinessModel } from "./businessmodel";

/**
 * Class to make an passwordchange object
 * @author Finn Tigchelaar
 */
export class PasswordChange extends BusinessModel {
	private _email: string;
	private _oldPassword: string;
	private _newPassword: string;

	public constructor(email: string, oldPassword: string) {
		super();
		this._email = email;
		this._oldPassword = oldPassword;
		this._newPassword = "";
	}
	public get email(): string {
		return this._email;
	}
	private set email(value: string) {
		this._email = value;
	}
	public get oldPassword(): string {
		return this._oldPassword;
	}
	private set oldPassword(value: string) {
		this._oldPassword = value;
	}
	public get newPassword(): string {
		return this._newPassword;
	}
	private set newPassword(value: string) {
		this._newPassword = value;
	}

	/**
	 * Verifies the password of a user.
	 * @param password is the password that needs to be verified
	 * @returns Whether the password is valid
	 * @author Finn Tigchelaar
	 */
	public verifyPassword(password: string): boolean {
		const regex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
		return regex.test(password);
	}

	/**
	 * Generates a hash with given password.
	 * @param newPassword is the password that the user want.
	 * @author Finn Tigchelaar
	 */
	public async setHash(newPassword: string): Promise<void> {
		const hash: string | null = await hashWithArgon(newPassword);

		if (hash === null) {
			throw Error("Returns null");
		}

		this.newPassword = hash;
	}
}
