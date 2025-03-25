import { it } from "mocha";
import { expect } from "chai";
import { SingletonUser } from "../../src/util/singletonuser";
import { UserData } from "../../src/model/userdata";
import { UserObject } from "../../src/util/jsonobjects";

describe("SingletonUser", () => {

    it("Should return the same instance (singleton)", () => {
        const instance1 = SingletonUser.initializer();
        const instance2 = SingletonUser.initializer();

        expect(instance1).to.equal(instance2);
    });

    it("Should correctly create a UserData object from UserObject", () => {
        const singleton = SingletonUser.initializer();

        const userRow: UserObject = {
            email: "test@example.com",
            firstname: "test",
            lastname: "testing",
            UserRole_name: "ADMIN",
            Department_name: "software",
            hash: "hashedpassword",
        };

        const userData: UserData = singleton.createUser(userRow);

        expect(userData).to.be.instanceOf(UserData);
        expect(userData.email).to.equal("test@example.com");
        expect(userData.password).to.equal("hashedpassword");
        expect(userData.role).to.equal("ADMIN");
    });

    it("Should correctly create multiple UserData objects", () => {
        const singleton = SingletonUser.initializer();

        const userRow1: UserObject = {
            email: "user1@example.com",
            firstname: "user1",
            lastname: "test1",
            UserRole_name: "USER",
            Department_name: "software",
            hash: "hashedpassword1",
        };

        const userRow2: UserObject = {
            email: "user2@example.com",
            firstname: "user2",
            lastname: "test2",
            UserRole_name: "USER",
            Department_name: "hardware",
            hash: "hashedpassword2",
        };

        const userData1: UserData = singleton.createUser(userRow1);
        const userData2: UserData = singleton.createUser(userRow2);

        expect(userData1).to.be.instanceOf(UserData);
        expect(userData1.email).to.equal("user1@example.com");
        expect(userData1.password).to.equal("hashedpassword1");
        expect(userData1.role).to.equal("USER");

        expect(userData2).to.be.instanceOf(UserData);
        expect(userData2.email).to.equal("user2@example.com");
        expect(userData2.password).to.equal("hashedpassword2");
        expect(userData2.role).to.equal("USER");
    });
});
