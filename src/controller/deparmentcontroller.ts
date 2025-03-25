import express from "express";
import { DepartmentListService } from "../service/departmentlistservice";

export class DepartmentListClassController {
  public constructor(private departmentListService: DepartmentListService) {}

  public async getDepartments(
    req: express.Request,
    res: express.Response
  ): Promise<void> {
    try {
      res.status(202).json(await this.departmentListService.getDepartments());
    } catch (error) {
      res.status(404).json(error);
    }
  }
}
