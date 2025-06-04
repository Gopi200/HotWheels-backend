import { Department, UpdateDepartment } from "../../model/departments";
import { Result } from "../../util/result";

export interface DepartmentDatabaseInteraction {
	getDepartments(): Promise<Result<Department[]>>;
	updateDepartments(updateDepartment: UpdateDepartment): Promise<Result>;
	createDepartments(name: Department): Promise<Result>;
	deleteDepartment(name: Department): Promise<Result>;
}
