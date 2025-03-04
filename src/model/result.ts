import { Valide } from "../util/isvalide";

export class Result implements Valide {

    constructor(private _studentNumber: number, private _grade: number | string) {

    }

    public get grade(): number | string {
        return this._grade;
    }

    public get studentNumber(): number {
        return this._studentNumber;
    }

    public isValide(): boolean {
        let valideGrade: boolean = ((typeof this._grade === "number" && this._grade < 0 && this._grade > 10) || (typeof this._grade === "string" && this._grade.toLowerCase() !== 'v' && this._grade.toLowerCase() !== 'o' && this._grade.toLowerCase() !== 'g') || this._studentNumber < 500000000);
        if (valideGrade) {
            throw new Error("Grade is  invalde.");
        }
        return valideGrade;
    }
}