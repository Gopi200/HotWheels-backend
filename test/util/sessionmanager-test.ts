import { assert, expect } from "chai";
import { it } from "mocha";
import { ReturnBody, Session, SessionManager } from "../../src/util/sessionmanager";
import { Ok, Result } from "../../src/util/result";

/**
 * @author Finn Tigchelaar
 */
describe("SessionManager", () => {
	let sessionManager: SessionManager;

	beforeEach(() => {
		sessionManager = SessionManager.initializer();
	});

	/**
	 * Should create a new session and return a session ID
	 * @author Finn Tigchelaar
	 */
	it("Should create a new session and return a session ID", () => {
		const result: Result<ReturnBody> = sessionManager.createSession("test@example.com", "admin");
		expect(result).to.be.instanceOf(Ok);
		const sessionId: ReturnBody = result.unwrap()[1];
		expect(sessionId).to.be.an("object");
		expect(sessionId).to.have.property("sessionId").that.is.a("string");
		expect(sessionId).to.have.property("expiryTime").that.is.a("number");
	});

	/**
	 * Should store the correct email and role in the session
	 * @author Finn Tigchelaar
	 */
	it("Should store the correct email and role in the session", () => {
		const result: Result<ReturnBody> = sessionManager.createSession("user@example.com", "user");
		const sessionInfo: ReturnBody = result.unwrap()[1];
		const session: Session = sessionManager.getInfoBySession(sessionInfo.sessionId);
		expect(session.email).to.eq("user@example.com");
		expect(session.role).to.eq("user");
	});

	/**
	 * Should validate an active session
	 * @author Finn Tigchelaar
	 */
	it("Should validate an active session", () => {
		const result: Result<ReturnBody> = sessionManager.createSession("valid@example.com", "user");
		const sessionInfo: ReturnBody = result.unwrap()[1];
		const isValid: boolean = sessionManager.validateSession(sessionInfo.sessionId);
		assert(isValid);
	});

	/**
	 * Should invalidate a session if it has expired
	 * @author Finn Tigchelaar
	 */
	it("Should invalidate a session if it has expired", () => {
		const result: Result<ReturnBody> = sessionManager.createSession("expired@example.com", "user");
		const sessionInfo: ReturnBody = result.unwrap()[1];
		// Manually expire the session
		sessionManager.getInfoBySession(sessionInfo.sessionId).expiryTime = Date.now() - 1000;
		const isValid: boolean = sessionManager.validateSession(sessionInfo.sessionId);
		assert(!isValid);
	});

	/**
	 * Should delete a session properly
	 * @author Finn Tigchelaar
	 */
	it("Should delete a session properly", () => {
		const result: Result<ReturnBody> = sessionManager.createSession("delete@example.com", "user");
		const sessionInfo: ReturnBody = result.unwrap()[1];
		sessionManager.deleteSession(sessionInfo.sessionId);
		const session: Session | undefined = sessionManager.getInfoBySession(sessionInfo.sessionId);
		assert(session === undefined);
	});

	/**
	 * Should not find email for a non-existing session
	 * @author Finn Tigchelaar
	 */
	it("Should not find email for a non-existing session", () => {
		const session: Session | undefined = sessionManager.getInfoBySession("non-existing-id");
		assert(session === undefined);
	});

	/**
	 * Should return false when validating a non-existing session
	 * @author Finn Tigchelaar
	 */
	it("Should return false when validating a non-existing session", () => {
		const isValid: boolean = sessionManager.validateSession("invalid-session-id");
		assert(!isValid);
	});
});
