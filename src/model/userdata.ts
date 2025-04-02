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

    /**
     * Creates an instance of UserData.
     * @author Finn Tigchelaar
     * @param {string} email
     * @param {string} password
     * @param {string} [role]
     * @memberof UserData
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