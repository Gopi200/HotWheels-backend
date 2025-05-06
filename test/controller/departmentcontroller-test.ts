import { describe } from "mocha";
import request, { Response } from "supertest";
import { SessionManager } from "../../src/util/sessionmanager";
import { expect } from "chai";
import express from "express";
import { DepartmentListClassController } from "../../src/controller/deparmentcontroller";
import { DepartmentListService } from "../../src/service/departmentlistservice";
import sinon from "ts-sinon";
import { UserService } from "../service/userservice";
import { UserController } from "./usercontroller";


