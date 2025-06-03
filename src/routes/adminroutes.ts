import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { YearReportController } from "../controller/yearreportcontroller";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { UserController } from "../controller/usercontroller";
import { preflightMiddleware } from "../middleware/preflight";
import { EndpointFactory } from "../util/endpointfactory";

const admin: Router = Router();
const departmentListController: DepartmentListClassController = EndpointFactory.initializer().createDepartmentEndpoint();
const yearreportController: YearReportController = EndpointFactory.initializer().createYearReportEndpoint();
const userController: UserController = EndpointFactory.initializer().createUserEndpoint();

admin.use(preflightMiddleware);
admin.use(cookieParser);
admin.use(loginMiddleware(["ADMIN"])); //if session Id does not Have ADMIN, not authorized.

/**
 * @author Noah Benabdallah
 */
admin.get("/department-list", (req, res) => {
	departmentListController.getDepartments(req, res);
});

admin.get("/yearreport", (req, res) => {
	yearreportController.getYearReport(req, res);
});

admin.put("/department-list", (req, res) => {
	departmentListController.updateDepartment(req, res);
});

admin.post("/department-list", (req, res) => {
	departmentListController.createDepartment(req, res);
});

// admin.delete("/department-list", (req, res) => {
// });

/**
 * @author Finn Tigchelaar
 */
admin.get("/accountlist/amount", (req, res) => {
	userController.getAccountListAmount(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.get("/accountlist/:setNumber", (req, res) => {
	userController.getAccountListData(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.post("/account-creation", (req, res) => {
	userController.accountCreation(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.delete("/delete-account", (req, res) => {
	userController.deleteUserAccount(req, res);
});

admin.patch("/update-user", (req, res) => {
	userController.updateUserAccount(req, res);
});

admin.get("/get-roles", (req, res) => {
	userController.getAllRoles(req, res);
});

export default admin;
