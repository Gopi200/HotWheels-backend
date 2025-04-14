import { describe } from "mocha";
import { app } from "../../src";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";

describe("TripController", () => {
    let sessionId: string;
    
    beforeEach(() => {
        //TODO create a new user, give them some trips, test if the right trips get returned
        sessionId = SessionManager.initializer().createSession("test@test.com", "ADMIN").expect("Could not create session").sessionId;
    });

    afterEach(() => {
        SessionManager.initializer().deleteSession(sessionId);
    });

    it("Should return the amount of trips of a user", async () => {

        const response: Response = await request(app).get("/employee/trips/amount")
        .set("Cookie", [`sessionId=${sessionId}`]);

        expect(response.status).to.equal(200);
    });

    it("Should return the trips of a user", async () => {

        const response: Response = await request(app).get("/employee/trips/0")
        .set("Cookie", [`sessionId=${sessionId}`]);

        expect(response.status).to.equal(200);
    });
});