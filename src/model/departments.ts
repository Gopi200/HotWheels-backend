/**
 * @author Noah Benabdallah
 */

import { BusinessModel } from "./businessmodel";

export interface DepartmentInterface {
	name: string;
}

export interface UpdateDepartmentInterface {
	oldName: string;
	newName: string;
}

export class UpdateDepartment extends BusinessModel {
	private _oldName: string;
	private _newName: string;

	public constructor(oldName: string, newName: string) {
		super();
		this._oldName = oldName;
		this._newName = newName;
	}

	public get newName(): string {
		return this._newName;
	}
	private set newName(value: string) {
		this._newName = value;
	}

	public get oldName(): string {
		return this._oldName;
	}
	private set oldName(value: string) {
		this._oldName = value;
	}

	/**
	 * @returns Whether the department name is valid.
	 * @author Noah Benabdallah
	 */
	public isValide(): boolean {
		//Public class member
		return this._newName !== undefined && this._newName !== null && this._newName.trim() !== "" && this._newName !== this._oldName;
	}
}

export class Department extends BusinessModel {
	private _name: string; //Private fields

	public constructor(name: string) {
		super();
		this._name = name;
	}

	public get name(): string {
		return this._name;
	}
	private set name(value: string) {
		this._name = value;
	}

	/**
	 * @returns Whether the department name is valid.
	 * @author Noah Benabdallah
	 */
	public isValide(): boolean {
		//Public class member
		return this._name !== undefined && this._name !== null && this._name.trim() !== "";
	}
}
