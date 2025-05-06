import { expect } from "chai";
import { it, describe, beforeEach } from "mocha";
import * as sinon from "sinon";
import { Ok, Err } from "../../src/util/result";
import request, { Response } from "supertest";
import express from "express";
import { UserController } from "../../src/controller/usercontroller";
import { UserService } from "../../src/service/userservice";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { UserMysql } from "../../src/data/models/usermysql";
import { UserData } from "../../src/model/userdata";
import * as passwordUtil from "../../src/util/password";

describe("UserController", () => {
	let application: express.Application;
	let userService: sinon.SinonStubbedInstance<UserService>;
	let sessionId: string;
	let mysqlUserObject: sinon.SinonStubbedInstance<UserMysql>;

	// Initialize the app and mock the UserService before each test
	beforeEach(() => {
		mysqlUserObject = sinon.createStubInstance(UserMysql);
		userService = sinon.createStubInstance(UserService);
		const userController: UserController = new UserController(userService as unknown as UserService);
		sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;

		application = express();
		application.use(express.json());
		application.post("/login", (req, res) => userController.login(req, res));
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId);
		sinon.restore();
	});

	it("Should login successfully and set a cookie", async () => {
		userService.handleLogin.resolves(new Ok({ sessionId: "12345", expiryTime: 111111111, role: "USER" }));

		const response: Response = await request(application).post("/login").send({
			_email: "test@example.com",
			_password: "Password123"
		});

		// Check if the status code is 200
		expect(response.status).to.equal(200);

		// Check if the response data is "USER"
		expect(response.body.role).to.equal("USER");

		// Check if the session-cookie is set
		const cookies: string = response.headers["set-cookie"];
		expect(cookies).to.be.an("array");
		expect(cookies[0]).to.include("sessionId=12345");
	});

	it("Should return an error if login fails", async () => {
		userService.handleLogin.resolves(new Err(401, "Invalid email/password"));

		const response: Response = await request(application).post("/login").send({
			_email: "test@example.com",
			_password: "WrongPassword"
		});

		// Check if the status code is 401
		expect(response.status).to.equal(401);
		// Check if the response data is "Invalid email/password"
		expect(response.body).to.equal("Invalid email/password");
	});

	it("Should return 500 if an exception occurs on login", async () => {
		userService.handleLogin.rejects(new Error("Internal server error"));

		const response: Response = await request(application).post("/login").send({
			_email: "test@example.com",
			_password: "Password123"
		});

		// Check if the status code is 500
		expect(response.status).to.equal(500);
		// Check if the response data is "Internal server error"
		expect(response.body).to.equal("Internal server error");
	});

	it("Should return the amount of users", async () => {
		const response: Response = await request(app)
			.get("/admin/accountlist/amount")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return the list of users", async () => {
		const response: Response = await request(app)
			.get("/admin/accountlist/0")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});

	it("Should return an Ok when password is changed", async () => {
		const userData: UserData = new UserData("finn@hva.nl", "$2b$10$hashedpassword", "ADMIN", "test", "example", "software");
		sinon.stub(passwordUtil, "verifyPasswordWithArgon").resolves(true);

		mysqlUserObject.getUserByEmail.resolves(new Ok(userData));
		mysqlUserObject.updatePassword.resolves(new Ok());

		const response: Response = await request(app)
			.patch("/employee/password")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send({
				oldPassword: "ASDqwe123",
				newPassword: "123qweASD"
			});

		expect(response.status).to.equal(200);
	});
});
