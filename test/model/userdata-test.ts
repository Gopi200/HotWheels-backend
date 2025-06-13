import { expect } from "chai";
import { it } from "mocha";
import { UserData } from "../../src/model/userdata";

describe("UserData", () => {
	/**
	 * Tests if emission gives the given value.
	 * @author Finn Tigchelaar
	 */
	it("Should return the emission when its given an value", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software", 170);
		expect(result.emission).to.deep.eq(170);
	});

	/**
	 * Tests if emission gives 0 as value when there was no input.
	 * @author Finn Tigchelaar
	 */
	it("Should return 0 if emission was not defined", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.emission).to.deep.eq(0);
	});
});
