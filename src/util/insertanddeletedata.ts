import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { RelationalDatabase } from "../data/relationaldatabase";
import { CreationAttributes, Model, WhereOptions } from "sequelize";
import { ResultSetHeader } from "mysql2";

// Quinten staat hier ook bij omdat we samen hier aan gewerkt hebben.

/**
 * Inserts data in de database.
 * @param tableName is de tablename
 * @param columnNames is an array of columns
 * @param data is the data that you want to set in the database.
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
export async function insertMysql(tableName: string, columnNames: string[], data: unknown[]): Promise<void> {
	try {
		const pool: Pool | null = RelationalDatabase.getPool()!;

		const names: string = createColumnNames(columnNames);
		const questionMarks: string = createQuestionMarks(columnNames.length);

		const query: string = `INSERT INTO ${tableName} (${names}) VALUES (${questionMarks})`;

		await pool.promise().execute(query, data);
	} catch (err) {
		console.error(err);
	}
}

/**
 * Makes an array to a string.
 * @param arrayToConcatanate is the array of column names
 * @returns a string of column names
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
function createColumnNames(arrayToConcatanate: string[]): string {
	let stringToMake: string = "";

	for (let i: number = 0; i < arrayToConcatanate.length; i++) {
		if (i == arrayToConcatanate.length - 1) {
			stringToMake += arrayToConcatanate[i];
			break;
		}

		stringToMake += arrayToConcatanate[i] + ", ";
	}

	return stringToMake;
}

/**
 * Makes an questionmarks string.
 * @param length is the amount of things that need to be in the database.
 * @returns an string of questionmarks
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
function createQuestionMarks(length: number): string {
	let questionMarks: string = "";

	for (let i: number = 0; i < length; i++) {
		if (i == length - 1) {
			questionMarks = questionMarks + "?";
			break;
		}

		questionMarks = questionMarks + "?, ";
	}

	return questionMarks;
}

/**
 * Deletes something in the database.
 * @param tableName is the name of the table
 * @param condition is the condition that u need to delete something
 * @returns A boolean of whether anything was affected in the database.
 * @author Robin Walthuis
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
export async function deleteMysql(tableName: string, condition: string): Promise<boolean> {
	const pool: Pool | null = RelationalDatabase.getPool()!;

	const query: string = `DELETE FROM ${tableName} WHERE ${condition};`;

	const [result] = await pool.promise().execute<ResultSetHeader>(query);

	return result.affectedRows > 0;
}

/**
 * Generic function to create a new record in any Sequelize model.
 * @param model is the sequelize model
 * @param model.create is for create
 * @param data Object containing the data to insert
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
export async function insertSequelize<T extends Model>(model: { create: (data: CreationAttributes<T>) => Promise<T> }, data: CreationAttributes<T>): Promise<void> {
	try {
		await model.create(data);
	} catch (err) {
		console.error(err);
	}
}

/**
 * Generic function to delete a record from any Sequelize model.
 * @param model is the sequelize model
 * @param model.destroy is for destroy
 * @param where condition to delete something
 * @returns A boolean of whether anything was affected in the database.
 * @author Robin Walthuis
 * @author Finn Tigchelaar
 * @author Quinten Vos
 */
export async function deleteSequelize(model: { destroy: (options: { where: WhereOptions }) => Promise<number> }, where: WhereOptions): Promise<boolean> {
	const result: number = await model.destroy({ where });

	return result > 0;
}
