import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { deleteMysql, deleteSequelize, insertMysql, insertSequelize } from "../../src/util/insertanddeletedata";
import { PasswordSequelizeObject } from "../../src/data/models/orm/password";
import { UserSequelizeObject } from "../../src/data/models/orm/user";

describe("User E2E tests", () => {
	let sessionId1: string;
	let sessionId2: string;

	beforeEach(() => {
		sessionId1 = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;
		sessionId2 = SessionManager.initializer().createSession("test@example.com", "MEDEWERKER").expect("Could not create session").sessionId;
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId1);
		SessionManager.initializer().deleteSession(sessionId2);
	});

	it("should return 200 when account is created in the database", async () => {
		const response: Response = await request(app)
			.post("/admin/account-creation")
			.set("Cookie", [`sessionId=${sessionId1}`])
			.send({
				email: "test@example.com",
				firstname: "test",
				lastname: "example",
				department: "Software"
			});

		const password: string = response.body.password;
		expect(password).to.be.a("string").and.to.have.length.above(0);
		expect(password).to.match(/[A-Z]{8}/);
		expect(password).to.match(/[a-z]{8}/);
		expect(password).to.match(/[0-9]{1}/);

		await deleteMysql("Password", "User_email = 'test@example.com'");
		await deleteMysql("User", "email = 'test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
	});

	it("Should return the amount of users that are in the database", async () => {
		const response: Response = await request(app)
			.get("/admin/accountlist/amount")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return the list of users from the database", async () => {
		const response: Response = await request(app)
			.get("/admin/accountlist/0")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return 200 when account is deleted from the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app)
			.delete("/admin/delete-account")
			.set("Cookie", [`sessionId=${sessionId1}`])
			.send({
				firstname: "test",
				lastname: "example",
				email: "test@example.com",
				department: "Software",
				role: "MEDEWERKER",
				emission: 0
			});

		expect(response.status).to.equal(200);

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
	});

	it("Should return 200 when password is changed in the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app)
			.patch("/employee/password")
			.set("Cookie", [`sessionId=${sessionId2}`])
			.send({
				oldPassword: "ASDqwe123",
				newPassword: "123qweASD"
			});

		expect(response.status).to.equal(200);

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
	});

	it("Should return the list of roles in the database", async () => {
		const response: Response = await request(app)
			.get("/admin/get-roles")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return 200 when account is updated in the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app)
			.patch("/admin/update-user")
			.set("Cookie", [`sessionId=${sessionId1}`])
			.send({
				firstname: "test",
				lastname: "example",
				email: "test@example.com",
				department: "Software",
				role: "MANAGEMENT",
				emission: 0
			});

		expect(response.status).to.equal(200);

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
	});
});
