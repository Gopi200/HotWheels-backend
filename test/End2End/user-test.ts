import { it, describe } from "mocha";
import express from "express";
import request, { Response } from "supertest";
import { UserController } from "../../src/controller/usercontroller";
import { expect } from "chai";
import sinon from "sinon";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import * as mysql from "mysql2";
import { Pool } from "mysql2";
import { Pool as PromisePool } from "mysql2/promise";

describe("User End2End tests", () => {
    let app: express.Application;
    let pool: sinon.SinonStubbedInstance<Pool>;

    beforeEach(() => {
        const userController: UserController = new UserController();
        pool = sinon.stub(mysql.createPool({}));
        sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);

        app = express();
        app.use(express.json());
        app.post("/account-creation", (req, res) => userController.accountCreation(req, res));
    });

    afterEach(() => {
        sinon.restore();
    });

    it("Account creation e2e", async () => {
        pool.promise.returns({
            query: sinon.stub().resolves([[], []])
        } as unknown as PromisePool);

        const response: Response = await request(app)
            .post("/account-creation")
            .send({
                email: "test@example.nl",
                firstname: "test",
                lastname: "example",
                department: "Software"
            });

        const password: string = response.body.password;
        expect(password).to.be.a("string").and.to.have.length.above(0);
        expect(password).to.match(/[A-Z]{8}/);
        expect(password).to.match(/[a-z]{8}/);
        expect(password).to.match(/[0-9]{1}/);
    });
});