import { it, describe } from "mocha";
import request, { Response } from "supertest";
import { expect } from "chai";
import { SessionManager } from "../../src/util/sessionmanager";
import { app } from "../../src";
import { deleteMysql, deleteSequelize, insertMysql, insertSequelize } from "../../src/util/insertanddeletedata";
import { UserSequelizeObject } from "../../src/data/models/orm/user";
import { EmissionTypeSequelizeObject } from "../../src/data/models/orm/emissiontype";
import { TripSequelizeObject } from "../../src/data/models/orm/trip";
import { DepartmentSequelizeObject } from "../../src/data/models/orm/department";

/**
 * @author Robin Walthuis
 */
describe("Trip E2E tests", () => {
    let sessionId: string;

    beforeEach(async () => {
        await insertMysql("Department", ["name"], ["Test department"]);
        await insertSequelize(DepartmentSequelizeObject, { name: "Test department" });
        await insertMysql("User", ["email", "firstName", "lastName", "Department_name"], ["test@test.com", "test", "example", "Test department"]);
        // eslint-disable-next-line @typescript-eslint/naming-convention
        await insertSequelize(UserSequelizeObject, { email: "test@test.com", firstName: "test", lastName: "example", Department_name: "Test department" });
        await insertMysql("EmissionType", ["name", "emission"], ["Test emission type", "3"]);
        await insertSequelize(EmissionTypeSequelizeObject, { name: "Test emission type", emission: "3" });
        sessionId = SessionManager.initializer().createSession("test@test.com", "ADMIN").expect("Could not create session").sessionId;
    });

    afterEach(async () => {
        await deleteMysql("User", "email = 'test@test.com'");
        await deleteSequelize(UserSequelizeObject, { email: "test@test.com" });
        await deleteMysql("Department", "name = 'Test department'");
        await deleteSequelize(DepartmentSequelizeObject, { name: "Test department" });
        await deleteMysql("EmissionType", "name = 'Test emission type'");
        await deleteSequelize(EmissionTypeSequelizeObject, { name: "Test emission type" });
        SessionManager.initializer().deleteSession(sessionId);
    });

    it("should return status 200 when successfully getting trips", async () => {
        await insertMysql("Trip", ["distance", "business", "date", "EmissionType_name", "User_email"], ["10", "1", "2025-06-13", "Test emission type", "test@test.com"]);
        // eslint-disable-next-line @typescript-eslint/naming-convention
        await insertSequelize(TripSequelizeObject, { distance: 10, business: 1, date: new Date(2025, 5, 13), EmissionType_name: "Test emission type", User_email: "test@test.com" });
        await insertMysql("Trip", ["distance", "business", "date", "EmissionType_name", "User_email"], ["10", "1", "2025-06-12", "Test emission type", "test@test.com"]);
        // eslint-disable-next-line @typescript-eslint/naming-convention
        await insertSequelize(TripSequelizeObject, { distance: 10, business: 1, date: new Date(2025, 5, 12), EmissionType_name: "Test emission type", User_email: "test@test.com" });

        const response: Response = await request(app)
            .get("/employee/trips/0")
            .set("Cookie", [`sessionId=${sessionId}`]);

        await deleteMysql("Trip", "date = '2025-06-13' AND User_email = 'test@test.com' AND business = '1'");
        // eslint-disable-next-line @typescript-eslint/naming-convention
        await deleteSequelize(TripSequelizeObject, {date: new Date(2025, 5, 13), User_email: "test@test.com", business: 1});
        await deleteMysql("Trip", "date = '2025-06-12' AND User_email = 'test@test.com' AND business = '1'");
        // eslint-disable-next-line @typescript-eslint/naming-convention
        await deleteSequelize(TripSequelizeObject, {date: new Date(2025, 5, 12), User_email: "test@test.com", business: 1});

        expect(response.status).to.equal(200);
        console.log(new Date(2025, 5, 13).getTime()/1000);
        console.log(response.body);
        expect(response.body[0]).to.deep.equal({ distance: 10, business: true, date: 1749765600, emissionType: "Test emission type"});
        expect(response.body[1]).to.deep.equal({ distance: 10, business: true, date: 1749679200, emissionType: "Test emission type"});
    });
});
