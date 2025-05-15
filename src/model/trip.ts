import validator from "validator";
import { insertableTrip as MysqlInsertableTrip, SequelizeInsertableTrip, TripResponseData } from "../util/jsonobjects";
import { validateBoolean, validateNonEmptyString, validatePositiveInteger } from "../util/validator";

export class Trip {
	private _distance: number;
	private get distance(): number {
		return this._distance;
	}
	private set distance(value: number) {
		this._distance = value;
	}
	private _business: boolean;
	private get business(): boolean {
		return this._business;
	}
	private set business(value: boolean) {
		this._business = value;
	}
	private _emissionType: string;
	private get emissionType(): string {
		return this._emissionType;
	}
	private set emissionType(value: string) {
		this._emissionType = value;
	}
	private _date: number;
	private get date(): number {
		return this._date;
	}
	private set date(value: number) {
		this._date = value;
	}
	private _email: string;
	private get email(): string {
		return this._email;
	}
	private set email(value: string) {
		this._email = value;
	}

	public constructor(distance: number, business: boolean, emissionType: string, date: number, email: string) {
		this._distance = distance;
		this._business = business;
		this._emissionType = emissionType;
		this._date = date;
		this._email = email;
	}

	/**
	 * Returns this trip as a TripResponseData JSON object.
	 * @returns A TripResponseData object of this trip.
	 * @author Robin Walthuis
	 */
	public jsonify(): TripResponseData {
		return { date: this.date, business: this.business, emissionType: this.emissionType, distance: this.distance };
	}

	/**
	 * Returns this trip as an insertable for the mysql database.
	 * @returns A tuple with the distance, business, emissiontype, email and date of this trip.
	 * @author Robin Walthuis
	 */
	public asMysqlInsertable(): MysqlInsertableTrip {
		return [this.distance, +this.business, this.emissionType, this.email, new Date(this.date * 1000).toJSON().slice(0, 10)];
	}

	/**
	 * Returns this trip as an insertable for the sequelize database.
	 * @returns A tuple with the distance, business, emissiontype, email and date of this trip.
	 * @author Robin Walthuis
	 */
	public asSequelizeInsertable(): SequelizeInsertableTrip {
		//eslint-disable-next-line @typescript-eslint/naming-convention
		return { distance: this.distance, business: +this.business, EmissionType_name: this.emissionType, User_email: this.email, date: new Date(this.date * 1000) };
	}

	/**
	 * Checks whether the distance is a valid positive integer.
	 * @returns A boolean of whether the distance was valid.
	 * @author Robin Walthuis
	 */
	private validateDistance(): boolean {
		return validatePositiveInteger(this.distance);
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
	 * Checks whether the emission type is a valid non-empty string.
	 * @returns A boolean of whether the emission type was valid.
	 * @author Robin Walthuis
	 */
	private validateEmissionType(): boolean {
		return validateNonEmptyString(this.emissionType);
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
		return this.validateDistance() && this.validateBusiness() && this.validateEmissionType() && this.validateEmail() && this.validateDate();
	}
}
