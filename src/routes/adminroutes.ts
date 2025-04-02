import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { DepartmentListService } from "../service/departmentlistservice";
import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { MysqlDepartmentObject } from "../data/models/department";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";


const admin = Router();
let departmentListController: DepartmentListClassController = new DepartmentListClassController();;


admin.use(cookieParser)
admin.use(loginMiddleware(["ADMIN"]));//if session Id does not Have ADMIN, not authorized.




/**
 * @author Noah
 */
admin.get("/department-list", (req, res) => {
  departmentListController.getDepartments(req, res);
})

// admin.put("/department-list", (req, res) => {
//   res.send("Update Departments");
// });

// admin.delete("/department-list", (req, res) => {
//   res.send("Delete Departments");
// });

export default admin;
