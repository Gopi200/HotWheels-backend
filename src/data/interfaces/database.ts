import { RowDataPacket } from "mysql2";
import { Student } from "../../model/student";
import { UserData } from "../../model/userdata";
import { Result } from "../../util/result";

export namespace databaseInterface {

    export interface StudentDatabaseInteraction {
        deleteStudents(): Promise<void>;
        addStudent(student: Student): Promise<void>;
        getStudentById(id: string): Promise<Student | null>;
        getStudents(): Promise<Student[] | null>;
    }

    /**
     * Is the interface for the usermysql class
     * @author Finn Tigchelaar
     * @export
     * @interface UserDatabase
     */
    export interface UserDatabase {
        readUser(email: string): Promise<Result<UserData>>;
        getUsers(offset: number): Promise<Result<UserData[]>>;
    }
}