import { expect } from "chai";
import { it, describe, beforeEach, afterEach } from "mocha";
import * as sinon from "sinon";
import { UserSequilize } from "../../src/data/models/user.sequelize";
import { UserSequelizeObject } from "../../src/data/models/orm/user";
import { PasswordSequelizeObject } from "../../src/data/models/orm/password";
import { Ok, Err, Result } from "../../src/util/result";
import { UserObject } from "../../src/util/jsonobjects";
import { UserData } from "../../src/model/userdata";
import { AccountCreationData } from "../model/accountcreationdata";
import { MysqlError } from "./interfaces/mysqlerror";

describe("UserSequilize", () => {
    let userSequelize: UserSequilize;
    let findOneStub: sinon.SinonStub;

    // Initialize the UserSequilize and mock dependencies before each test
    beforeEach(() => {
        userSequelize = new UserSequilize();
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
            role: "USER",
            department: "software",
            hash: "$2b$10$hashedpassword"
        };
        const userSequelizeInstance: { get: sinon.SinonStub; } = {
            get: sinon.stub().returns(userObject)
        };
        findOneStub.resolves(userSequelizeInstance);

        // Call the readUser method
        const result: Result<UserData> = await userSequelize.getUserByEmail("test@example.com");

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
        const result: Result<UserData> = await userSequelize.getUserByEmail("nonexistent@example.com");

        // Check if the result is an Err object with the correct error message
        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.getErr();
        expect(errorCode).to.equal(401);
        expect(errorMessage).to.equal("Invalid email/password");
    });

    it("Should return an empty Ok on successfully creating a user", async () => {
        const newUserObject: AccountCreationData = {
            email: "test@example.nl",
            firstname: "test",
            lastname: "example",
            department: "Software",
            password: "Password123",
            hash: "ThisIsAHash123",
        } as AccountCreationData;

        const createStub: sinon.SinonStub = sinon.stub(UserSequelizeObject, "create").resolves();
        const passwordCreateStub: sinon.SinonStub = sinon.stub(PasswordSequelizeObject, "create").resolves();

        const result: Result<void> = await userSequelize.createUser(newUserObject);

        expect(result).to.be.instanceOf(Ok);

        sinon.assert.calledWith(createStub, {
            email: newUserObject.email,
            firstname: newUserObject.firstname,
            lastname: newUserObject.lastname,
            // eslint-disable-next-line @typescript-eslint/naming-convention
            Department_name: newUserObject.department,
        });

        sinon.assert.calledWith(passwordCreateStub, {
            hash: newUserObject.hash,
            // eslint-disable-next-line @typescript-eslint/naming-convention
            User_email: newUserObject.email,
        });
    });

    it("Should return an Err when there is a duplicate entry", async () => {
        const newUserObject: AccountCreationData = {
            email: "test@example.nl",
            firstname: "test",
            lastname: "example",
            department: "Software",
            password: "Password123",
            hash: "ThisIsAHash123",
        } as AccountCreationData;

        const duplicateEntryError: MysqlError = {
            error: "duplicate entry",
            code: "1062",
            errno: 1062,
            sql: "test",
            sqlstate: "terrible",
            sqlmessage: "duplicatie entry",
        };

        const createStub: sinon.SinonStub = sinon.stub(UserSequelizeObject, "create").rejects(duplicateEntryError);

        const result: Result<void> = await userSequelize.createUser(newUserObject);

        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.getErr();
        expect(errorCode).to.equal(409);
        expect(errorMessage).to.equal("User already exists");

        sinon.assert.calledWith(createStub, {
            email: newUserObject.email,
            firstname: newUserObject.firstname,
            lastname: newUserObject.lastname,
            // eslint-disable-next-line @typescript-eslint/naming-convention
            Department_name: newUserObject.department,
        });
    });
});