import { expect } from "chai";
import { it } from "mocha";
import { UpdateUser } from "../../src/model/updateuser";

describe("UpdateUser", () => {
	/**
	 * Tests if the verify function does not trigger the error.
	 * @author Finn Tigchelaar
	 */
	it("Should throw error with message succes", () => {
		try {
			new UpdateUser("user@example.com", "software", "ADMIN");
			throw new Error("succes");
		} catch (err) {
			if (err instanceof Error) {
				expect(err.message).to.equal("succes");
			} else {
				throw new Error("Caught value is not an Error instance");
			}
		}
	});

	/**
	 * Tests if the verify function triggers the error.
	 * @author Finn Tigchelaar
	 */
	it("Should throw error with message Set value when it was empty when 1 thing is an empty string", () => {
		try {
			new UpdateUser("user@example.com", "software", "");
			throw new Error("succes");
		} catch (err) {
			if (err instanceof Error) {
				expect(err.message).to.equal("Set value when it was empty");
			} else {
				throw new Error("Caught value is not an Error instance");
			}
		}
	});

	/**
	 * Tests if the verify function triggers the error.
	 * @author Finn Tigchelaar
	 */
	it("Should throw error with message Set value when it was empty when everything is an empty string", () => {
		try {
			new UpdateUser(null!, "", "");
			throw new Error("succes");
		} catch (err) {
			if (err instanceof Error) {
				expect(err.message).to.equal("Set value when it was empty");
			} else {
				throw new Error("Caught value is not an Error instance");
			}
		}
	});

	/**
	 * Tests if the verify function triggers the error.
	 * @author Finn Tigchelaar
	 */
	it("Should throw error with message Set value when it was empty when everything is undefined", () => {
		try {
			new UpdateUser(undefined!, "software", "ADMIN");
			throw new Error("succes");
		} catch (err) {
			if (err instanceof Error) {
				expect(err.message).to.equal("Set value when it was empty");
			} else {
				throw new Error("Caught value is not an Error instance");
			}
		}
	});
});
