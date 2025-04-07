import { expect } from "chai";
import { it, describe, beforeEach, afterEach } from "mocha";
import * as sinon from "sinon";
import { UserSequilize } from "../../src/data/models/user.sequelize";
import { UserSequelizeObject } from "../../src/data/models/orm/user";
import { Ok, Err, Result } from "../../src/util/result";
import { UserObject } from "../../src/util/jsonobjects";
import { UserData } from "../../src/model/userdata";

describe("UserSequilize", () => {
    let userSequilize: UserSequilize;
    let findOneStub: sinon.SinonStub;

    // Initialize the UserSequilize and mock dependencies before each test
    beforeEach(() => {
        userSequilize = new UserSequilize();
        findOneStub = sinon.stub(UserSequelizeObject, "findOne");
    });

    // Restore the original methods after each test
    afterEach(() => {
        sinon.restore();
    });

    it("Should return user data on successful readUser", async () => {
        // Mock the database response
        const userObject: UserObject = {
            email: "test@example.com",
            firstName: "Test",
            lastName: "User",
            UserRole_name: "USER",
            Department_name: "software",
            hash: "$2b$10$hashedpassword"
        };
        const userSequelizeInstance: { get: sinon.SinonStub; } = {
            get: sinon.stub().returns(userObject)
        };
        findOneStub.resolves(userSequelizeInstance);

        // Call the readUser method
        const result: Result<UserData> = await userSequilize.getUserByEmail("test@example.com");

        // Check if the result is an Ok object with the correct data
        expect(result).to.be.instanceOf(Ok);
        const data: UserData = result.unwrap();
        expect(data.email).to.equal("test@example.com");
        expect(data.role).to.equal("USER");
    });

    it("Should return an error if user is not found", async () => {
        // Mock the database response to return null
        findOneStub.resolves(null);

        // Call the readUser method
        const result: Result<UserData> = await userSequilize.getUserByEmail("nonexistent@example.com");

        // Check if the result is an Err object with the correct error message
        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.getErr();
        expect(errorCode).to.equal(401);
        expect(errorMessage).to.equal("Invalid email/password");
    });
});