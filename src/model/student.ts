import { Valide } from "../util/isvalide";
import { iStudent } from "../util/jsonobjects";
import { iPerson, Person } from "./person";

export class Student extends Person implements Valide {

    constructor(student: iStudent) {
        const person: iPerson = { "name": student.name, "number": student.studentNumber };
        super(person);
    }

    public getStudentName(): string {
        return this.name;
    }

    public getStudentNumber(): number {
        return this.number;
    }

    public isValide(): boolean {
        return super.isValide() && this.name !== "" && this.number !== undefined && this.number > 500000000;
    }
}