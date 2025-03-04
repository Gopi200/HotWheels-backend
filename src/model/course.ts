import { Result } from "./result";

export class Course {

    private results: Result[] = [];

    constructor(private _name: string) {

    }

    public addGrade(grade: Result) {
        grade.isValide();
        this.results.push(grade);
    }

    public publishGrades(): Result[] {
        return this.results;
    }

    public get name(): string {
        return this._name;
    }
}


