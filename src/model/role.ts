import { BusinessModel } from "./businessmodel";

export class Role extends BusinessModel {
	private _name: string;

	public constructor(role: string) {
		super();
		this._name = role;
	}

	public get name(): string {
		return this._name;
	}
	private set name(value: string) {
		this._name = value;
	}
}
