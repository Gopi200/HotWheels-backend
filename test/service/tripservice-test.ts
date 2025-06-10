import sinon from "sinon";
import { SessionManager } from "../../src/util/sessionmanager";
import { Err, Ok, Result } from "../../src/util/result";
import { expect } from "chai";
import { TripDatabase } from "../../src/data/interfaces/tripdatabase";
import { TripService } from "../../src/service/tripservice";
import { Trip } from "../../src/model/trip";


/**
 * @author Robin Walthuis
 */
describe("TripService", () => {
	let mockDatabase: TripDatabase;
	let service: TripService;
	let sessionManager: SessionManager;

	beforeEach(() => {
		mockDatabase = {
			getTripAmountByUser: sinon.stub().resolves(new Ok(200)),
			getTripSetByUser: sinon.stub().resolves(new Ok(200)),
			createTrips: sinon.stub().resolves(new Ok(201)),
			updateTrip: sinon.stub().resolves(new Ok(200)),
			deleteTrip: sinon.stub().resolves(new Ok(200))
		};
		service = new TripService(mockDatabase);
		sessionManager = SessionManager.initializer();
	});

	afterEach(() => {
		sinon.restore();
	});

	it("should return an error on a NaN set number", async () => {
		sinon.stub(sessionManager, "getInfoBySession").returns({ email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity });
		const result: Result<Trip[]> = await service.getTripSetByUser("sessionId", +"Not a number");
		expect(result).to.be.instanceOf(Err);
		expect(result.getErr()[0]).to.equal(400);
	});

	it("should return an error on an out of bounds set number", async () => {
		sinon.stub(sessionManager, "getInfoBySession").returns({ email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity });
		const result: Result<Trip[]> = await service.getTripSetByUser("sessionId", Infinity);
		expect(result).to.be.instanceOf(Err);
		expect(result.getErr()[0]).to.equal(400);
	});

	it("should return an error on a decimal set number", async () => {
		sinon.stub(sessionManager, "getInfoBySession").returns({ email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity });
		const result: Result<Trip[]> = await service.getTripSetByUser("sessionId", 3.1415);
		expect(result).to.be.instanceOf(Err);
		expect(result.getErr()[0]).to.equal(400);
	});

	it("should return an ok on a valid set number", async () => {
		sinon.stub(sessionManager, "getInfoBySession").returns({ email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity });
		const result: Result<Trip[]> = await service.getTripSetByUser("sessionId", 2025);
		expect(result).to.be.instanceOf(Ok);
	});
});
