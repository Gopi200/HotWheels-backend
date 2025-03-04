import { Student } from "../model/student";
import { iStudent } from "../util/jsonobjects";
import { StudentSingleton } from "../util/studentsingleton";
import { databaseInterface } from "../data/interfaces/database";

export class StudentService {
    private studentArray: Student[] | null = [];//Person parent class only used as an example for inheritance.

    public constructor(private studentDao: databaseInterface.StudentDatabaseInteraction) {

    }

    public async initStudentArray(): Promise<void> {
        this.studentArray = await this.studentDao.getStudents();
    }

    public async getStudents(): Promise<Student[] | null> {
        this.studentArray = await this.studentDao.getStudents();
        return this.studentArray;
    }

    public async getStudent(id: string): Promise<Student | null> {
        const student: Student | null = await this.studentDao.getStudentById(id);
        if (student !== null) {
            this.addStudent(student);
        }
        return student;
    }

    public async addIStudent(student: iStudent): Promise<void> {
        const newStudent: Student | null = StudentSingleton.initializer().createStudent(student);

        if (newStudent !== null) {
            await this.studentDao.addStudent(newStudent);
        }

        if (newStudent !== null) { await this.addStudent(newStudent); }
    }

    private async addStudent(student: Student): Promise<void> {

        if (student.isValide()) {
            this.studentArray?.push(student);
        } else {
            throw new Error("Student data incorrect");
        }
    }

    public async resetStudents(): Promise<void> {
        this.studentArray = [];
        await this.studentDao.deleteStudents();
    }
}
