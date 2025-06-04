import { MysqlInsertableTrip, SequelizeInsertableTrip } from "../util/jsonobjects";
import { validateNonEmptyString, validatePositiveInteger } from "../util/validator";
import { TripIdentifier } from "./tripidentifier";

export class Trip extends TripIdentifier {
	private _distance: number;
	public get distance(): number {
		return this._distance;
	}
	private set distance(value: number) {
		this._distance = value;
	}
	private _emissionType: string;
	private get emissionType(): string {
		return this._emissionType;
	}
	private set emissionType(value: string) {
		this._emissionType = value;
	}

	public constructor(distance: number, business: boolean, emissionType: string, date: number, email: string) {
		super(business, date, email);
		this._distance = distance;
		this._emissionType = emissionType;
	}

	/**
	 * Returns this trip as an insertable for the mysql database.
	 * @returns A tuple with the distance, business, emissiontype, email and date of this trip.
	 * @author Robin Walthuis
	 */
	public asMysqlInsertable(): MysqlInsertableTrip {
		const date: Date = new Date(this.date * 1000);
		date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
		return [this.distance, +this.business, this.emissionType, this.email, date.toJSON().slice(0, 10)];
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
	 * Checks whether the emission type is a valid non-empty string.
	 * @returns A boolean of whether the emission type was valid.
	 * @author Robin Walthuis
	 */
	private validateEmissionType(): boolean {
		return validateNonEmptyString(this.emissionType);
	}

	/**
	 * Checks whether all fields of this object are valid.
	 * @returns A boolean of whether the fields are valid.
	 * @author Robin Walthuis
	 */
	public override validate(): boolean {
		return this.validateDistance() && this.validateEmissionType() && super.validate();
	}
}
