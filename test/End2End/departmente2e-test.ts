import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { DepartmentSequelizeObject } from "../../src/data/models/orm/department";
import { deleteMysql, deleteSequelize, insertMysql, insertSequelize } from "../../src/util/insertanddeletedata";

/**
 * @author Noah Benabdallah
 */
describe("Department End2End tests", () => {
	let sessionId: string;

	beforeEach(() => {
		sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId);
	});

	/**
	 * It sends a call through the backend to the described endpoint.
	 * Then is gets a status send back, what should be 200
	 * @author Noah Benabdallah
	 */
	it("Should return 200 when succesfully get department", async () => {
		//act
		const response: Response = await request(app)
			.get("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`]);

		//assert
		expect(response.status).to.equal(200);
	});

	/**
	 * It sends a call through the backend to the described endpoint.
	 * Then is gets a status send back, what should be 200
	 * @author Noah Benabdallah
	 */
	it("Should return 200 when succesfully created department", async () => {
		//act
		const response: Response = await request(app)
			.post("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({ name: "Keuken dienst" });

		await deleteMysql("Department", "name = 'Keuken dienst'");
		await deleteSequelize(DepartmentSequelizeObject, { name: "Keuken dienst" });

		//assert
		expect(response.status).to.equal(200);
	});

	/**
	 * It sends a call through the backend to the described endpoint.
	 * Then is gets a status send back, what should be 200
	 * @author Noah Benabdallah
	 */
	it("Should return 200 when succesfully updated department", async () => {
		//arrange
		await insertMysql("Department", ["name"], ["Makelaar"]);
		await insertSequelize(DepartmentSequelizeObject, { name: "Makelaar" });

		//act
		const response: Response = await request(app)
			.put("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				oldName: "Makelaar",
				newName: "Huizen Beheer"
			});

		await deleteMysql("Department", "name = 'Huizen Beheer'");
		await deleteSequelize(DepartmentSequelizeObject, { name: "Huizen Beheer" });
		await deleteMysql("Department", "name = 'Makelaar'");
		await deleteSequelize(DepartmentSequelizeObject, { name: "Makelaar" });

		//assert
		expect(response.status).to.equal(200);
	});

	/**
	 * It sends a call through the backend to the described endpoint.
	 * Then is gets a status send back, what should be 200
	 * @author Noah Benabdallah
	 */
	it("Should return 200 when succesfully deleted department", async () => {
		//arrange
		await insertMysql("Department", ["name"], ["Testen"]);
		await insertSequelize(DepartmentSequelizeObject, { name: "Testen" });

		//act
		const response: Response = await request(app)
			.delete("/admin/department-list")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				name: "Testen"
			});

		await deleteMysql("Department", "name = 'Testen'");
		await deleteSequelize(DepartmentSequelizeObject, { name: "Testen" });

		//assert
		expect(response.status).to.equal(200);
	});
});
