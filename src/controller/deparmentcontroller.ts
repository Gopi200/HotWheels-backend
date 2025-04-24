import express from "express";
import { DepartmentListService } from "../service/departmentlistservice";
import { Result } from "../util/result";
import { Department } from "../model/departments";

export class DepartmentListClassController {
	public constructor(private departmentListService: DepartmentListService = new DepartmentListService()) {}

	/**
	 * Handles a request to get all departments.
	 * @param _req The express request object
	 * @param res The express response object
	 * @author Noah Benabdallah
	 */
	public async getDepartments(_req: express.Request, res: express.Response): Promise<void> {
		try {
			const response: Result<Department[]> = await this.departmentListService.getDepartments();

			if (response.isOk()) {
				res.status(200).json(
					response.unwrap().map((department) => {
						return { name: department.name };
					})
				);
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
		} catch {
			res.status(500).json("Internal server error");
		}
	}
}

