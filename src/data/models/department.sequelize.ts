import { DepartmentSequelizeObject } from "./orm/department";
import { DepartmentDatabaseInteraction } from "../interfaces/departmentdatabase";
import { Department, UpdateDepartment } from "../../model/departments";
import { Err, Ok, Result } from "../../util/result";

export class DepartmentSequelize implements DepartmentDatabaseInteraction {
    public constructor() { }


    /**
     * @returns an new Ok with the departments
     * @author Noah Benabdallah
     */
    public async getDepartments(): Promise<Result<Department[]>> {
        const result: DepartmentSequelizeObject[] = await DepartmentSequelizeObject.findAll();

        const departments: Department[] = result.map((departmentInstance) => {
            return new Department(departmentInstance.name);
        });

        return new Ok(departments);
    }

    /**
     * @param oldName is the current name
     * @param newName is de new name
     * @returns a new UpdateDepartment class on succes
     * @author Noah Benabdallah
     */
    public async updateDepartments(oldName: string, newName: string): Promise<Result<UpdateDepartment>> {
        try {
            const [result]= await DepartmentSequelizeObject.update(
                { name: newName },
                { where: { name: oldName } }
            );

            if (result > 0) {
                return new Ok(new UpdateDepartment(oldName, newName));
            } else {
                return new Err(204, "No content");
            }
        } catch{
            return new Err(500, "internal server error");
        }

    }
}