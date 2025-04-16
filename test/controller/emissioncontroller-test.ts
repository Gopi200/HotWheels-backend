import { describe } from "mocha";
import { app } from "../../src";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";

describe("EmissionController", () => {
    let sessionId: string;
    
    beforeEach(() => {
        //TODO create a new user, give them some trips, test if the right trips get returned
        sessionId = SessionManager.initializer().createSession("test@test.com", "ADMIN").expect("Could not create session").sessionId;
    });

    afterEach(() => {
        SessionManager.initializer().deleteSession(sessionId);
    });

    it("Should return the emission and distance of a user", async () => {

        const response: Response = await request(app).get("/employee/emission/2025")
        .set("Cookie", [`sessionId=${sessionId}`]);

        expect(response.status).to.equal(200);
    });
});