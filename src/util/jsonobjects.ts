/**
 * Interface for response to controller.
 * @author Finn Tigchelaar
 */
export interface ResponseBodyLogin {
    sessionId: string;
    expiryTime: number;
    role: string;
}

/**
 * Interface for request from the frontend.
 * @author Finn Tigchelaar
 */
export interface RequestBodyLogin {
    email: string;
    password: string;
}

/**
 * Is the interface for the data that comes out of the database.
 * @author Finn Tigchelaar
 */
export interface UserObject {
    email: string,
    firstName: string,
    lastName: string,
    UserRole_name: string,
    Department_name: string,
    hash: string;
}

/**
 * Is the interface for the total users count from the database.
 * @author Finn Tigchelaar
 * @export
 * @interface UserCount
 */
export interface UserCount {
    count: number;
}
