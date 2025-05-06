import { Department, UpdateDepartment } from "../../model/departments";
import { Result } from "../../util/result";

export interface DepartmentDatabaseInteraction {
	getDepartments(): Promise<Result<Department[]>>;
	updateDepartments(oldName:string, newName:string): Promise<Result<UpdateDepartment>>;
}
