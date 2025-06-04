import { Department, UpdateDepartment } from "../../model/departments";
import { Result } from "../../util/result";
import { DatabaseInteraction } from "./superdatabase";

export interface DepartmentDatabase extends DatabaseInteraction {
	getDepartments(): Promise<Result<Department[]>>;
	updateDepartments(updateDepartment: UpdateDepartment): Promise<Result>;
	createDepartments(name: Department): Promise<Result>;
	deleteDepartment(name: Department): Promise<Result>;
}
