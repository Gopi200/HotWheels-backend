import { StudentSequelizeObject } from "../data/models/orm/student";
import { Student } from "../model/student";
import { iStudent, StudentData } from "./jsonobjects";

export class StudentSingleton {


    private static studentSingleton: StudentSingleton | null = null;

    private constructor() {

    }

    public static initializer(): StudentSingleton {
        if (this.studentSingleton === null) {
            this.studentSingleton = new StudentSingleton();
        }

        return this.studentSingleton;
    }

    public createStudent(studentData: StudentData | iStudent): Student | null {
        let returnValue: Student | null = null;
        if (Object.keys(studentData)[0] === "idstudent") {
            returnValue = new Student({ studentNumber: (studentData as StudentData).idstudent, name: (studentData as StudentData).name });
        } else {
            returnValue = new Student(studentData as iStudent);
        }
        return returnValue;
    }

    public createStudents(studentDataArray: StudentData[] | iStudent[]): Student[] | null {
        let returnValue: Student[] = [];
        if (Array.isArray(studentDataArray) && studentDataArray.length > 0) {
            studentDataArray.forEach((studentData) => {
                const student = this.createStudent(studentData);
                if (student !== null) {
                    returnValue.push(student);
                }
            });
        }
        return returnValue;
    }

    public createStudentsFromSequelize(studentDataArray: StudentSequelizeObject[]): Student[] | null {
        let returnValue: Student[] = [];
        if (Array.isArray(studentDataArray) && studentDataArray.length > 0) {
            studentDataArray.forEach((studentData) => {
                const student = this.createStudentFromSequqlize(studentData);
                if (student !== null) {
                    returnValue.push(student);
                }
            });
        }
        return returnValue;
    }

    public createStudentFromSequqlize(studentData: StudentSequelizeObject): Student | null {
        let returnValue: Student | null = null;
        returnValue = new Student({ studentNumber: studentData.dataValues.idstudent, name: studentData.dataValues.name });

        return returnValue;
    }
}