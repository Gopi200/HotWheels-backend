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

describe("UserController", () => {
	let application: express.Application;
	let userService: sinon.SinonStubbedInstance<UserService>;
	let sessionId: string;

	// Initialize the app and mock the UserService before each test
	beforeEach(() => {
		userService = sinon.createStubInstance(UserService);
		const userController: UserController = new UserController(userService as unknown as UserService);
		sessionId = SessionManager.initializer().createSession("finn@hva.nl", "ADMIN").expect("Could not create session").sessionId;

		application = express();
		application.use(express.json());
		application.post("/login", (req, res) => userController.login(req, res));
		application.get("/admin/accountlist/:setNumber", (req, res) => userController.getAccountListData(req, res));
		application.get("/admin/accountlist/amount", (req, res) => userController.getAccountListAmount(req, res));
		app.post("/account-creation", (req, res) => userController.accountCreation(req, res));
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId);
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

	it("Should successfully create a account", async () => {
		userService.handleAccountCreation.resolves(new Ok({ password: "ASDASDasdada1" }));

		const response: Response = await request(app).post("/account-creation").send({
			email: "test@example.nl",
			firstname: "test",
			lastname: "example",
			department: "Software"
		});

		// Check if the status code is 200
		expect(response.status).to.equal(200);

		// Check if the response data is "ASDASDasdada1"
		expect(response.body.password).to.equal("ASDASDasdada1");
	});

	it("Should return an error if account creation fails", async () => {
		userService.handleAccountCreation.resolves(new Err(400, "Invalid credentials"));

		const response: Response = await request(app).post("/account-creation").send({
			email: "test@example.nl",
			firstname: "test",
			lastname: "example",
			department: "Software"
		});

		// Check if the status code is 401
		expect(response.status).to.equal(400);
		// Check if the response data is "Invalid email/password"
		expect(response.body).to.equal("Invalid credentials");
	});

	it("Should return 500 if an exception occurs on account creation", async () => {
		userService.handleAccountCreation.rejects(new Error("Internal server error"));

		const response: Response = await request(app).post("/account-creation").send({
			email: "test@example.nl",
			firstname: "test",
			lastname: "example",
			department: "Software"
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
});
