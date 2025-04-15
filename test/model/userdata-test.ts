import { expect } from "chai";
import { it } from "mocha";
import { UserData } from "../../src/model/userdata";

describe("UserData", () => {
	it("Should return the email", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.email).to.deep.eq("user@example.com");
	});

	it("Should return the password", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.password).to.deep.eq("Password123");
	});

	it("Should return the role", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.role).to.deep.eq("ADMIN");
	});

	it("Should return the firstname", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.firstname).to.deep.eq("test");
	});

	it("Should return the lastname", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.lastname).to.deep.eq("example");
	});

	it("Should return the department", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software");
		expect(result.department).to.deep.eq("software");
	});

	it("Should return the emission", () => {
		const result: UserData = new UserData("user@example.com", "Password123", "ADMIN", "test", "example", "software", 170);
		expect(result.emission).to.deep.eq(170);
	});
});
