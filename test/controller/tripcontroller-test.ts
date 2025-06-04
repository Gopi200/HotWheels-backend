import { describe } from "mocha";
import { app } from "../../src";
import * as sinon from "sinon";
import { RowDataPacket, Pool, createPool } from "mysql2";
import { Pool as PromisePool } from "mysql2/promise";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import { TripSequelizeObject } from "../../src/data/models/orm/trip";
import { TripData, TripResponseData } from "../../src/util/jsonobjects";
import { Trip } from "../../src/model/trip";
import { assert } from "console";

describe("TripController", () => {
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

	it("Should return the amount of trips of a user", async () => {
		const tripAmountObject: { amount: number } = { amount: 2 };

		const rowDataPacket: RowDataPacket[] = [tripAmountObject as RowDataPacket];
		pool.promise.returns({
			execute: sinon.stub().resolves([rowDataPacket])
		} as unknown as PromisePool);

		sinon.stub(TripSequelizeObject, "count").returns(Promise.resolve(2));

		const response: Response = await request(app)
			.get("/employee/trips/amount")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
		expect(response.body.amount).to.equal(2);
	});

	it("Should return the trips of a user", async () => {
		const tripObject: TripData = { distance: 10, business: 1, date: 10, emissionType: "Test emission type", email: "test@test.com" };

		const rowDataPacket: RowDataPacket[] = [tripObject as RowDataPacket];
		pool.promise.returns({
			execute: sinon.stub().resolves([rowDataPacket])
		} as unknown as PromisePool);

		sinon.stub(TripSequelizeObject, "findAll").returns(
			Promise.resolve([
				{
					get: () => {
						return { distance: 10, business: 1, date: 10, emissionType: "Test emission type", email: "test@test.com" };
					}
				} as unknown as TripSequelizeObject
			])
		);

		const response: Response = await request(app)
			.get("/employee/trips/0")
			.set("Cookie", [`sessionId=${sessionId}`]);

		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal([new Trip(10, true, "Test emission type", 10, "test@test.com").jsonify({ exclude: ["email"] })]);
	});

	it("Should create trips", async () => {
		const tripDataObject: TripResponseData = { distance: 10, business: true, date: 10, emissionType: "Test emission type" };
		const tripObject: Trip = new Trip(tripDataObject.distance, tripDataObject.business, tripDataObject.emissionType, tripDataObject.date, "test@test.com");

		const queryStub: sinon.SinonStub = sinon.stub();
		pool.promise.returns({
			query: queryStub
		} as unknown as PromisePool);

		const createStub: sinon.SinonStub = sinon.stub(TripSequelizeObject, "bulkCreate");

		const response: Response = await request(app)
			.post("/employee/trip")
			.set("Cookie", [`sessionId=${sessionId}`])
			.send(tripDataObject);

		expect(response.status).to.equal(201);
		assert(createStub.calledOnceWith(tripObject) !== queryStub.calledOnceWith(tripObject));
	});
});
