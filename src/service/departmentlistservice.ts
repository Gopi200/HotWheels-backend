import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { Department, UpdateDepartment, UpdateDepartmentInterface } from "../model/departments";
import { Result } from "../util/result";
import { MysqlDepartmentObject } from "../data/models/department";

export class DepartmentListService {
	private mysqlDepartmentObject: DepartmentDatabaseInteraction;

	public constructor(mysqlDepartmentObject?: DepartmentDatabaseInteraction) {
		if (mysqlDepartmentObject == undefined) {
			this.mysqlDepartmentObject = new MysqlDepartmentObject();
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
 * @param nameData is of type DepartmentInterface
 * @returns the databse queary
 * @author Noah Benabdallah
 */
	public async updateDepartments(nameData: UpdateDepartmentInterface): Promise<Result<UpdateDepartment>>{
		const { oldName, newName } = nameData;
		return this.mysqlDepartmentObject.updateDepartments(oldName, newName);
	}
}
