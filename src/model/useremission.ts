export class UserEmission {
	private _emission: number;
	public get emission(): number {
		return this._emission;
	}
	private set emission(value: number) {
		this._emission = value;
	}

	private _distance: number;
	public get distance(): number {
		return this._distance;
	}
	private set distance(value: number) {
		this._distance = value;
	}

	public constructor(emission: number, distance: number) {
		this._emission = emission;
		this._distance = distance;
	}
}
