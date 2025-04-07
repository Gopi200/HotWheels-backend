/**
 * @author Noah Benabdallah
 */

export interface DepartmentInterface {
	name: string;
}

export class Department {
	private _name: string; //Private fields

	public constructor(name: string) {
		this._name = name;
	}

	public get name(): string {
		return this._name;
	}
	private set name(value: string) {
		this._name = value;
	}

	/**
	 * Verifies whether the department name is valid.
	 * @returns Whether the department name is valid.
	 * @author Noah Benabdallah
	 */
	public isValide(): boolean {
		//Public class member
		return this._name !== undefined && this._name !== null && this._name.trim() !== "";
	}
}
