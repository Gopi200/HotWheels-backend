import { describe } from "mocha";
import { app } from "../../src";
import * as sinon from "sinon";
import { RowDataPacket, Pool, createPool } from "mysql2";
import { Pool as PromisePool } from "mysql2/promise";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import { EmissionTypeSequelizeObject } from "../../src/data/models/orm/emissiontype";
import { EmissionData } from "../../src/util/jsonobjects";
import { TripSequelizeObject } from "../../src/data/models/orm/trip";

/**
 * @author Robin Walthuis
 */
describe("EmissionController", () => {
	let sessionId: string;
	let pool: sinon.SinonStubbedInstance<Pool>;

	beforeEach(() => {
		pool = sinon.stub(createPool({}));
		sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);
		sessionId = SessionManager.initializer().createSession("test@test.com", "ADMIN").expect("Could not create session").sessionId;
	});

	afterEach(() => {
		sinon.restore();
		SessionManager.initializer().deleteSession(sessionId);
	});

	it("Should return the emission and distance of a user", async () => {
		const emissionDataObject: EmissionData = { distance: 10, emission: 20 };

		const rowDataPacket: RowDataPacket[] = [emissionDataObject as RowDataPacket];
		pool.promise.returns({
			execute: sinon.stub().resolves([rowDataPacket])
		} as unknown as PromisePool);

		sinon.stub(TripSequelizeObject, "findOne").returns(
			Promise.resolve({
				get: () => {
					return emissionDataObject;
				}
			} as unknown as TripSequelizeObject)
		);

		const response: Response = await request(app)
			.get("/employee/emission/2025")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal(emissionDataObject);
	});

	it("Should return the emission types", async () => {
		const emissionDataObject: { name: string } = { name: "Test emission type 1" };

		const rowDataPacket: RowDataPacket[] = [emissionDataObject as RowDataPacket];
		pool.promise.returns({
			execute: sinon.stub().resolves([rowDataPacket])
		} as unknown as PromisePool);

		sinon.stub(EmissionTypeSequelizeObject, "findAll").returns(
			Promise.resolve([
				{
					get: () => {
						return emissionDataObject;
					}
				} as unknown as EmissionTypeSequelizeObject
			])
		);

		const response: Response = await request(app)
			.get("/employee/emission/types")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal([emissionDataObject.name]);
	});
});
