import { BusinessModel } from "./businessmodel";

/**
 * Class to make an updateUser object
 * @author Finn Tigchelaar
 */
export class UpdateUser extends BusinessModel {
	private _email: string;
	private _department: string;
	private _role: string;

	public constructor(email: string, department: string, role: string) {
		super();
		this._email = email;
		this._department = department;
		this._role = role;
		this.verify();
	}

	public get email(): string {
		return this._email;
	}
	private set email(value: string) {
		this._email = value;
	}
	public get department(): string {
		return this._department;
	}
	private set department(value: string) {
		this._department = value;
	}
	public get role(): string {
		return this._role;
	}
	private set role(value: string) {
		this._role = value;
	}

	private verify(): void {
		if (!this._email || !this._department || !this._role) {
			throw new Error("Set value when it was empty");
		}
	}
}
