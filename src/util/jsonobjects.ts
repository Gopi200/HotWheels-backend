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
	email: string;
	firstName: string;
	lastName: string;
	role: string;
	department: string;
	hash: string;
	emission?: number;
}

/**
 * Is the interface for the total users count from the database.
 * @author Finn Tigchelaar
 */
export interface UserCount {
	count: number;
}

export interface RequestBodyAccountCreation {
	email: string;
	firstname: string;
	lastname: string;
	department: string;
}

/**
 * An interface for the emission data of a user as received from the database.
 * @author Robin Walthuis
 */
export interface EmissionData {
	emission: number;
	distance: number;
}

export interface TripData {
	distance: number;
	business: number;
	emissionType: string;
	date: number;
	email: string;
}

export interface TripResponseData extends TripIdentifierInterface {
	distance: number;
	emissionType: string;
}

export interface TripIdentifierInterface {
	business: boolean;
	date: number;
}

export interface UpdateTripData {
	old: TripIdentifierInterface;
	new: TripResponseData;
}

export interface SequelizeInsertableTrip {
	distance: number;
	business: number;
	//eslint-disable-next-line @typescript-eslint/naming-convention
	EmissionType_name: string;
	//eslint-disable-next-line @typescript-eslint/naming-convention
	User_email: string;
	date: Date;
}

export type MysqlInsertableTrip = [number, number, string, string, string];

export interface RequestBodyPasswordChange {
	oldPassword: string;
	newPassword: string;
}

/**
 * This is a standard mysql error
 * @author Finn Tigchelaar
 */
export interface MysqlError extends Error {
	error: string;
	code: string;
	errno: number;
	sql: string;
	sqlstate: string;
	sqlmessage: string;
}

export interface RequestBodyAccountDelete {
	firstname: string;
	lastname: string;
	email: string;
	department: string;
	role: string;
	emission: number;
}

/**
 * @author Noah Benabdallah
 */
export interface DepartmentInterface {
	name: string;
}

/**
 * @author Noah Benabdallah
 */
export interface UpdateDepartmentInterface {
	oldName: string;
	newName: string;
}
