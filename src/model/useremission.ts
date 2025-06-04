import { BusinessModel } from "./businessmodel";

export class UserEmission extends BusinessModel {
	private _emission: number;
	private get emission(): number {
		return this._emission;
	}
	private set emission(value: number) {
		this._emission = value;
	}

	private _distance: number;
	private get distance(): number {
		return this._distance;
	}
	private set distance(value: number) {
		this._distance = value;
	}

	public constructor(emission: number, distance: number) {
		super();
		this._emission = emission;
		this._distance = distance;
	}
}
