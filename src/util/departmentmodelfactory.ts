import { Department, UpdateDepartment } from "../model/departments";


export class DepartmentModelFactory{
    private static obj: DepartmentModelFactory | null = null;

    private constructor() {
    }

    /**
     * This is the initializer of the factory.
     * @returns the departmentmodelfactory instance
     * @author Noah Benabdallah
     */
    public static initializer(): DepartmentModelFactory{
        if (DepartmentModelFactory.obj == null) {
            DepartmentModelFactory.obj = new DepartmentModelFactory();
        }

        return DepartmentModelFactory.obj;
    }


    /**
     * Createsan update department object.
     * @param odlName oldname 
     * @param newName newname
     * @returns returns a new instance of UpdateDepartment
     * @author Noah Benabdallah
     */
    public updateDepartmentData(odlName: string, newName: string): UpdateDepartment{
        return new UpdateDepartment(odlName, newName);
    }

    /**
     * Creates a new department instance.
     * @param name is a string
     * @returns returns a new Department
     * @author Noah Benabdallah
     */
    public createDepartmentData(name: string): Department{
        return new Department(name);
    }


    /**
     * Creates a new department instance.
     * @param name is a string
     * @returns returns a new Department
     * @author Noah Benabdallah
     */
    public deleteDepartmentData(name: string): Department{
        return new Department(name);
    }
}