import { DepartmentSequelizeObject } from "./orm/department";
import { DepartmentDatabaseInteraction } from "../interfaces/departmentdatabase";
import { Department, DepartmentInterface, UpdateDepartment } from "../../model/departments";
import { Err, Ok, Result } from "../../util/result";
import { ForeignKeyConstraintError, UniqueConstraintError } from "sequelize";
import { DepartmentModelFactory } from "../../util/departmentmodelfactory";


export class DepartmentSequelize implements DepartmentDatabaseInteraction {
	private factory: DepartmentModelFactory = DepartmentModelFactory.initializer();
	public constructor() {}

	/**
	 * @returns an new Ok with the departments
	 * @author Noah Benabdallah
	 */
	public async getDepartments(): Promise<Result<Department[]>> {
		const result: DepartmentSequelizeObject[] = await DepartmentSequelizeObject.findAll();

		if (result) {
			const departments: Department[] = result.map((departmentInstance) => {
				const u: DepartmentInterface = departmentInstance.get();
				return this.factory.createDepartmentData(u.name);
			});
			return new Ok(departments);
		}

		return new Err(204);
	}

	/**
	 * @param updateDepartment is of type UpdateDepartment class
	 * @returns a new UpdateDepartment class on succes
	 * @author Noah Benabdallah
	 */
	public async updateDepartments(updateDepartment: UpdateDepartment): Promise<Result> {
		const [result] = await DepartmentSequelizeObject.update({ name: updateDepartment.newName }, { where: { name: updateDepartment.oldName } });

		if (result !== 0) {
			return new Ok();
		} else {
			return new Err(204, "No content");
		}
	}

	/**
	 * @param createName is the name of the department
	 * @returns an new Ok on succes catch error
	 * @author Noah Benabdallah
	 */
	public async createDepartments(createName: Department): Promise<Result> {
		try {
			await DepartmentSequelizeObject.create({
				name: createName.name
			});
			return new Ok();
		} catch (error: unknown) {
			if (error instanceof UniqueConstraintError) {
				return new Err(409, "Department already exists");
			} else {
				return new Err(500, "Internal server error");
			}
		}
	}


	/**
	 * This function deletes a department if empty.
	 * @param deleteName is the name of the department
	 * @returns an Ok object on succes.
	 * @author Noah Benabdallah
	 */
	public async deleteDepartment(deleteName: Department): Promise<Result> {
		try {
			await DepartmentSequelizeObject.destroy({
				where: {
					name: deleteName.name
				}
			});

			return new Ok();
		} catch (error: unknown) {
			if (error instanceof ForeignKeyConstraintError) {
				return new Err(409, "Department still has users in it");
			} else {
				return new Err(500, "Internal server error");
			}
		}
	}
}
