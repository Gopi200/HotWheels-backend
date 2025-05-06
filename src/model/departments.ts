/**
 * @author Noah Benabdallah
 */

export interface DepartmentInterface {
	name: string;
}

export interface UpdateDepartmentInterface{
	oldName: string;
	newName: string;
}



export class UpdateDepartment{
	private _oldName: string;
	private _newName: string;

	public constructor(oldName: string, newName: string) {
		this._oldName = oldName;
		this._newName = newName;
	}

	public get newName(): string {
		return this._newName;
	}
	public set newName(value: string) {
		this._newName = value;
	}

	public get oldName(): string {
		return this._oldName;
	}
	public set oldName(value: string) {
		this._oldName = value;
	}
	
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
