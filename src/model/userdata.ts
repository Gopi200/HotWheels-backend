import { isEmail } from "validator";

/**
 * Is the class to make an userobject.
 * @author Finn Tigchelaar
 */
export class UserData {
    private _email: string;
    private _password: string;
    private _role: string;
    private _firstname: string;
    private _lastname: string;
    private _department: string;
    private _emission?: number;

    /**
     * Creates a instance of userdata.
     * @param email is the email of the user.
     * @param password is the password of the user.
     * @param role is the role of the user.
     * @param firstname is the firstname of the user.
     * @param lastname is the lastname of the user.
     * @param department is the department of the user.
     * @param emission is the emission of the user.
     * @author Finn Tigchelaar
     */
    public constructor(email: string, password: string, role: string, firstname: string, lastname: string, department: string, emission?: number) {
        this._email = email;
        this._password = password;
        this._role = role;
        this._firstname = firstname;
        this._lastname = lastname;
        this._department = department;
        this._emission = emission ?? 0;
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
    public get emission(): number | undefined {
        if (this._emission !== undefined) {
            return this._emission;
        }

        throw new Error("Used department when undefined");
    }
    private set emission(value: number | undefined) {
        this._emission = value;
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
