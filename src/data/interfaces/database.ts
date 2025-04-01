import { Student } from "../../model/student";
import { Department } from "../../model/departments";
import { Result } from "../../util/result";

export namespace databaseInterface {

    export interface StudentDatabaseInteraction {
        deleteStudents(): Promise<void>;
        addStudent(student: Student): Promise<void>;
        getStudentById(id: string): Promise<Student | null>;
        getStudents(): Promise<Student[] | null>;
    }

    export interface DepartmentDatabaseInteraction {
        getDepartments(): Promise<Result<Department[]>>;
    }
}