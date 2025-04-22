import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { YearReportController } from "../controller/yearreportcontroller";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";
import { UserController } from "../controller/usercontroller";

const admin: Router = Router();
const departmentListController: DepartmentListClassController = new DepartmentListClassController();
const yearreportController: YearReportController = new YearReportController();
const userController: UserController = new UserController();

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

// admin.put("/department-list", (req, res) => {
//   res.send("Update Departments");
// });

// admin.delete("/department-list", (req, res) => {
//   res.send("Delete Departments");
// });

admin.get("/accountlist/amount", (req, res) => {
	userController.getAccountListAmount(req, res);
});

admin.get("/accountlist/:setNumber", (req, res) => {
	userController.getAccountListData(req, res);
});

export default admin;
