import { randomBytes } from "crypto";
import { hashWithArgon } from "../util/password";
import { LoginData } from "./logindata";

/**
 * Is the class to make an accountcreationobject.
 * @author Finn Tigchelaar
 */
export class AccountCreationData extends LoginData {
	private _firstname: string;
	private _lastname: string;
	private _department: string;
	private _hash: string;

	/**
	 * Creates a instance of userdata.
	 * @param email is the email of the user.
	 * @param firstname is the firstname of the user.
	 * @param lastname is the lastname of the user.
	 * @param department is the department of the user.
	 * @author Finn Tigchelaar
	 */
	public constructor(email: string, firstname: string, lastname: string, department: string) {
		super(email, "");
		this.password = this.generateNewPassword();
		this._firstname = firstname;
		this._lastname = lastname;
		this._department = department;
		this._hash = "";
	}

	public get firstname(): string {
		return this._firstname;
	}
	private set firstname(value: string) {
		this._firstname = value;
	}
	public get lastname(): string {
		return this._lastname;
	}
	private set lastname(value: string) {
		this._lastname = value;
	}
	public get department(): string {
		return this._department;
	}
	private set department(value: string) {
		this._department = value;
	}
	public get hash(): string {
		return this._hash;
	}
	private set hash(value: string) {
		this._hash = value;
	}

	/**
	 * Checks if firstname, lastname and department is empty.
	 * @returns a boolean
	 * @author Finn Tigchelaar
	 */
	private checkEmpty(): boolean {
		if (!this.firstname || !this.lastname || !this.department) {
			return false;
		}

		return true;
	}

	/**
	 * Calls the emailverifier and passwordverifier function to verify the data in the object.
	 * @returns Whether both the email and password are valid
	 * @author Finn Tigchelaar
	 */
	public newAccountVerify(): boolean {
		return this.verify() && this.checkEmpty() && this.firstname.length <= 100 && this.lastname.length <= 100;
	}

	/**
	 * Generates a string of uppercase characters.
	 * @param length for the string.
	 * @returns a random string with uppercase characters.
	 * @author Finn Tigchelaar
	 */
	private generateUppercase(length: number): string {
		// This is the pool of characters where there will be picked from.
		const chars: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
		// This gives you random bytes with the length thats been given, a bite ranges from 0-255.
		const bytes: Buffer = randomBytes(length);
		let result: string = "";

		for (let i: number = 0; i < length; i++) {
			// For each byte it will set it to one of the custom charset.
			result += chars[bytes[i] % chars.length];
		}

		return result;
	}

	/**
	 * Generates a random string.
	 * @returns a random string.
	 * @author Finn Tigchelaar
	 */
	public generateNewPassword(): string {
		const randomNumber: string = Math.floor(Math.random() * 10).toString();
		const randomLowerCase: string = this.generateUppercase(8).toLowerCase();
		const randomUpperCase: string = this.generateUppercase(8);
		return randomUpperCase + randomLowerCase + randomNumber;
	}

	/**
	 * Generates a hash with given password.
	 * @param password that was generated with the function newpasswordgenerator.
	 * @returns a hashed password.
	 * @author Finn Tigchelaar
	 */
	public async makeHash(password: string): Promise<void> {
		const newHash: string | null = await hashWithArgon(password);

		if (newHash === null) {
			throw Error("Returns null");
		}

		this.hash = newHash;
	}
}
