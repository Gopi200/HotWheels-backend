import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { Student } from "../../model/student";
import { StudentData } from "../../util/jsonobjects";
import { StudentSingleton } from "../../util/studentsingleton";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { databaseInterface } from "../interfaces/database";

export namespace mysqlData {

    export class StudentDAO implements databaseInterface.StudentDatabaseInteraction {

        constructor() {
        }

        public async deleteStudents(): Promise<void> {
            try {
                const pool: Pool | null = RelationalDatabase.getPool();
                if (pool !== null) {
                    const [results] = await pool
                        .promise()
                        .execute<RowDataPacket[]>(
                            `DELETE FROM student;`
                        );
                }
            }
            catch (error) {
                throw error;
            }
        }

        public async addStudent(student: Student): Promise<void> {
            try {
                const pool: Pool | null = RelationalDatabase.getPool();
                if (pool !== null) {
                    const [results] = await pool
                        .promise()
                        .execute<RowDataPacket[]>(
                            `INSERT INTO student (idstudent, name) VALUES (?, ?);`,
                            [student.getStudentNumber(), student.getStudentName()]
                        );
                    if (results.length === 0) {
                        throw new Error("Student Details Incorrect");
                    }
                }
            }
            catch (error) {
                throw error;
            }
        }

        public async getStudentById(id: string): Promise<Student | null> {

            let returnValue: Student | null = null;

            try {
                const pool: Pool | null = RelationalDatabase.getPool();
                if (pool !== null) {
                    const [results, _field] = await pool.promise().execute<RowDataPacket[]>("SELECT * FROM `student` where idstudent = ?", [id]);
                    returnValue = StudentSingleton.initializer().createStudent(results[0] as StudentData);
                }
            } catch (error) {
                console.log(error);
            }

            return returnValue;
        }


        public async getStudents(): Promise<Student[] | null> {

            let returnValueArray: Student[] | null = null;

            try {
                const pool: Pool | null = RelationalDatabase.getPool();
                if (pool !== null) {
                    const [results, _field] = await pool.promise().execute<RowDataPacket[]>
                        ("SELECT * FROM `student`");
                    returnValueArray = StudentSingleton.initializer().createStudents(results as StudentData[]);
                }
                
            } catch (error) {

            }
            return returnValueArray;
        }
    }
}