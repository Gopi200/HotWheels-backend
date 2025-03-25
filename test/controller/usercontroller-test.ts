import { expect } from "chai";
import { it, describe, beforeEach } from "mocha";
import * as sinon from "sinon";
import { UserController } from "../../src/controller/usercontroller";
import { UserService } from "../../src/service/userservice";
import { Result, Ok, Err } from "../../src/util/result";
import * as express from "express";

describe('UserController', () => {
    let userController: UserController;
    let userService: sinon.SinonStubbedInstance<UserService>;

    // Initialize the UserController and mock the UserService before each test
    beforeEach(() => {
        userService = sinon.createStubInstance(UserService);
        userController = new UserController(userService as any);
    });

    it('Should login successfully and set a cookie', async () => {
        // Mock the request object
        const req = {
            body: {
                _email: "test@example.com",
                _password: "Password123"
            }
        } as express.Request;

        // Mock the response object
        const res = {
            cookie: sinon.spy(), // Spy on the cookie method
            status: function (statusCode: number) {
                this.statusCode = statusCode;
                return this;
            },
            json: function (data: any) {
                this.data = data;
                return this;
            }
        } as any;

        const loginResponse = new Ok({ sessionId: "12345", role: "USER" });
        userService.handleLogin.resolves(loginResponse);

        // Call the login method
        await userController.login(req, res);

        // Check if the status code is 200
        expect(res.statusCode).to.equal(200);
        // Check if the response data is "USER"
        expect(res.data).to.equal("USER");
        // Check if the cookie method was called with the correct parameters
        expect(res.cookie.calledWith("sessionId", "12345", { maxAge: 24 * 60 * 60 * 1000 })).to.be.true;
    });

    it('Should return an error if login fails', async () => {
        // Mock the request object
        const req = {
            body: {
                _email: "test@example.com",
                _password: "WrongPassword"
            }
        } as express.Request;

        // Mock the response object
        const res = {
            status: function (statusCode: number) {
                this.statusCode = statusCode;
                return this;
            },
            json: function (data: any) {
                this.data = data;
                return this;
            }
        } as any;

        const loginResponse = new Err<{ sessionId: string; role: string; }>(401, "Invalid email/password");
        userService.handleLogin.resolves(loginResponse);

        // Call the login method
        await userController.login(req, res);

        // Check if the status code is 401
        expect(res.statusCode).to.equal(401);
        // Check if the response data is "Invalid email/password"
        expect(res.data).to.equal("Invalid email/password");
    });

    it('Should return 500 if an exception occurs', async () => {
        // Mock the request object
        const req = {
            body: {
                _email: "test@example.com",
                _password: "Password123"
            }
        } as express.Request;

        // Mock the response object
        const res = {
            status: function (statusCode: number) {
                this.statusCode = statusCode;
                return this;
            },
            json: function (data: any) {
                this.data = data;
                return this;
            }
        } as any;

        // Mock the handleLogin method to throw an error
        userService.handleLogin.rejects(new Error("Internal server error"));

        // Call the login method
        await userController.login(req, res);

        // Check if the status code is 500
        expect(res.statusCode).to.equal(500);
        // Check if the response data is "Internal server error"
        expect(res.data).to.equal("Internal server error");
    });
});