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


/** 
 * This file contains intergrations tests 
 * @author Noah Benabdallah
 */
describe("Department intergration tests", () => {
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

    /**
     * 1. Stub de ORM-laag
     * De functie DepartmentSequelizeObject.update wordt gestubbed met sinon.
     * stub(...).resolves([1]). Dit betekent dat wanneer deze functie in de 
     * code wordt aangeroepen, hij niet echt naar de database schrijft, maar 
     * doet alsof het succesvol is (met resultaat [1], wat meestal betekent: 
     * "1 rij geüpdatet").
     * 
     * 2. Stub de databasepool (bijv. MySQL)
     * De pool.promise() functie wordt gestubbed zodat deze een object teruggeeft met een gestubde execute()-functie. 
     * Deze execute() doet alsof hij een lege resultset teruggeeft, wat aangeeft dat er niets fout is gegaan.
     * 
     * 3. Voert een HTTP PUT-verzoek uit
     * Via request(app).put("endpoint") wordt een verzoek gedaan naar de route /admin/department-list, met een sessiecookie en de payload { oldName: ..., newName: ... }. 
     * Hiermee simuleer je een gebruiker die een afdeling probeert te hernoemen.
     * 
     * 4. Controleert de HTTP-respons
     * Tot slot wordt verwacht dat de response een HTTP status 200 teruggeeft, wat betekent dat de update succesvol is afgehandeld — dankzij de gesimuleerde succesvolle stubs.
     * @author Noah Benabdallah
     */
    it("Should return 200 on a succes update", async () => {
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
                oldName: "Testing",
                newName: "Test 1"
            });

        //assert
        expect(response.status).to.equal(200);
    });

    it("Should return 400 on a unvalid update", async () => {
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
                oldName: "Testing",
                newName: ""
            });

        //assert
        expect(response.status).to.equal(400);
    });

    it("Should return 200 on succesfully delete", async () => {
        //arrange
        sinon.stub(DepartmentSequelizeObject, "destroy").resolves(1);
        pool.promise.returns({
            execute: sinon.stub().resolves([[], []])
        } as unknown as PromisePool);

        //act
        const response: Response = await request(app)
            .delete("/admin/department-list")
            .set("Cookie", [`sessionId=${sessionId}`])
            .send({
                name: "Test department"
            });

        //assert
        expect(response.status).to.equal(200);
    });

    it("Should return 400 on unsuccesfull delete", async () => {
        //arrange
        sinon.stub(DepartmentSequelizeObject, "destroy").resolves(1);
        pool.promise.returns({
            execute: sinon.stub().resolves([[], []])
        } as unknown as PromisePool);

        //act
        const response: Response = await request(app)
            .delete("/admin/department-list")
            .set("Cookie", [`sessionId=${sessionId}`])
            .send({
                name: ""
            });

        //assert
        expect(response.status).to.equal(400);
    });
});