import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import sinon from "sinon";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import * as mysql from "mysql2";
import { Pool } from "mysql2";
import { Pool as PromisePool } from "mysql2/promise";
import { UserSequelizeObject } from "../../src/data/models/orm/user";
import { PasswordSequelizeObject } from "../../src/data/models/orm/password";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { UserRoleSequelizeObject } from "../../src/data/models/orm/userrole";


/**
 * @author Finn Tigchelaar
 */
describe("User End2End tests", () => {
	let pool: sinon.SinonStubbedInstance<Pool>;
	let sessionId: string;

	beforeEach(() => {
		pool = sinon.stub(mysql.createPool({}));
		sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);
		sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;
	});

	afterEach(() => {
		sinon.restore();
		SessionManager.initializer().deleteSession(sessionId);
	});

	it("Account creation e2e", async () => {
		sinon.stub(UserSequelizeObject, "create").resolves();
		sinon.stub(PasswordSequelizeObject, "create").resolves();
		pool.promise.returns({
			query: sinon.stub().resolves([[], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.post("/admin/account-creation")
			.set("Cookie", [`sessionId=${sessionId}`])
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

	it("Should return the amount of users", async () => {
		sinon.stub(UserSequelizeObject, "count").resolves(11);
		pool.promise.returns({
			execute: sinon.stub().resolves([[{ count: 11 }], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.get("/admin/accountlist/amount")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return the list of users", async () => {
		sinon.stub(UserSequelizeObject, "findAll").resolves([]);
		pool.promise.returns({
			execute: sinon.stub().resolves([[], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.get("/admin/accountlist/0")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return 200 when account is deleted", async () => {
		sinon.stub(PasswordSequelizeObject, "destroy").resolves();
		sinon.stub(UserSequelizeObject, "destroy").resolves();
		pool.promise.returns({
			query: sinon.stub().resolves([[], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.delete("/admin/delete-account")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				firstname: "test",
				lastname: "example",
				email: "test@example.com",
				department: "Software",
				role: "MEDEWERKER",
				emission: 0
			});

		expect(response.status).to.equal(200);
	});

	it("Should return 200 when password is changed", async () => {
		const userSequelizeStub: sinon.SinonStubbedInstance<UserSequelizeObject> = sinon.createStubInstance(UserSequelizeObject);
		userSequelizeStub.get.returns({
			email: "finn@hva.nl",
			hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc",
			role: "ADMIN",
			firstName: "test",
			lastName: "example",
			department: "Software"
		});
		sinon.stub(UserSequelizeObject, "findOne").resolves(userSequelizeStub as unknown as UserSequelizeObject);
		sinon.stub(PasswordSequelizeObject, "update").resolves([1]);
		pool.promise.returns({
			execute: sinon.stub().resolves([
				[
					{
						email: "finn@hva.nl",
						hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc",
						role: "ADMIN",
						firstName: "test",
						lastName: "example",
						department: "Software"
					}
				],
				[]
			])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.patch("/employee/password")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				oldPassword: "ASDqwe123",
				newPassword: "123qweASD"
			});

		expect(response.status).to.equal(200);
	});

	it("Should return the list of roles", async () => {
		sinon.stub(UserRoleSequelizeObject, "findAll").resolves([]);
		pool.promise.returns({
			execute: sinon.stub().resolves([[], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.get("/admin/get-roles")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return 200 when account is updated", async () => {
		sinon.stub(UserSequelizeObject, "update").resolves([1]);
		pool.promise.returns({
			execute: sinon.stub().resolves([[], []])
		} as unknown as PromisePool);

		const response: Response = await request(app)
			.patch("/admin/update-user")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				firstname: "test",
				lastname: "example",
				email: "test@example.com",
				department: "Software",
				role: "MEDEWERKER",
				emission: 0
			});

		expect(response.status).to.equal(200);
	});
});
