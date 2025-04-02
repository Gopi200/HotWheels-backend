import express from "express";
import { DepartmentListService } from "../service/departmentlistservice";

export class DepartmentListClassController {
  public constructor(private departmentListService: DepartmentListService = new DepartmentListService()) { }

  public async getDepartments(req: express.Request, res: express.Response): Promise<void> {
    try {
      const response = await this.departmentListService.getDepartments();
      if (response.is_ok()) {
        res.status(200).json(response.unwrap().map((department) => { return { name: department.name } }))
      } else {
        const [errorcode, errormessage] = response.get_err();
        res.status(errorcode).json(errormessage);
      }
      
    } catch (error) {
      res.status(500).json("Internal server error");
    }
    

  }
}
