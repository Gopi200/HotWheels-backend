import { expect } from "chai";
import { it } from "mocha";
import { PasswordChange } from "../../src/model/passwordchange";

describe("PasswordChange", () => {
	it("Should not have the value 123qweASD", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123", "123qweASD");
		expect(result.newPassword).to.not.eq("123qweASD");
	});

	it("Should return true if it has the minimum conditions", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123", "123qweASD");
		expect(result.verifyPassword("123qweASD")).to.eq(true);
	});

	it("Should return false if it does not meet the minimum conditions", () => {
		const result: PasswordChange = new PasswordChange("noah@hva.nl", "ASDqwe123", "123qweasd");
		expect(result.verifyPassword("123qweasd")).to.eq(false);
	});
});
