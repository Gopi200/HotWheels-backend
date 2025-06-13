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
import { deleteMysql, deleteSequelize, insertMysql, insertSequelize } from "../../src/util/insertanddeletedata";


/**
 * @author Noah Benabdallah
 */
describe("Department End2End tests", () => {
	// eslint-disable-next-line @typescript-eslint/typedef
	let pool= RelationalDatabase.getPool();
	let sessionId: string;

	beforeEach(() => {
		pool = RelationalDatabase.getPool();
		sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);
		sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;
	});

	afterEach(() => {
		sinon.restore();
	});

	it("Should return 200 when succesfully get department", async () => {

		//act
		const response: Response = await request(app)
			.get("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`]);

		//assert
		expect(response.status).to.equal(200);
	});

	it("Should return 200 when succesfully created department", async () => {
		//act
		const response: Response = await request(app)
			.post("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({name: "Keuken dienst"});

		//assert
		expect(response.status).to.equal(200);

		deleteMysql("department", "name = 'Keuken dienst'");
		deleteSequelize(DepartmentSequelizeObject, { name: "Keuken dienst" });
	});

	it("Should return 200 when succesfully updated department", async () => {
		//arrange
		insertMysql("department", ["name"], ["Makelaar"]);
		insertSequelize(DepartmentSequelizeObject, { name: "Makelaar" });

		//act
		const response: Response = await request(app)
			.put("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				oldName: "Makelaar",
				newName: "Huizen Beheer"
			 });

		//assert
		expect(response.status).to.equal(200);

		deleteMysql("department", "name = 'Huizen Beheer'");
		deleteSequelize(DepartmentSequelizeObject, { name: "Huizen Beheer" });
	});

	it("Should return 200 when succesfully deleted department", async () => {
		//arrange
		insertMysql("department", ["name"], ["Testing"]);
		insertSequelize(DepartmentSequelizeObject, { name: "Testing" });

		//act
		const response: Response = await request(app)
			.delete("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				name: "Testing"
			});

		//assert
		expect(response.status).to.equal(200);
	});

	
});
