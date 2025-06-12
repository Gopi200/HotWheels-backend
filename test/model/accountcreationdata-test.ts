import { expect } from "chai";
import { AccountCreationData } from "../../src/model/accountcreationdata";
import sinon from "sinon";

describe("AccountCreationData", () => {
	it("Should return the email", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.email).to.deep.eq("user@example.com");
	});

	it("Should return the firstname", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.firstname).to.deep.eq("test");
	});

	it("Should return the lastname", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.lastname).to.deep.eq("example");
	});

	it("Should return the department", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.department).to.deep.eq("software");
	});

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

	it("Should return the empty hash", () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.hash).to.deep.eq("");
	});

	it("Should return true when given correct login data", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "test", "example", "software");
		expect(result.newAccountVerify()).to.eq(true);
	});

	it("Should return false when given incorrect login data", async () => {
		const result: AccountCreationData = new AccountCreationData("user@example.com", "", "example", "software");
		expect(result.newAccountVerify()).to.eq(false);
	});
});
