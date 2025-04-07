import { assert, expect } from "chai";
import { it } from "mocha";
import { UserData } from "../../src/model/userdata";

describe("UserData", () => {

    it("Should return the email", () => {
        const result: UserData = new UserData("user@example.com", "Password123", "ADMIN");
        expect(result.email).to.deep.eq("user@example.com");
    });

    it("Should return the password", () => {
        const result: UserData = new UserData("user@example.com", "Password123", "ADMIN");
        expect(result.password).to.deep.eq("Password123");
    });

    it("Should return the role", () => {
        const result: UserData = new UserData("user@example.com", "Password123", "ADMIN");
        expect(result.role).to.deep.eq("ADMIN");
    });

    it("Should throw an error if you call the getter of the role when role is undefined", () => {
        const result: UserData = new UserData("user@example.com", "Password123");
        expect(() => (result.role)).to.throw(Error, "This is wrong");
    });

    it("Should return true when given email and password are correct", () => {
        const result: UserData = new UserData("user@example.com", "Password123", "ADMIN");
        assert(result.verify());
    });

    it("Should return false when given an incorrect email and a correct password", () => {
        const result: UserData = new UserData("user@example", "Password123", "ADMIN");
        assert(!result.verify());
    });

    it("Should return false when given a correct email and an incorrect password", () => {
        const result:UserData = new UserData("user@example.com", "password123", "ADMIN");
        assert(!result.verify());
    });
});