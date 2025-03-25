import { expect } from "chai";
import { it, describe, beforeEach, afterEach } from "mocha";
import * as sinon from "sinon";
import { UserMysql } from "../../src/data/models/usermysql";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import { SingletonUser } from "../../src/util/singletonuser";
import { Ok, Err, Result } from "../../src/util/result";
import * as mysql from "mysql2";
import { RowDataPacket, Pool } from "mysql2";
import { UserObject } from "../../src/util/jsonobjects";
import { UserData } from "../../src/model/userdata";

describe('UserMysql', () => {
    let userMysql: UserMysql;
    let pool: sinon.SinonStubbedInstance<Pool>;
    let getPoolStub: sinon.SinonStub;

    // Initialize the UserMysql and mock dependencies before each test
    beforeEach(() => {
        userMysql = new UserMysql();
        pool = sinon.stub(mysql.createPool({}));
        getPoolStub = sinon.stub(RelationalDatabase, 'getPool').returns(pool as any);
    });

    // Restore the original methods after each test
    afterEach(() => {
        sinon.restore();
    });

    it('Should return user data on successful readUser', async () => {
        // Mock the database response
        const userObject: UserObject = {
            email: "test@example.com",
            firstname: "Test",
            lastname: "User",
            UserRole_name: "USER",
            Department_name: "software",
            hash: "$2b$10$hashedpassword"
        };
        const rowDataPacket: RowDataPacket[] = [userObject as any];
        pool.promise.returns({
            execute: sinon.stub().resolves([rowDataPacket])
        } as any);

        // Mock the SingletonUser.createUser method
        sinon.stub(SingletonUser.initializer(), 'createUser').returns(new UserData(userObject.email, userObject.hash, userObject.UserRole_name));

        // Call the readUser method
        const result = await userMysql.readUser("test@example.com");

        // Check if the result is an Ok object with the correct data
        expect(result).to.be.instanceOf(Ok);
        const data = result.unwrap();
        expect(data.email).to.equal("test@example.com");
        expect(data.role).to.equal("USER");
    });

    it('Should return an error if user is not found', async () => {
        // Mock the database response to return an empty array
        pool.promise.returns({
            execute: sinon.stub().resolves([[]])
        } as any);

        // Call the readUser method
        const result = await userMysql.readUser("nonexistent@example.com");

        // Check if the result is an Err object with the correct error message
        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.get_err();
        expect(errorCode).to.equal(401);
        expect(errorMessage).to.equal("Invalid email/password");
    });

    it('Should return an error if the database pool is null', async () => {
        // Mock the RelationalDatabase.getPool method to return null
        getPoolStub.returns(null);

        // Call the readUser method
        const result = await userMysql.readUser("test@example.com");

        // Check if the result is an Err object with the correct error message
        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.get_err();
        expect(errorCode).to.equal(500);
        expect(errorMessage).to.equal("Internal server error");
    });
});