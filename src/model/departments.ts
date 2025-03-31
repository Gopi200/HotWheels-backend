/**
 * @author Noah
 */

export interface iDepartments{
    name: string;
}

export class Department {

    private _name: string; //Private fields


   public constructor(department: iDepartments) {
        this._name = department.name;
    }

    public get name(): string {
        return this._name;
    }
    private set name(value: string) {
        this._name = value;
    }

    public getDepartments() {
        return this._name
    }

    public isValide(): boolean { //Public class member
        return this._name !== undefined && this._name !== "" && this._name !== null && this._name !== " ";
    }
    
}