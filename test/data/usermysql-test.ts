import { expect } from "chai";
import { it, describe, beforeEach, afterEach } from "mocha";
import * as sinon from "sinon";
import { UserMysql } from "../../src/data/models/usermysql";
import { RelationalDatabase } from "../../src/data/relationaldatabase";
import { Ok, Err, Result } from "../../src/util/result";
import * as mysql from "mysql2";
import { RowDataPacket, Pool } from "mysql2";
import { UserObject } from "../../src/util/jsonobjects";
import { UserData } from "../../src/model/userdata";
import { Pool as PromisePool } from "mysql2/promise";

describe("UserMysql", () => {
    let userMysql: UserMysql;
    let pool: sinon.SinonStubbedInstance<Pool>;

    // Initialize the UserMysql and mock dependencies before each test
    beforeEach(() => {
        userMysql = new UserMysql();
        pool = sinon.stub(mysql.createPool({}));
        sinon.stub(RelationalDatabase, "getPool").returns(pool as unknown as Pool);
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
        const rowDataPacket: RowDataPacket[] = [userObject as RowDataPacket];
        pool.promise.returns({
            execute: sinon.stub().resolves([rowDataPacket])
        } as unknown as PromisePool);

        // Call the readUser method
        const result: Result<UserData> = await userMysql.getUserByEmail("test@example.com");

        // Check if the result is an Ok object with the correct data
        expect(result).to.be.instanceOf(Ok);
        const data: UserData = result.unwrap();
        expect(data.email).to.equal("test@example.com");
        expect(data.role).to.equal("USER");
    });

    it("Should return an error if user is not found", async () => {
        // Mock the database response to return an empty array
        pool.promise.returns({
            execute: sinon.stub().resolves([[]])
        } as unknown as PromisePool);

        // Call the readUser method
        const result: Result<UserData> = await userMysql.getUserByEmail("nonexistent@example.com");

        // Check if the result is an Err object with the correct error message
        expect(result).to.be.instanceOf(Err);
        const [errorCode, errorMessage] = result.getErr();
        expect(errorCode).to.equal(401);
        expect(errorMessage).to.equal("Invalid email/password");
    });
});