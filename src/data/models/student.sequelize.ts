import { Student } from "../../model/student";
import { StudentSingleton } from "../../util/studentsingleton";
import { databaseInterface } from "../interfaces/database";
import { ResultSequelizeObject } from "./orm/result";
import { StudentSequelizeObject } from "./orm/student";

export namespace mysqlData {

    export class StudentSequilize implements databaseInterface.StudentDatabaseInteraction {

        constructor() {
        }

        public async deleteStudents(): Promise<void> {
            try {
                await StudentSequelizeObject.destroy({ where: {} });
            }
            catch (error) {
                throw error;
            }
        }

        public async addStudent(student: Student): Promise<void> {
            try {
                const result = await StudentSequelizeObject.build({ idstudent: student.getStudentNumber(), name: student.getStudentName() });
                await result.save();

                // Example of saving a result with a 1-to-1 relationship with a student
                // const r1 = ResultSequelizeObject.build({ grade: 1, idstudent: 500000001, createDate: Date() });
                // r1.save();
            }
            catch (error) {
                throw error;
            }
        }

        public async getStudentById(id: string): Promise<Student | null> {

            let returnValue: Student | null = null;
            try {
                const student = await StudentSequelizeObject.findOne({
                    where: {
                        idstudent: id
                    }
                });
                if (student === null) {
                    throw new Error("...");
                }
                returnValue = StudentSingleton.initializer().createStudentFromSequqlize(student);
            } catch (error) {
                console.log(error);
            }

            return returnValue;
        }

        public async getStudents(): Promise<Student[] | null> {

            let returnValueArray: Student[] | null = null;
            try {
                const results: StudentSequelizeObject[] = await StudentSequelizeObject.findAll();
                returnValueArray = StudentSingleton.initializer().createStudentsFromSequelize(results);
            } catch (error) {
                console.log(error);
            }
            return returnValueArray;
        }
    }
}