import { Department } from "../model/departments";
import { iDepartments } from "../model/departments";
import { StudentSingleton } from "./studentsingleton";

export class DepartmentSingleton{
    private static departmentSingleton: DepartmentSingleton | null = null;

    private constructor() {
        
    }

    public static initializer(): DepartmentSingleton{
        if (this.departmentSingleton === null) {
            this.departmentSingleton = new DepartmentSingleton();
        }
        return this.departmentSingleton
    }

    public createDepartment(idepartment: iDepartments): Department | null{
        let returnValue: Department | null = null;
        if (Object.keys(idepartment)[0] === "name") {
            returnValue = new Department({name: (idepartment as iDepartments).name})
        }
        return returnValue
    }

    public createDepartments(departmentDataArray: iDepartments[]): Department[] | null {
        let returnValue: Department[] = [];
        if (Array.isArray(departmentDataArray) && departmentDataArray.length > 0) {
            departmentDataArray.forEach((departmentData) => {
                const department = this.createDepartment(departmentData);
                if (department !== null) {
                    returnValue.push(department);
                }
            });
        }
        return returnValue
    }
}