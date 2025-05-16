import { DatabaseError } from "sequelize";
import { MysqlError } from "./jsonobjects";

/**
 * Handles sequelize database errors as MySQL errors.
 * @param err The sequelize error object.
 * @returns The HTTP status corresponding to the sequelize error
 * @author Robin Walthuis
 */
export function handleSequelizeError(err: DatabaseError): number {
	return handleSqlError(err.original as MysqlError);
}

/**
 * Handles MySQL errors as HTTP status codes.
 * @param err The MySQL error object.
 * @returns The HTTP status corresponding to the MySQL error
 * @author Robin Walthuis
 */
export function handleSqlError(err: MysqlError): number {
	console.log(err.message);

	if (err.errno === 1062) {
		return 409;
	} else {
		return 500;
	}
}
