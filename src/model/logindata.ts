import { isEmail } from "validator";

/**
 * Is the class to make an userobject.
 * @author Finn Tigchelaar
 */
export class LoginData {
    private _email: string;
    private _password: string;

    /**
     * Creates a instance of userdata.
     * @param email is the email of the user.
     * @param password is the password of the user.
     * @author Finn Tigchelaar
     */
    public constructor(email: string, password: string) {
        this._email = email;
        this._password = password;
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
