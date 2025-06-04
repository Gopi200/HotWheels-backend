import { Request, Response } from "express";
import { DepartmentListService } from "../service/departmentlistservice";
import { Result } from "../util/result";
import { Department, DepartmentInterface, UpdateDepartmentInterface } from "../model/departments";
import { Controller } from "./supercontroller";
import { serviceDecorator } from "../util/dependencyinjection";

@serviceDecorator()
export class DepartmentListController extends Controller<DepartmentListService> {
	public constructor(service: DepartmentListService) {
		super(service);
	}

	/**
	 * Handles a request to get all departments.
	 * @param _req with underscore because it is not used.
	 * @param res The express response object
	 * @author Noah Benabdallah
	 */
	public async getDepartments(_req: Request, res: Response): Promise<void> {
		try {
			const response: Result<Department[]> = await this.service.getDepartments();

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}

	/**
	 * @param req has the body of the request
	 * @param res is the response from the service layer
	 * @author Noah Benabdallah
	 */
	public async updateDepartment(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: UpdateDepartmentInterface = req.body;
			const response: Result = await this.service.updateDepartments(requestBody.oldName, requestBody.newName);

			if (response.isOk()) {
				res.status(200).json({ message: "Department updated" });
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
		} catch (error) {
			console.error(error);
			res.status(500).json("internal server error");
		}
	}

	/**
	 * @param req has the body of the request
	 * @param res is the response from the service layer
	 * @author Noah Benabdallah
	 */
	public async createDepartment(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: DepartmentInterface = req.body;
			const response: Result = await this.service.createDepartments(requestBody.name);

			if (response.isOk()) {
				res.status(200).json({ message: "Department created" });
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
		} catch {
			res.status(500).json("internal server error");
		}
	}


	/**
	 * This function sends de delete request body to the service layer. 
	 * @param req has the body of the request
	 * @param res is the response from the service layer
	 * @author Noah Benabdallah
	 */
	public async deleteDepartment(req: Request, res: Response): Promise<void> {
		try {
			const requestBody: DepartmentInterface = req.body;
			const response: Result = await this.service.deleteDepartment(requestBody.name);

			if (response.isOk()) {
				res.status(200).json({ message: "Department deleted" });
			} else {
				const [errorcode, errormessage] = response.getErr();
				res.status(errorcode).json(errormessage);
			}
		} catch {
			res.status(500).json("internal server error");
		}
	}
}
