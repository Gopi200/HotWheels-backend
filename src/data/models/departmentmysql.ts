import { RelationalDatabase } from "../relationaldatabase";
import { Department, UpdateDepartment } from "../../model/departments";
import { DepartmentInterface } from "../../util/jsonobjects";
import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RowDataPacket } from "mysql2";
import { Err, Ok, Result } from "../../util/result";
import { DepartmentDatabase } from "../interfaces/departmentdatabase";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { MysqlError } from "../../util/jsonobjects";
import { DepartmentModelFactory } from "../../util/departmentmodelfactory";
import { handleSqlError } from "../../util/errorhandler";

@dataModelDecorator("department", "SQL")
export class MysqlDepartmentObject implements DepartmentDatabase {
	private factory: DepartmentModelFactory = DepartmentModelFactory.initializer();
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
					200,
					(results as DepartmentInterface[]).map((department) => {
						return DepartmentModelFactory.initializer().createDepartmentData(department.name);
					})
				);
			} else {
				return new Err(204, "No content");
			}
		}

		return new Err(500, "Internal server error");
	}

	/**
	 * Updates the department and returns an Ok on succes.
	 * @param updateDepartment is of type UpdateDepartment
	 * @returns new Ok with new instance of UpdateDepartment.
	 * @author Noah Benabdallah
	 */
	public async updateDepartments(updateDepartment: UpdateDepartment): Promise<Result> {
		const pool: Pool = RelationalDatabase.getPool()!;

		const [result] = await pool.promise().execute<RowDataPacket[]>(`update department SET name = ? WHERE name = ?`, [updateDepartment.newName, updateDepartment.oldName]);

		if (result !== null && result !== undefined) {
			return new Ok(200);
		} else {
			return new Err(204, "No content");
		}
	}

	/**
	 * @param createName is the name of the department
	 * @returns retuns a new Ok on succes and new Err on failure
	 * @author Noah Benabdallah
	 */
	public async createDepartments(createName: Department): Promise<Result> {
		try {
			const pool: Pool = RelationalDatabase.getPool() as Pool;
			console.log("JSONified name:", createName.jsonify({ include: ["name"] }));
			await pool.promise().execute<RowDataPacket[]>(`INSERT INTO department(name) VALUE(?)`, [createName.jsonify({ include: ["name"] }).name]);
			
			return new Ok(200);
		} catch (error) {
			return new Err(handleSqlError(error as MysqlError));
		}
	}

	/**
	 * @param name is the name of the department
	 * @returns retuns a new Ok on succes and new Err on failure
	 * @author Noah Benabdallah
	 */
	public async deleteDepartment(name: Department): Promise<Result> {
		try {
			const pool: Pool = RelationalDatabase.getPool() as Pool;


			await pool.promise().execute<RowDataPacket[]>(`DELETE FROM department WHERE name = ?`, [name.name]);
			return new Ok(200);
		} catch (error) {
			const mysqlErr: MysqlError = error as MysqlError;

			if (mysqlErr.errno === 1451) {
				return new Err(409, "Department has users in it");
			}

			return new Err(500, "Internal server error");
		}
	}
}
