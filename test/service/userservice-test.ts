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
import { ResponseBodyLogin } from "../../src/util/jsonobjects";
import { LoginData } from "../../src/model/logindata";
import { AccountCreationData } from "../../src/model/accountcreationdata";


/**
 * @author Finn Tigchelaar
 */
describe("UserService", () => {
	let userService: UserService;
	let mysqlUserObject: sinon.SinonStubbedInstance<UserMysql>;
	let sessionManager: sinon.SinonStubbedInstance<SessionManager>;
	let accountCreationData: sinon.SinonStubbedInstance<AccountCreationData>;

	// Initialize the UserService and mock dependencies before each test
	beforeEach(() => {
		mysqlUserObject = sinon.createStubInstance(UserMysql);
		sessionManager = sinon.createStubInstance(SessionManager);
		sinon.stub(SessionManager, "initializer").returns(sessionManager as unknown as StubbedInstance<SessionManager>);
		userService = new UserService(mysqlUserObject);
		accountCreationData = sinon.createStubInstance(AccountCreationData);
		// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
		sinon.stub<AccountCreationData & { constructor: Function }, "constructor">(AccountCreationData.prototype, "constructor").returns(accountCreationData);
	});

	// Restore the original methods after each test
	afterEach(() => {
		sinon.restore();
	});

	/**
	 * Should return a session ID and role on successful login.
	 * @author Finn Tigchelaar
	 */
	it("Should return a session ID and role on successful login", async () => {
		// Mock UserData and verifyPasswordWithArgon
		const userData: UserData = new UserData("test@example.com", "$2b$10$hashedpassword", "USER", "test", "example", "software");
		sinon.stub(passwordUtil, "verifyPasswordWithArgon").resolves(true);

		// Mock mysqlUserObject.readUser method
		mysqlUserObject.getUserByEmail.resolves(new Ok(200, userData));

		// Mock sessionManager.createSession method
		const returnBody: ReturnBody = { sessionId: "12345", expiryTime: 111111 };
		sessionManager.createSession.returns(new Ok(200, returnBody));

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("test@example.com", "Password123");

		// Check if the result is an Ok object with the correct data
		expect(result).to.be.instanceOf(Ok);
		const data: ResponseBodyLogin = result.unwrap()[1];
		expect(data.sessionId).to.equal("12345");
		expect(data.role).to.equal("USER");
	});

	/**
	 * Should return an error if password verification fails.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if password verification fails", async () => {
		// Mock UserData and verifyPasswordWithArgon
		const userData: LoginData = new LoginData("test@example.com", "WrongPassword");
		sinon.stub(userData, "verify").returns(true);
		sinon.stub(passwordUtil, "verifyPasswordWithArgon").resolves(false);

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("test@example.com", "WrongPassword");

		// Check if the result is an Err object with the correct error message
		expect(result).to.be.instanceOf(Err);
		const [errorCode, errorMessage] = result.getErr();
		expect(errorCode).to.equal(401);
		expect(errorMessage).to.equal("Invalid email/password");
	});

	/**
	 * Should return an error if user is not found.
	 * @author Finn Tigchelaar
	 */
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

	/**
	 * Should return an error if UserData verification fails.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if UserData verification fails", async () => {
		// Mock UserData
		const userData: LoginData = new LoginData("test@example.com", "$2b$10$hashedpassword");
		sinon.stub(userData, "verify").returns(false);

		// Mock mysqlUserObject.readUser method
		mysqlUserObject.getUserByEmail.resolves(new Ok(200, new UserData("test@example.com", "$2b$10$hashedpassword", "USER", "test", "example", "software")));

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("test@example.com", "Password123");

		// Check if the result is an Err object with the correct error message
		expect(result).to.be.instanceOf(Err);
		const [errorCode, errorMessage] = result.getErr();
		expect(errorCode).to.equal(401);
		expect(errorMessage).to.equal("Invalid email/password");
	});

	/**
	 * Should return an error if the session does not exist.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if the session does not exist", async () => {
		sessionManager.validateSession.returns(false);

		const result: Result = userService.handleLogout("nonexistentsession");

		expect(result).to.be.instanceOf(Err);
		const [errorCode] = result.getErr();
		expect(errorCode).to.equal(401);
	});

	/**
	 * Should return an error if account creation data is not correct.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if account creation data is not correct", async () => {
		const newAccount: AccountCreationData = new AccountCreationData("test@example", "test", "example", "software");
		sinon.stub(newAccount, "newAccountVerify").returns(false);

		const result: Result<{ password: string }> = await userService.handleAccountCreation("test@example", "test", "example", "software");

		expect(result).to.be.instanceOf(Err);
		const [errorCode, errormessage] = result.getErr();
		expect(errorCode).to.equal(400);
		expect(errormessage).to.equal("Invalid credentials");
	});

	/**
	 * Should return an password if data is correct.
	 * @author Finn Tigchelaar
	 */
	it("Should return an password if data is correct", async () => {
		mysqlUserObject.createUser.resolves(new Ok(200));

		const result: Result<{ password: string }> = await userService.handleAccountCreation("test@example.nl", "test", "example", "software");

		expect(result).to.be.instanceOf(Ok);
		const data: { password: string } = result.unwrap()[1];
		expect(data).to.have.property("password");
		expect(data.password).to.be.a("string").with.length.greaterThan(0);
	});

	/**
	 * Should return a session ID and role on successful login.
	 * @author Finn Tigchelaar
	 */
	it("Should return a session ID and role on successful login", async () => {
		// Mock UserData and verifyPasswordWithArgon
		const userData: UserData = new UserData("test@example.com", "$2b$10$hashedpassword", "USER", "test", "example", "software");
		sinon.stub(passwordUtil, "verifyPasswordWithArgon").resolves(true);

		// Mock mysqlUserObject.readUser method
		mysqlUserObject.getUserByEmail.resolves(new Ok(200, userData));

		// Mock sessionManager.createSession method
		const returnBody: ReturnBody = { sessionId: "12345", expiryTime: 111111 };
		sessionManager.createSession.returns(new Ok(200, returnBody));

		// Call the handleLogin method
		const result: Result<ResponseBodyLogin> = await userService.handleLogin("test@example.com", "Password123");

		// Check if the result is an Ok object with the correct data
		expect(result).to.be.instanceOf(Ok);
		const data: ResponseBodyLogin = result.unwrap()[1];
		expect(data.sessionId).to.equal("12345");
		expect(data.role).to.equal("USER");
	});

	/**
	 * Should return an error if user is not found.
	 * @author Finn Tigchelaar
	 */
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

	/**
	 * Should return an error if the session does not exist.
	 * @author Finn Tigchelaar
	 */
	it("Should return an error if the session does not exist", async () => {
		sessionManager.getInfoBySession.returns(undefined as unknown as Session);

		const result: Result = userService.handleLogout("nonexistentsession");

		expect(result).to.be.instanceOf(Err);
		const [errorCode] = result.getErr();
		expect(errorCode).to.equal(401);
	});

	/**
	 * Should return Ok object if the password has changed correctly.
	 * @author Finn Tigchelaar
	 */
	it("Should return Ok object if the password has changed correctly", async () => {
		mysqlUserObject.getUserByEmail.resolves(
			new Ok(200, new UserData("test@example.com", "$argon2id$v=19$m=65536,t=3,p=4$iN+vO7l8xIZyAZI5fSfafw$dUEM1mBbLuAzgViBtsRptLStRN2IktNqY5lyn0Zs8zQ", "ADMIN", "Test", "Example", "Software"))
		);
		mysqlUserObject.updatePassword.resolves(new Ok(200));

		const result: Result = await userService.handlePasswordChange("ASDqwe123", "123qweASD", "test@example.com");

		expect(result).to.deep.equal(new Ok(200));
	});

	/**
	 * Should return Err object if the new password is incorrect.
	 * @author Finn Tigchelaar
	 */
	it("Should return Err object if the new password is incorrect", async () => {
		mysqlUserObject.getUserByEmail.resolves(
			new Ok(200, new UserData("test@example.com", "$argon2id$v=19$m=65536,t=3,p=4$iN+vO7l8xIZyAZI5fSfafw$dUEM1mBbLuAzgViBtsRptLStRN2IktNqY5lyn0Zs8zQ", "ADMIN", "Test", "Example", "Software"))
		);
		mysqlUserObject.updatePassword.resolves(new Ok(200));

		const result: Result = await userService.handlePasswordChange("ASDqwe123", "hoiikbenfout", "test@example.com");

		expect(result).to.deep.equal(new Err(400, "Does not meet the minimum requirements"));
	});

	/**
	 * Should throw an error when email is undefined.
	 * @author Finn Tigchelaar
	 */
	it("Should throw an error when email is undefined", async () => {
		const noEmail: unknown = undefined;

		try {
			await userService.handleAccountDeletion(noEmail as string);
			throw new Error("Test failed: no error thrown");
		} catch (error: unknown) {
			if (error instanceof Error) {
				expect(error).to.be.instanceOf(Error);
				expect(error.message).to.equal("Email is required");
			}
		}
	});

	/**
	 * Should throw an error when email is empty string.
	 * @author Finn Tigchelaar
	 */
	it("Should throw an error when email is empty string", async () => {
		const noEmail: string = "";

		try {
			await userService.handleAccountDeletion(noEmail as string);
			throw new Error("Test failed: no error thrown");
		} catch (error: unknown) {
			if (error instanceof Error) {
				expect(error).to.be.instanceOf(Error);
				expect(error.message).to.equal("Email is required");
			}
		}
	});

	/**
	 * Should return an Ok object when the email was a correct email.
	 * @author Finn Tigchelaar
	 */
	it("Should return an Ok object when the email was a correct email", async () => {
		mysqlUserObject.deleteUserAccount.resolves(new Ok(200));

		const result: Result = await userService.handleAccountDeletion("test@example.com");

		expect(result).to.deep.equal(new Ok(200));
	});
});
