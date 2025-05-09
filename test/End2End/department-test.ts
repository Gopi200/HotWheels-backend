import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import sinon from "sinon";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import * as mysql from "mysql2";
import { Pool } from "mysql2";
import { Pool as PromisePool } from "mysql2/promise";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { DepartmentSequelizeObject } from "../../src/data/models/orm/department";


describe("Department End2End tests", () => {
    let pool: sinon.SinonStubbedInstance<Pool>;
    let sessionId: string;

    beforeEach(() => {
        pool = sinon.stub(mysql.createPool({}));
        sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);
        sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;
    });

    afterEach(() => {
        sinon.restore();
    });

    it("Departments e2e", async () => {
        //arrange
        sinon.stub(DepartmentSequelizeObject, "update").resolves([1]);
        pool.promise.returns({
            execute: sinon.stub().resolves([[], []])
        } as unknown as PromisePool);

        //act
        const response: Response = await request(app)
            .put("/admin/department-list")
            .set("Cookie", [`sessionId=${sessionId}`])
            .send({
                oldName: "Fincance",
                newName: "Zakelijk"
            });
        
        //assert
        expect(response.status).to.equal(200);

    });

});