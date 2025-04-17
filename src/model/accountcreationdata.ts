import { isEmail } from "validator";
import { randomBytes } from "crypto";
import { hashWithArgon } from "../util/password";

/**
 * Is the class to make an userobject.
 * @author Finn Tigchelaar
 */
export class AccountCreationData {
    private _email: string;
    private _firstname: string;
    private _lastname: string;
    private _department: string;
    private _password: string;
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
        this._email = email;
        this._firstname = firstname;
        this._lastname = lastname;
        this._department = department;
        this._password = this.newPasswordGenerator();
        this._hash = "";
    }

    public get email(): string {
        return this._email;
    }
    private set email(value: string) {
        this._email = value;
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
    public get password(): string {
        return this._password;
    }
    private set password(value: string) {
        this._password = value;
    }
    public get hash(): string {
        return this._hash;
    }
    private set hash(value: string) {
        this._hash = value;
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
     * Checks if firstname, lastname and department is empty.
     * @returns a boolean
     * @author Finn Tigchelaar
     */
    private emptyChecker(): boolean {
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
        return this.emailVerifier() && this.emptyChecker();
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
     * Generates a string of lowercase characters.
     * @param length for the string.
     * @returns a random string with lowercase characters.
     * @author Finn Tigchelaar
     */
    private generateLowercase(length: number): string {
        const chars: string = "abcdefghijklmnopqrstuvwxyz";
        const bytes: Buffer = randomBytes(length);
        let result: string = "";

        for (let i: number = 0; i < length; i++) {
            result += chars[bytes[i] % chars.length];
        }

        return result;
    }

    /**
     * Generates a random string.
     * @returns a random string.
     * @author Finn Tigchelaar
     */
    public newPasswordGenerator(): string {
        const randomNumber: string = Math.floor(Math.random() * 10).toString();
        const randomLowerCase: string = this.generateLowercase(8);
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