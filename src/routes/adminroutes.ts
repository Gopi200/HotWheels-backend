import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { YearReportController } from "../controller/yearreportcontroller";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";

const admin: Router = Router();
const departmentListController: DepartmentListClassController = new DepartmentListClassController();
const yearreportController: YearReportController = new YearReportController();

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

export default admin;
