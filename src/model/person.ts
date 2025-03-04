export interface iPerson {
    name: string,
    number: number
};

export class Person {
    private _name: string = ""; //Private fields
    private _number: number = 0;

    public constructor(person: iPerson) { //public constructor
        this._name = person.name;
        this._number = person.number;
    }

    protected get number(): number { //Protected class member
        return this._number;
    }

    private set number(value: number) { //Private class member
        this._number = value;
    }

    protected get name(): string {
        return this._name;
    }

    private set name(value: string) {
        this._name = value;
    }

    public isValide(): boolean { //Public class member
        return this._name !== undefined && this._number !== undefined;
    }
}

