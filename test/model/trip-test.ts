import { assert } from "chai";
import { Trip } from "../../src/model/trip";

describe("Trip", () => {
	it("Should return false on invalid distance", () => {
		const trip: Trip = new Trip(+"Hi", false, "Test emission type", 10, "test@test.com");
		assert(!trip.validate());
	});

	it("Should return false on invalid business", () => {
		const trip: Trip = new Trip(1, undefined as unknown as boolean, "Test emission type", 10, "test@test.com");
		assert(!trip.validate());
	});

	it("Should return false on invalid emission type", () => {
		const trip: Trip = new Trip(1, false, "", 10, "test@test.com");
		assert(!trip.validate());
	});

	it("Should return false on invalid date", () => {
		const trip: Trip = new Trip(1, false, "Test emission type", -3, "test@test.com");
		assert(!trip.validate());
	});

	it("Should return false on invalid email", () => {
		const trip: Trip = new Trip(1, false, "Test emission type", 10, "NotAnEmail");
		assert(!trip.validate());
	});
});
