import { expect } from "chai";
import { it } from "mocha";
import { LoginData } from "../../src/model/logindata";

describe("LoginData", () => {
	/**
	 * Tests if the function returns true with the given values.
	 * @author Finn Tigchelaar
	 */
	it("Should return true if email and password are correct values", () => {
		const data: LoginData = new LoginData("test@example.com", "ASDqwe123");
		expect(data.verify()).to.equal(true);
	});

	/**
	 * Tests if the function returns false with the given values.
	 * @author Finn Tigchelaar
	 */
	it("Should return false when email is not een email", () => {
		const data: LoginData = new LoginData("test@example", "ASDqwe123");
		expect(data.verify()).to.equal(false);
	});

	/**
	 * Tests if the function returns false with the given values.
	 * @author Finn Tigchelaar
	 */
	it("Should return false when password does not meet minimum criteria", () => {
		const data: LoginData = new LoginData("test@example.com", "qweqwe123");
		expect(data.verify()).to.equal(false);
	});

	/**
	 * Tests if the function returns false with the given values.
	 * @author Finn Tigchelaar
	 */
	it("Should return false when both password and email are incorrect", () => {
		const data: LoginData = new LoginData("test@example", "qweqwe123");
		expect(data.verify()).to.equal(false);
	});
});
