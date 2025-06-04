import { BusinessModel } from "./businessmodel";
import validator from "validator";
import { validateBoolean, validatePositiveInteger } from "../util/validator";

export class TripIdentifier extends BusinessModel {
	private _business: boolean;
	public get business(): boolean {
		return this._business;
	}
	private set business(value: boolean) {
		this._business = value;
	}
	private _date: number;
	public get date(): number {
		return this._date;
	}
	private set date(value: number) {
		this._date = value;
	}
	private _email: string;
	public get email(): string {
		return this._email;
	}
	private set email(value: string) {
		this._email = value;
	}

	public constructor(business: boolean, date: number, email: string) {
		super();
		this._business = business;
		this._date = date;
		this._email = email;
	}

	/**
	 * Checks whether the business is a valid boolean.
	 * @returns A boolean of whether the business was valid.
	 * @author Robin Walthuis
	 */
	private validateBusiness(): boolean {
		return validateBoolean(this.business);
	}

	/**
	 * Checks whether the email is a valid email.
	 * @returns A boolean of whether the email was valid.
	 * @author Robin Walthuis
	 */
	private validateEmail(): boolean {
		return validator.isEmail(this.email);
	}

	/**
	 * Checks whether the date is a valid positive integer.
	 * @returns A boolean of whether the date was valid.
	 * @author Robin Walthuis
	 */
	private validateDate(): boolean {
		return validatePositiveInteger(this.date);
	}

	/**
	 * Checks whether all fields of this object are valid.
	 * @returns A boolean of whether the fields are valid.
	 * @author Robin Walthuis
	 */
	public validate(): boolean {
		return this.validateBusiness() && this.validateEmail() && this.validateDate();
	}
}
