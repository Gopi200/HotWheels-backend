import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { deleteMysql, deleteSequelize, insertMysql, insertSequelize } from "../../src/util/insertanddeletedata";
import { PasswordSequelizeObject } from "../../src/data/models/orm/password";
import { UserSequelizeObject } from "../../src/data/models/orm/user";
import { UserRoleSequelizeObject } from "../../src/data/models/orm/userrole";
import { UserData } from "../model/userdata";

/**
 * @author Finn Tigchelaar
 */
describe("User E2E tests", () => {
	//I needed two sessionids one just for admin and the other to change its password.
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

	/**
	 * First it creates an account for mysql or sequelize.
	 * Then it does the e2e test.
	 * Then it validates itself.
	 * And then deletes the dummy account.
	 * This e2e is for the /login endpoint
	 * @author Finn Tigchelaar
	 */
	it("should return 200 when succesfully logged in", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app).post("/login").send({
			email: "test@example.com",
			password: "ASDqwe123"
		});

		await deleteMysql("Password", "User_email = 'test@example.com'");
		await deleteMysql("User", "email = 'test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });

		expect(response.status).to.equal(200);
	});

	/**
	 * It does the e2e test.
	 * Then it validates itself.
	 * And then deletes the newly create account.
	 * This e2e is for the /admin/account-creation endpoint
	 * @author Finn Tigchelaar
	 */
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

		await deleteMysql("Password", "User_email = 'test@example.com'");
		await deleteMysql("User", "email = 'test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });

		const password: string = response.body.password;
		expect(password).to.be.a("string").and.to.have.length.above(0);
		expect(password).to.match(/[A-Z]{8}/);
		expect(password).to.match(/[a-z]{8}/);
		expect(password).to.match(/[0-9]{1}/);
	});

	/**
	 * It does the e2e test.
	 * Then it validates itself.
	 * This e2e is for the /admin/accountlist/amount endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return the amount of users that are in the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app)
			.get("/admin/accountlist/amount")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.status).to.equal(200);

		await deleteMysql("Password", "User_email = 'test@example.com'");
		await deleteMysql("User", "email = 'test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
	});

	/**
	 * It does the e2e test.
	 * Then it validates itself.
	 * This e2e is for the /admin/accountlist/ endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return the list of users from the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["example@test.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "example@test.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "example@test.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "example@test.com" });

		const response: Response = await request(app)
			.get("/admin/accountlist/0")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.body).to.be.an("array").with.length.of.at.most(50);
		expect(response.status).to.equal(200);

		for (let i: number = 0; i < response.body.length - 1; i++) {
			const current: UserData = response.body[i];
			const next: UserData = response.body[i + 1];

			const lastNameCompare: number = current.lastname.localeCompare(next.lastname);
			const firstNameCompare: number = current.firstname.localeCompare(next.firstname);

			if (lastNameCompare < 0) continue;

			if (lastNameCompare === 0) {
				expect(firstNameCompare).to.be.at.most(0);
			} else {
				throw new Error(`List is not sorted by lastName: ${current.lastname} > ${next.lastname}`);
			}
		}

		await deleteMysql("Password", "User_email = 'test@example.com'");
		await deleteMysql("User", "email = 'test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });
		await deleteMysql("Password", "User_email = 'example@test.com'");
		await deleteMysql("User", "email = 'example@test.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "example@test.com" });
		await deleteSequelize(UserSequelizeObject, { email: "example@test.com" });
	});

	/**
	 * First it creates an account for mysql or sequelize.
	 * Then it does the e2e test.
	 * Then it validates itself.
	 * And then deletes the dummy account if it was left behind, but then the test should also fail.
	 * This e2e is for the /admin/delete-account endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return 200 when account is deleted from the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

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

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });

		expect(response.status).to.equal(200);
	});

	/**
	 * First it creates an account for mysql or sequelize.
	 * Then it does the e2e test.
	 * Then it validates itself.
	 * And then deletes the dummy account.
	 * This e2e is for the /employee/password endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return 200 when password is changed in the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

		const response: Response = await request(app)
			.patch("/employee/password")
			.set("Cookie", [`sessionId=${sessionId2}`])
			.send({
				oldPassword: "ASDqwe123",
				newPassword: "123qweASD"
			});

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });

		expect(response.status).to.equal(200);
	});

	/**
	 * It does the e2e test.
	 * Then it validates itself.
	 * This e2e is for the /admin/get-roles endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return the list of roles in the database", async () => {
		await insertMysql("UserRole", ["name"], ["test"]);
		await insertSequelize(UserRoleSequelizeObject, { name: "test" });

		const response: Response = await request(app)
			.get("/admin/get-roles")
			.set("Cookie", [`sessionId=${sessionId1}`]);

		expect(response.status).to.equal(200);

		await deleteMysql("UserRole", "name = 'test'");
		await deleteSequelize(UserRoleSequelizeObject, { name: "test" });
	});

	/**
	 * First it creates an account for mysql or sequelize.
	 * Then it does the e2e test.
	 * Then it validates itself.
	 * And then deletes the dummy account.
	 * This e2e is for the /admin/update-user endpoint
	 * @author Finn Tigchelaar
	 */
	it("Should return 200 when account is updated in the database", async () => {
		await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@example.com", "test", "example", "Software"]);
		await insertMysql("Password", ["hash", "User_email"], ["$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", "test@example.com"]);
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(UserSequelizeObject, { email: "test@example.com", firstName: "test", lastName: "example", Department_name: "Software" });
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await insertSequelize(PasswordSequelizeObject, { hash: "$argon2id$v=19$m=65536,t=3,p=4$7LQHsswFsFmafXFRCcaezw$V1u0dnKctiL6NIaM12CdIgS6V2Jc5Z+Avzvn7/CsMHc", User_email: "test@example.com" });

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

		await deleteMysql("Password", "User_email='test@example.com'");
		await deleteMysql("User", "email='test@example.com'");
		// eslint-disable-next-line @typescript-eslint/naming-convention
		await deleteSequelize(PasswordSequelizeObject, { User_email: "test@example.com" });
		await deleteSequelize(UserSequelizeObject, { email: "test@example.com" });

		expect(response.status).to.equal(200);
	});
});
