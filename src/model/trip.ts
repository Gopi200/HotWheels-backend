import { TripResponseData } from "../util/jsonobjects";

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

	public constructor(distance: number, business: boolean, emissionType: string, date: number) {
		this._distance = distance;
		this._business = business;
		this._emissionType = emissionType;
		this._date = date;
	}

	/**
	 * Returns this trip as a TripResponseData JSON object.
	 * @returns A TripResponseData object of this trip.
	 * @author Robin Walthuis
	 */
	public jsonify(): TripResponseData {
		return { date: this.date, business: this.business, emissionType: this.emissionType, distance: this.distance };
	}
}
