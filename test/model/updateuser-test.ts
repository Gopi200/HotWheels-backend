import { expect } from "chai";
import { it } from "mocha";
import { UpdateUser } from "../../src/model/updateuser";

describe("UpdateUser", () => {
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

	it("Should throw error with message Set value when it was empty when everything is an empty string", () => {
		try {
			new UpdateUser("", "", "");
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
