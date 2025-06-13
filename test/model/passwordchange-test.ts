import { expect } from "chai";
import { it } from "mocha";
import { PasswordChange } from "../../src/model/passwordchange";

describe("PasswordChange", () => {
	/**
	 * Tests if it doesn't return 123qweASD.
	 * @author Finn Tigchelaar
	 */
	it("Should not have the value 123qweASD", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123");
		expect(result.newPassword).to.not.eq("123qweASD");
	});

	/**
	 * Tests if the function returns true when the right conditions are met.
	 * @author Finn Tigchelaar
	 */
	it("Should return true if it has the minimum conditions", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123");
		expect(result.verifyPassword("123qweASD")).to.eq(true);
	});

	/**
	 * Tests if the function returns false when it is not an correct password.
	 * @author Finn Tigchelaar
	 */
	it("Should return false if it does not meet the minimum conditions", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123");
		expect(result.verifyPassword("123qweasd")).to.eq(false);
	});
});
