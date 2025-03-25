import { databaseInterface } from "../interfaces/database";
import { RelationalDatabase } from "../relationaldatabase";
import { Department, iDepartments } from "../../model/departments";
import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RowDataPacket } from "mysql2";
import { DepartmentSingleton } from "../../util/departmentsingleton";


export namespace mysqlData{

    export class mysqlDepartmentObject implements databaseInterface.DepartmentDatabaseInteraction {
        constructor() {
        }

        public async getDepartments(): Promise<Department[] | null> {
            let returnValueArray: Department[] | null = null;

            try {
                const pool: Pool | null = RelationalDatabase.getPool();
                if (pool !== null) {
                    const [results, _field] = await pool.promise().execute<RowDataPacket[]>
                        ("SELECT * FROM `department`");
                    returnValueArray = DepartmentSingleton.initializer().createDepartments(results as iDepartments[])
                  
                }
            } catch (error) {

            }
            return returnValueArray;
        }
    }
}