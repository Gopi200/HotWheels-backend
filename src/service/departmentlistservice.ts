/**
 * @author Noah
 */
import { databaseInterface } from "../data/interfaces/database";
import { Department } from "../model/departments";
import { Result } from "../util/result";

export class DepartmentListService{
    public constructor(private mysqlDepartmentObject:databaseInterface.DepartmentDatabaseInteraction  ) {
        
    }

    public async getDepartments(): Promise<Result<Department[]>> {
        return await this.mysqlDepartmentObject.getDepartments();
    }
}