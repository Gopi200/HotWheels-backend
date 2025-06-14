import { expect } from "chai";
import { it, describe, beforeEach } from "mocha";
import * as sinon from "sinon";
import { Err, Ok } from "../../src/util/result";
import request, { Response } from "supertest";
import express from "express";
import { DepartmentListService } from "../../src/service/departmentlistservice";
import { DepartmentListController } from "../../src/controller/deparmentcontroller";
import { SessionManager } from "../../src/util/sessionmanager";


describe("departmentController", () => {
    let application: express.Application;
    let departmentService: sinon.SinonStubbedInstance<DepartmentListService>;
    let sessoinId: string;

    beforeEach(() => {
        departmentService = sinon.createStubInstance(DepartmentListService);
        const departmentController: DepartmentListController = new DepartmentListController(departmentService as unknown as DepartmentListService);
        sessoinId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;

        application = express();
        application.use(express.json());
        application.post("/admin/department-list", (req, res) => departmentController.createDepartment(req, res));
        application.get("/admin/department-list", (req, res) => departmentController.getDepartments(req, res));
    });

    afterEach(() => {
        SessionManager.initializer().deleteSession(sessoinId);
        sinon.restore();
    });

    /**
     * Checks if the controller responds with a 200 status on succes
     * @author Noah Benabdallah
     */
    it("Should return 200 if department was created", async () => {
        departmentService.createDepartments.resolves(new Ok(200));

        const response: Response = await request(application).post("/admin/department-list").send({
            name: "Test department"
        });

        expect(response.status).to.equal(200);
    });

    /**
     * Cheks if the controller responds with status 400 on a bad request.
     * @author Noah Benabdallah
     */
    it("Should return 400 if department was bad request", async () => {
        departmentService.createDepartments.resolves(new Err(400));

        const response: Response = await request(application).post("/admin/department-list").send({
            name: " "
        });

        expect(response.status).to.equal(400);
    });
    
    /**
     * Checks if the controller sends a 500 status on internal server error.
     * @author Noah Benabdallah
     */
    it("Should return 500 if department was non existant", async () => {
        departmentService.createDepartments.rejects(new Error("internal server error"));

        const response: Response = await request(application).post("/admin/department-list").send({});

        expect(response.status).to.equal(500);
    });
   
});