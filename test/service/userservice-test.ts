import { expect } from "chai";
import { it, describe, beforeEach, afterEach } from "mocha";
import * as sinon from "sinon";
import { UserService } from "../../src/service/userservice";
import { UserMysql } from "../../src/data/models/usermysql";
import { UserData } from "../../src/model/userdata";
import { Ok, Err, Result } from "../../src/util/result";
import { ReturnBody, Session, SessionManager } from "../../src/util/sessionmanager";
import * as passwordUtil from "../../src/util/password";
import { StubbedInstance } from "ts-sinon";
import { ResponseBodyLogin } from "../util/jsonobjects";

describe("UserService", () => {
	let userService: UserService;
	let mysqlUserObject: sinon.SinonStubbedInstance<UserMysql>;
	let sessionManager: sinon.SinonStubbedInstance<SessionManager>;

	// Initialize the UserService and mock dependencies before each test
	beforeEach(() => {
		mysqlUserObject = sinon.createStubInstance(UserMysql);
		sessionManager = sinon.createStubInstance(SessionManager);
		sinon.stub(SessionManager, "initializer").returns(sessionManager as unknown as StubbedInstance<SessionManager>);
		userService = new UserService(mysqlUserObject);
	});

	// Restore the original methods after each test
	afterEach(() => {
		sinon.restore();
	});

	it("Should return a session ID and role on successful login", async () => {
		// Mock UserData and verifyPasswordWithArgon
		const userData: UserData = new UserData("test@example.com", "$2b$10$hashedpassword", "USER", "test", "example", "software");
		sinon.stub(passwordUtil, "verifyPasswordWithArgon").resolves(true);

		// Mock mysqlUserObject.readUser method
		mysqlUserObject.getUserByEmail.resolves(new Ok(userData));

		// Mock sessionManager.createSession method
		const returnBody: ReturnBody = { sessionId: "12345", expiryTime: 111111 };
		sessionManager.createSession.returns(new Ok(returnBody));

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("test@example.com", "Password123");

		// Check if the result is an Ok object with the correct data
		expect(result).to.be.instanceOf(Ok);
		const data: ResponseBodyLogin = result.unwrap();
		expect(data.sessionId).to.equal("12345");
		expect(data.role).to.equal("USER");
	});

	it("Should return an error if user is not found", async () => {
		// Mock mysqlUserObject.readUser method to return an error
		mysqlUserObject.getUserByEmail.resolves(new Err(401, "Invalid email/password"));

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("nonexistent@example.com", "Password123");

		// Check if the result is an Err object with the correct error message
		expect(result).to.be.instanceOf(Err);
		const [errorCode, errorMessage] = result.getErr();
		expect(errorCode).to.equal(401);
		expect(errorMessage).to.equal("Invalid email/password");
	});

	it("Should return an error if the session does not exist", async () => {
		sessionManager.getInfoBySession.returns(undefined as unknown as Session);

		const result: Result = userService.handleLogout("nonexistentsession");

		expect(result).to.be.instanceOf(Err);
		const [errorCode] = result.getErr();
		expect(errorCode).to.equal(401);
	});
});
