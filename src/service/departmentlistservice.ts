/**
 * @author Noah
 */
import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";
import { Department } from "../model/departments";
import { Result } from "../util/result";
import { MysqlDepartmentObject } from "../data/models/department"

export class DepartmentListService {
    private mysqlDepartmentObject: DepartmentDatabaseInteraction

    public constructor(mysqlDepartmentObject?: DepartmentDatabaseInteraction) {
        if (mysqlDepartmentObject == undefined) {
            this.mysqlDepartmentObject = new MysqlDepartmentObject()
        } else {
            this.mysqlDepartmentObject = mysqlDepartmentObject
        }
        
    }

    public async getDepartments(): Promise<Result<Department[]>> {
        return this.mysqlDepartmentObject.getDepartments();
    }
}