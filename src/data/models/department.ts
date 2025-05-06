import { RelationalDatabase } from "../relationaldatabase";
import { Department, DepartmentInterface } from "../../model/departments";
import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RowDataPacket } from "mysql2";
import { Err, Ok, Result } from "../../util/result";
import { DepartmentDatabaseInteraction } from "../interfaces/departmentdatabase";

export class MysqlDepartmentObject implements DepartmentDatabaseInteraction {
	public constructor() {}

	/**
	 * Gets all departments from the MySQL database.
	 * @returns A result containing an array of all departments
	 * @author Noah Benabdallah
	 */
	public async getDepartments(): Promise<Result<Department[]>> {
		const pool: Pool | null = RelationalDatabase.getPool();

		if (pool !== null) {
			const [results] = await pool.promise().execute<RowDataPacket[]>("SELECT * FROM `Department`");

			if (results != null && results != undefined) {
				return new Ok(
					(results as DepartmentInterface[]).map((department) => {
						return new Department(department.name);
					})
				);
			} else {
				return new Err(204, "No content");
			}
		}

		return new Err(500, "Internal server error");
	}
}
