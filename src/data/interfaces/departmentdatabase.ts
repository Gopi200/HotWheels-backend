import { Department } from "../../model/departments";
import { Result } from "../../util/result";

export interface DepartmentDatabaseInteraction {
    getDepartments(): Promise<Result<Department[]>>;
}