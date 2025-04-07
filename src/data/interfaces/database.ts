import { RowDataPacket } from "mysql2";
import { Student } from "../../model/student";


export namespace databaseInterface {

    export interface StudentDatabaseInteraction {
        deleteStudents(): Promise<void>;
        addStudent(student: Student): Promise<void>;
        getStudentById(id: string): Promise<Student | null>;
        getStudents(): Promise<Student[] | null>;
    }

    
}