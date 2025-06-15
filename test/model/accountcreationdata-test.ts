import { expect } from "chai";
import { AccountCreationData } from "../../src/model/accountcreationdata";
import sinon from "sinon";

describe("AccountCreationData", () => {
	/**
	 * Tests if it returns the email.
	 * @author Finn Tigchelaar
	 */
	it("Should return the email", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.email).to.deep.eq("user@example.com");
	});

	/**
	 * Tests if it returns the firstname.
	 * @author Finn Tigchelaar
	 */
	it("Should return the firstname", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.firstname).to.deep.eq("test");
	});

	/**
	 * Tests if it returns the lastname.
	 * @author Finn Tigchelaar
	 */
	it("Should return the lastname", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.lastname).to.deep.eq("example");
	});

	/**
	 * Tests if it returns the department.
	 * @author Finn Tigchelaar
	 */
	it("Should return the department", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.department).to.deep.eq("software");
	});

	/**
	 * Tests if it creates an password for the user.
	 * @author Finn Tigchelaar
	 */
	it("Should return the password", () => {
		const spy: sinon.SinonSpy<[], string> = sinon.spy(AccountCreationData.prototype, "generateNewPassword");

		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		const password: string = result.password;

		expect(spy.calledOnce).to.equal(true);
		expect(password).to.match(/[A-Z]{8}/);
		expect(password).to.match(/[a-z]{8}/);
		expect(password).to.match(/[0-9]{1}/);

		spy.restore();
	});

	/**
	 * Tests if it returns an empty hash.
	 * @author Finn Tigchelaar
	 */
	it("Should return the empty hash", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.hash).to.deep.eq("");
	});

	/**
	 * Tests if it returns true when the input data is correct.
	 * @author Finn Tigchelaar
	 */
	it("Should return true when given correct login data", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.newAccountVerify()).to.eq(true);
	});

	/**
	 * Tests if it returns false when the input data is incorrect.
	 * @author Finn Tigchelaar
	 */
	it("Should return false when given incorrect login data", async () => {
		const result: AccountCreationData = new AccountCreationData("", "test", "example", "software");
		expect(result.newAccountVerify()).to.eq(false);
	});

	/**
	 * Tests if it returns false when the input data is incorrect.
	 * @author Robin Walthuis
	 */
	it("Should return false when given name is empty", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "", "example", "software");
		expect(result.newAccountVerify()).to.eq(false);
	});

	/**
	 * Tests if it returns true when the input data is correct.
	 * @author Robin Walthuis
	 */
	it("Should return true when given name is at least 1 character", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "A", "example", "software");
		expect(result.newAccountVerify()).to.eq(true);
	});

	/**
	 * Tests if it returns true when the input data is correct.
	 * @author Robin Walthuis
	 */
	it("Should return true when given name is exactly 100 characters", async () => {
		const result: AccountCreationData = new AccountCreationData(
			"user@example.com",
			"0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789",
			"example",
			"software"
		);
		expect(result.newAccountVerify()).to.eq(true);
	});

	/**
	 * Tests if it returns false when the input data is incorrect.
	 * @author Robin Walthuis
	 */
	it("Should return false when given name is exactly 101 characters", async () => {
		const result: AccountCreationData = new AccountCreationData(
			"user@example.com",
			"90123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789",
			"example",
			"software"
		);
		expect(result.newAccountVerify()).to.eq(false);
	});

	/**
	 * Tests if it returns false when the input data is incorrect.
	 * @author Robin Walthuis
	 */
	it("Should return false when given last name is empty", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "", "software");
		expect(result.newAccountVerify()).to.eq(false);
	});

	/**
	 * Tests if it returns true when the input data is correct.
	 * @author Robin Walthuis
	 */
	it("Should return true when given last name is at least 1 character", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "Test", "A", "software");
		expect(result.newAccountVerify()).to.eq(true);
	});

	/**
	 * Tests if it returns true when the input data is correct.
	 * @author Robin Walthuis
	 */
	it("Should return true when given last name is exactly 100 characters", async () => {
		const result: AccountCreationData = new AccountCreationData(
			"user@example.com",
			"test",
			"0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789",
			"software"
		);
		expect(result.newAccountVerify()).to.eq(true);
	});

	/**
	 * Tests if it returns false when the input data is incorrect.
	 * @author Robin Walthuis
	 */
	it("Should return false when given last name is exactly 101 characters", async () => {
		const result: AccountCreationData = new AccountCreationData(
			"user@example.com",
			"test",
			"90123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789",
			"software"
		);
		expect(result.newAccountVerify()).to.eq(false);
	});
});
