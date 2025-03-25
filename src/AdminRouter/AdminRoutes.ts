import { Router } from "express";
import { DepartmentListClassController } from "../controller/deparmentcontroller";
import { DepartmentListService } from "../service/departmentlistservice";
import { databaseInterface } from "../data/interfaces/database";
import { mysqlData } from "../data/models/department";



const admin = Router();
let departmentListController: DepartmentListClassController;

function initDepartmentEndpoints(): void{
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
admin
  .route("/DepartmentList")
  .get((req, res) => {
    departmentListController.getDepartments(req, res);
  })
  .put((req, res) => {
    res.send("Update Departments");
  })
  .delete((req, res) => {
    res.send("Delete Departments");
  });

export default admin;
