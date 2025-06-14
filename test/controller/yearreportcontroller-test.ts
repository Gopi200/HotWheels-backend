import { describe } from "mocha";
import { app } from "../../src";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";

/**
 * @author Noah Benabdallah
 */
describe("yearReportController", () => {
	let sessionId: string;

	beforeEach(() => {
		sessionId = SessionManager.initializer().createSession("japiekrekel@test.com", "ADMIN").expect("Could not find unique session id.").sessionId;
	});

	afterEach(() => {
		SessionManager.initializer().deleteSession(sessionId);
	});

	/**
	 * Controller should respond with status 200 on succes
	 * @author Noah Benabdallah
	 */
	it("Should return the vehicles and the totaldistance per vehicle", async () => {
		const response: Response = await request(app)
			.get("/admin/yearreport")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
	});
});
