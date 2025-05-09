/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe } from "mocha";
import { DepartmentListClassController } from "../../src/controller/deparmentcontroller";


import express from "express";
import { expect } from "chai";


describe("departmentController", () => {
    let departmentController: DepartmentListClassController;

    beforeEach(() => {
        departmentController = new DepartmentListClassController();
    });

    it("gives a status 200 after a good request", async () => {
        const req: express.Request = {
            body: { oldName: "Software", newName: "Patatje" }
        } as express.Request;

        let statusCode: number | undefined;
        let responseData: unknown;

        const res: express.Response = {
            status(code: number) {
                statusCode = code;
                return this;
            },
            json(data: unknown) {
                responseData = data;
            }
        } as any;

        await departmentController.updateDepartment(req, res);
        expect(statusCode).to.equal(200);
        expect(responseData).to.deep.equal({ message: "Department updated" });
    });
});