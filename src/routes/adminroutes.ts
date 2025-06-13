import { Router } from "express";
import { DepartmentListController } from "../controller/deparmentcontroller";
import { YearReportController } from "../controller/yearreportcontroller";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { preflightMiddleware } from "../middleware/preflight";
import { UserController } from "../controller/usercontroller";
import { DependencyInjectionContainer } from "../util/dependencyinjection";

const admin: Router = Router();

admin.use(preflightMiddleware);
admin.use(cookieParser);
admin.use(loginMiddleware(["ADMIN"])); //if session Id does not Have ADMIN, not authorized.

/**
 * @author Noah Benabdallah
 */
admin.get("/department-list", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(DepartmentListController).getDepartments(req, res);
});

admin.get("/yearreport", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(YearReportController).getYearReport(req, res);
});

admin.put("/department-list", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(DepartmentListController).updateDepartment(req, res);
});

admin.post("/department-list", (req, res) => {
	
	DependencyInjectionContainer.getInstance().getController(DepartmentListController).createDepartment(req, res);
});

admin.delete("/department-list", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(DepartmentListController).deleteDepartment(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.get("/accountlist/amount", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).getAccountListAmount(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.get("/accountlist/:setNumber", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).getAccountListData(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.post("/account-creation", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).accountCreation(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.delete("/delete-account", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).deleteUserAccount(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.patch("/update-user", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).updateUserAccount(req, res);
});

/**
 * @author Finn Tigchelaar
 */
admin.get("/get-roles", (req, res) => {
	DependencyInjectionContainer.getInstance().getController(UserController).getAllRoles(req, res);
});

export default admin;
