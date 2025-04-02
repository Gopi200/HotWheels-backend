/**
 * @author Noah
 */

export interface iDepartment {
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

    

    public isValide(): boolean { //Public class member
        return this._name !== undefined && this._name !== null && this._name.trim() !== "";
    }

}