import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { Department, UpdateDepartment } from "../model/departments";
import { DepartmentModelFactory } from "../util/departmentmodelfactory";
import { Err, Result } from "../util/result";

export class DepartmentListService {
	private factory: DepartmentModelFactory = DepartmentModelFactory.initializer();
	public constructor(private mysqlDepartmentObject: DepartmentDatabaseInteraction) {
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
		const updateDepartment: UpdateDepartment = this.factory.updateDepartmentData(oldName, newName);

		if (!updateDepartment.isValide()) {
			return new Err(400, "Bad request");
		}

		return this.mysqlDepartmentObject.updateDepartments(updateDepartment);
	}

	/**
	 * Sends the data after checking to the data layer. 
	 * @param name is a string 
	 * @returns the databse query
	 * @author Noah Benabdallah
	 */
	public async createDepartments(name: string): Promise<Result>{
		const createDepartment: Department = this.factory.createDepartmentData(name);

		if (!createDepartment.isValide()) {
			return new Err(400, "Bad request");
		}

		return this.mysqlDepartmentObject.createDepartments(createDepartment);
	}

	/**
	 * Sends the data after checking to the data layer. 
	 * @param name is a string 
	 * @returns the databse query
	 * @author Noah Benabdallah
	 */
	public async deleteDepartment(name: string): Promise<Result>{
		const deleteDepartment: Department = this.factory.deleteDepartmentData(name);

		if (!deleteDepartment.isValide()) {
			return new Err(400, "Bad request");
		}

		return this.mysqlDepartmentObject.deleteDepartment(deleteDepartment);
	}
}
