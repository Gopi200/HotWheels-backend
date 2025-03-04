//studentclasscontroller
import express from 'express';
import { StudentService } from '../service/studentservice';
import { iStudent } from '../util/jsonobjects';

/**
 * Super, mock
 */
export class StudentClassController {

    public constructor(private studentService: StudentService) {

    }

    public async addStudent(req: express.Request, res: express.Response): Promise<void> {
        try {
            const student: iStudent = req.body;
            await this.studentService.addIStudent(student);
            res.status(202).json();
        } catch (error) {
            console.log(error);
            res.status(404).json(error);
        }
    }

    public async getStudent(req: express.Request, res: express.Response): Promise<void> {
        try {
            res.status(202).json(await this.studentService.getStudent(req.params.id));
        } catch (error) {
            res.status(404).json(error);
        }
    }

    public async getStudents(req: express.Request, res: express.Response): Promise<void> {
        try {
            res.status(202).json(await this.studentService.getStudents());
        } catch (error) {
            res.status(404).json(error);
        }
    }

    public async resetStudents(req: express.Request, res: express.Response): Promise<void> {
        try {
            await this.studentService.resetStudents();
            res.status(202).json();
        } catch (error) {
            res.status(404).json(error);
        }
    }
}