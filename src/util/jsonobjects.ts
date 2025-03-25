export interface StudentData {
    idstudent: number;
    name: string;
}

export interface iStudent {
    name: string,
    studentNumber: number;
};

/**
 * Is the interface for the data that comes out of the database.
 * @author Finn Tigchelaar
 * @export
 * @interface UserObject
 */
export interface UserObject {
    email: string,
    firstname: string,
    lastname: string,
    UserRole_name: string,
    Department_name: string,
    hash: string;
}