/**
 * @author Noah
 */

import { databaseInterface } from "../interfaces/database";
import { RelationalDatabase } from "../relationaldatabase";
import { Department, iDepartment } from "../../model/departments";
import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RowDataPacket } from "mysql2";
import { Err, Ok, Result } from "../../util/result";
import { DepartmentDatabaseInteraction } from "../interfaces/departmentdatabase";




    export class MysqlDepartmentObject implements DepartmentDatabaseInteraction {
        public constructor() {
        }

        public async getDepartments(): Promise<Result<Department[]>> {
            const pool: Pool | null = RelationalDatabase.getPool();
            if (pool !== null) {
                const [results] = await pool.promise().execute<RowDataPacket[]>
                    ("SELECT * FROM `department`");

                if (results != null && results != undefined) {
                    return new Ok((results as iDepartment[]).map((department) => { return new Department(department.name) }))
                } else {
                    return new Err(204, "No content")
                }
            }
            return new Err(500, "Internal server error")
        }
    }


