import { databaseInterface } from "../data/interfaces/database";
import { Department } from "../model/departments";
export class DepartmentListService{
    private departmentArray: Department[] | null = [];
    public constructor(private mysqlDepartmentObject:databaseInterface.DepartmentDatabaseInteraction  ) {
        
    }

    public async getDepartments(): Promise<Department[] | null> {
        this.departmentArray = await this.mysqlDepartmentObject.getDepartments();
        return this.departmentArray
    }
}