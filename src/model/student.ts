import { Valide } from "../util/isvalide";
import { iStudent } from "../util/jsonobjects";
import { iPerson, Person } from "./person";

/**
 * @extends
 * Kan van een andere class de methods en propperties overnemen.
 * Een class kan slechts 1 class extenden.
 * Met super() kan je de constructor van de georven class aanroepen
 * 
 * @implements
 * Zo kan een class de interface naleven. 
 * Een class kan meerder interfaces implementeren.
 * Alle methods uit de interface moeten georven worden.
 */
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