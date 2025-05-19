import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { Department, UpdateDepartment } from "../model/departments";
import { Err, Result } from "../util/result";
import { MysqlDepartmentObject } from "../data/models/department";
import { DepartmentSequelize } from "../../src/data/models/department.sequelize";

export class DepartmentListService {
	private mysqlDepartmentObject: DepartmentDatabaseInteraction;

	public constructor(mysqlDepartmentObject?: DepartmentDatabaseInteraction) {
		if (mysqlDepartmentObject == undefined) {
			this.mysqlDepartmentObject = process.env.DATABASE_TYPE === "sequelize" ? new DepartmentSequelize() : new MysqlDepartmentObject();
		} else {
			this.mysqlDepartmentObject = mysqlDepartmentObject;
		}
	}

	/**
	 * Gets all departments from the database.
	 * @returns A result containing an array of all departments
	 * @author Noah Benabdallah
	 */
	public async getDepartments(): Promise<Result<Department[]>> {
		return this.mysqlDepartmentObject.getDepartments();
	}

	/**
	 * Sends the data after checking to the data layer.
	 * @param oldName is a string
	 * @param newName is a sring
	 * @returns the databse query
	 * @author Noah Benabdallah
	 */
	public async updateDepartments(oldName: string, newName: string): Promise<Result> {
		const updateDepartment: UpdateDepartment = new UpdateDepartment(oldName, newName);

		if (!updateDepartment.isValide()) {
			return new Err(400, "Bad request");
		}

		return this.mysqlDepartmentObject.updateDepartments(updateDepartment);
	}
}
