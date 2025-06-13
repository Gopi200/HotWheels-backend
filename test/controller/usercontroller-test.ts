import { expect } from "chai";
import { it, describe, beforeEach } from "mocha";
import * as sinon from "sinon";
import { Ok, Err } from "../../src/util/result";
import request, { Response } from "supertest";
import express from "express";
import { UserController } from "../../src/controller/usercontroller";
import { UserService } from "../../src/service/userservice";
import { SessionManager } from "../../src/util/sessionmanager";


/**
 * @author Finn Tigchelaar
 */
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
		application.post("/account-creation", (req, res) => userController.accountCreation(req, res));
		application.delete("/delete-account", (req, res) => userController.deleteUserAccount(req, res));
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId);
		sinon.restore();
	});

	/**
	 * Tests if de /delete-account route works.
	 * @author Finn Tigchelaar
	 */
	it("Should return 200 if data for an account is correctly send", async () => {
		userService.handleAccountDeletion.resolves(new Ok(200));

		const response: Response = await request(application).delete("/delete-account").send({
			firstname: "test",
			lastname: "example",
			email: "test@example.com",
			department: "Software",
			role: "MEDEWERKER",
			emission: 0
		});

		expect(response.status).to.equal(200);
	});

	/**
	 * Tests if there is an error thrown when there was send an empty body.
	 * @author Finn Tigchelaar
	 */
	it("Should throw an error if there is no account data send", async () => {
		const response: Response = await request(application).delete("/delete-account").send({});

		expect(response.status).to.equal(500);
	});

	/**
	 * Tests if the cookies is set when login is a succes.
	 * @author Finn Tigchelaar
	 */
	it("Should login successfully and set a cookie", async () => {
		userService.handleLogin.resolves(new Ok(200, { sessionId: "12345", expiryTime: 111111111, role: "USER" }));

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

	/**
	 * Tests if it returns an error when login fails.
	 * @author Finn Tigchelaar
	 */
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

	/**
	 * Tests if a exception occurs that it can handle that
	 * @author Finn Tigchelaar
	 */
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

	/**
	 * Tests what happens when an account is created.
	 * @author Finn Tigchelaar
	 */
	it("Should successfully create a account", async () => {
		userService.handleAccountCreation.resolves(new Ok(201, { password: "ASDASDasdada1" }));

		const response: Response = await request(application).post("/account-creation").send({
			email: "test@example.nl",
			firstname: "test",
			lastname: "example",
			department: "Software"
		});

		// Check if the status code is 201
		expect(response.status).to.equal(201);

		// Check if the response data is "ASDASDasdada1"
		expect(response.body.password).to.equal("ASDASDasdada1");
	});

	/**
	 * Tests what happens when account creation fails.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if account creation fails", async () => {
		userService.handleAccountCreation.resolves(new Err(400, "Invalid credentials"));

		const response: Response = await request(application).post("/account-creation").send({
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

	/**
	 * Tests what happens when an exception occurs.
	 * @author Finn Tigchelaar
	 */
	it("Should return 500 if an exception occurs on account creation", async () => {
		userService.handleAccountCreation.rejects(new Error("Internal server error"));

		const response: Response = await request(application).post("/account-creation").send({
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
});
