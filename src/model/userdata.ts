import { isEmail } from "validator";

/**
 * Is the class to make an userobject.
 * @author Finn Tigchelaar
 * @export
 * @class UserData
 */
export class UserData {
    private _email: string;
    private _password: string;
    private _role?: string;
    private _firstname?: string;
    private _lastname?: string;
    private _department?: string;

    /**
     * Creates an instance of UserData.
     * @author Finn Tigchelaar
     * @param {string} email
     * @param {string} password
     * @param {string} [role]
     * @memberof UserData
     */
    public constructor(email: string, password: string, role?: string, firstname?: string, lastname?: string, department?: string) {
        this._email = email;
        this._password = password;
        this._role = role;
        this._firstname = firstname;
        this._lastname = lastname;
        this._department = department;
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
        throw new Error("Used role when undefined");
    }
    private set role(value: string) {
        this._role = value;
    }
    public get firstname(): string {
        if (this._firstname !== undefined) {
            return this._firstname;
        }
        throw new Error("Used firstname when undefined");
    }
    private set firstname(value: string) {
        this._firstname = value;
    }
    public get lastname(): string {
        if (this._lastname !== undefined) {
            return this._lastname;
        }
        throw new Error("Used lastname when undefined");
    }
    private set lastname(value: string) {
        this._lastname = value;
    }
    public get department(): string {
        if (this._department !== undefined) {
            return this._department;
        }
        throw new Error("Used department when undefined");
    }
    private set department(value: string) {
        this._department = value;
    }


    /**
     * Verifies the email using the isEmail function.
     * @author Finn Tigchelaar
     * @private
     * @return {*}  {boolean}
     * @memberof UserData
     */
    private emailVerifier(): boolean {
        if (this.email !== null) {
            return isEmail(this.email);
        }
        return false;
    }

    /**
     * Verifies the password of a user.
     * @author Finn Tigchelaar
     * @private
     * @return {*}  {boolean}
     * @memberof UserData
     */
    private passwordVerifier(): boolean {
        const regex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return regex.test(this.password);
    }

    /**
     * Calls the emailverifier and passwordverifier function to verify the data in the object.
     * @author Finn Tigchelaar
     * @return {*}  {boolean}
     * @memberof UserData
     */
    public verify(): boolean {
        return this.emailVerifier() && this.passwordVerifier();
    }
}