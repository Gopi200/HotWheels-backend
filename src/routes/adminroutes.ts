import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { DepartmentListService } from "../service/departmentlistservice";
import { databaseInterface } from "../data/interfaces/database";
import { mysqlData } from "../data/models/department";
import { loginMiddleware } from "../middleware/auth";
import { cookieParser } from "../middleware/cookies";


const admin = Router();
let departmentListController: DepartmentListClassController;

admin.use(cookieParser)
admin.use(loginMiddleware(["ADMIN"]));//if session Id does nog Have ADMIN, not authorized.

function initDepartmentEndpoints(): void {
  let departmentDAO: databaseInterface.DepartmentDatabaseInteraction;
  departmentDAO = new mysqlData.mysqlDepartmentObject();

  const departmentService: DepartmentListService = new DepartmentListService(departmentDAO);

  initDepartmentController(departmentService);
}


export async function initDepartmentController(departmentService: DepartmentListService) {
  departmentListController = new DepartmentListClassController(departmentService);
  await departmentService.getDepartments();
}

initDepartmentEndpoints();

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
