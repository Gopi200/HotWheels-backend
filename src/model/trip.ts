import { insertableTrip as MysqlInsertableTrip, SequelizeInsertableTrip, TripResponseData } from "../util/jsonobjects";

export class Trip {
	private _distance: number;
	public get distance(): number {
		return this._distance;
	}
	private set distance(value: number) {
		this._distance = value;
	}
	private _business: boolean;
	public get business(): boolean {
		return this._business;
	}
	private set business(value: boolean) {
		this._business = value;
	}
	private _emissionType: string;
	public get emissionType(): string {
		return this._emissionType;
	}
	private set emissionType(value: string) {
		this._emissionType = value;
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
}
