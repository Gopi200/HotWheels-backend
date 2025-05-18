import { DepartmentSequelizeObject } from "./orm/department";
import { DepartmentDatabaseInteraction } from "../interfaces/departmentdatabase";
import { Department, UpdateDepartment } from "../../model/departments";
import { Err, Ok, Result } from "../../util/result";
import { UniqueConstraintError } from "sequelize";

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
     * @param updateDepartment is of type UpdateDepartment class
     * @returns a new UpdateDepartment class on succes
     * @author Noah Benabdallah
     */
    public async updateDepartments(updateDepartment: UpdateDepartment): Promise<Result> {
        
            const [result] = await DepartmentSequelizeObject.update(
                { name: updateDepartment.newName },
                { where: { name: updateDepartment.oldName } }
            );

            if (result !== 0) {
                return new Ok();
            } else {
                return new Err(204, "No content");
            }
    }
    
    /**
     * @param createName is the name of the department
     * @returns an new Ok on succes catch error 
     * @author Noah Benabdallah
     */
    public async createDepartments(createName: Department): Promise<Result> {
        try {
            await DepartmentSequelizeObject.create({
                name: createName.name
            });

            return new Ok();
        } catch (error: unknown) {
            
                        if (error instanceof UniqueConstraintError) {
                            return new Err(409, "Department already exists");
                        } else {
                            return new Err(500, "Internal server error");
                        }
            
                        
        }
    }

}
