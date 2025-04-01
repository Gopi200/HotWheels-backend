import { expect } from "chai";
import { it, describe, beforeEach } from "mocha";
import * as sinon from "sinon";
import { UserService } from "../../src/service/userservice";
import { Ok, Err } from "../../src/util/result";
import request from "supertest";
import { app } from "../../src/index";
import { Result } from "../../src/util/result";
import { ResponseBodyLogin } from "../util/jsonobjects";

describe('UserController', () => {
    let userService: sinon.SinonStubbedInstance<UserService>;
    let loginResponse: Result<ResponseBodyLogin>;

    // Initialize the UserController and mock the UserService before each test
    beforeEach(() => {
        userService = sinon.createStubInstance(UserService);
    });

    it('Should login successfully and set a cookie', async () => {
        const response = await request(app)
            .post("/login")
            .send({
                _email: "test@example.com",
                _password: "Password123"
            });

        loginResponse = new Ok({ sessionId: "12345", expiryTime: 111111111, role: "USER" });
        userService.handleLogin.resolves(loginResponse);

        // Check if the status code is 200
        expect(response.status).to.equal(200);

        // Check if the response data is "USER"
        expect(response.body.role).to.equal("USER");

        // Check if the session-cookie is set
        const cookies = response.headers["set-cookie"];
        expect(cookies).to.be.an("array");
        expect(cookies[0]).to.include("sessionId=12345");
    });

    it('Should return an error if login fails', async () => {
        const response = await request(app)
            .post("/login")
            .send({
                _email: "test@example.com",
                _password: "WrongPassword"
            });

        loginResponse = new Err(401, "Invalid email/password");
        userService.handleLogin.resolves(loginResponse);

        // Check if the status code is 401
        expect(response.statusCode).to.equal(401);
        // Check if the response data is "Invalid email/password"
        expect(response.body).to.equal("Invalid email/password");
    });

    it('Should return 500 if an exception occurs', async () => {
        const response = await request(app)
            .post("/login")
            .send({
                _email: "test@example.com",
                _password: "Password123"
            });

        // Mock the handleLogin method to throw an error
        userService.handleLogin.rejects(new Error("Internal server error"));

        // Check if the status code is 500
        expect(response.statusCode).to.equal(500);
        // Check if the response data is "Internal server error"
        expect(response.body).to.equal("Internal server error");
    });
});