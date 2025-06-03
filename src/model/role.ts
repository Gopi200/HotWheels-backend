export class Role {
	private _name: string;

	public constructor(role: string) {
		this._name = role;
	}

	public get name(): string {
		return this._name;
	}
	private set name(value: string) {
		this._name = value;
	}
}
