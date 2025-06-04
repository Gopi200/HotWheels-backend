import { Pool } from "mysql2/typings/mysql/lib/Pool";
import { EmissionDatabase } from "../interfaces/emissiondatabase";
import { RelationalDatabase } from "../relationaldatabase";
import { RowDataPacket } from "mysql2";
import { EmissionData } from "../../util/jsonobjects";
import { UserEmission } from "../../model/useremission";
import { Ok, Result } from "../../util/result";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { UserEmissionModelFactory } from "../../util/useremissionmodelfactory";

@dataModelDecorator("emission", "SQL")
export class EmissionMysql implements EmissionDatabase {
	public constructor() {}

	/**
	 * Gets all emission of a user in the specified year from the Mysql database.
	 * @param email The email of the user whose emission is being requested.
	 * @param year The year in which the emission was emitted.
	 * @returns A UserEmission object containing the emission and distance driven of the user.
	 * @author Robin Walthuis
	 */
	public async getEmissionByUserYear(email: string, year: number): Promise<Result<UserEmission>> {
		const pool: Pool = RelationalDatabase.getPool()!;

		const [results] = await pool.promise().execute<RowDataPacket[]>(
			`SELECT SUM(distance) AS distance, ROUND(SUM(distance * emission)/1000, 1) AS emission 
            FROM HotWheels.Trip, HotWheels.EmissionType 
            WHERE HotWheels.EmissionType.name = EmissionType_name 
            AND User_email = ?
            AND YEAR(date)=?;`,
			[email, year]
		);

		const result: EmissionData = results[0] as EmissionData;
		const emission: UserEmission = UserEmissionModelFactory.getInstance().createUserEmission(result.emission ?? 0, result.distance ?? 0);
		return new Ok(200, emission);
	}

	/**
	 * Gets all emission types.
	 * @returns All emission types.
	 * @author Robin Walthuis
	 */
	public async getEmissionTypes(): Promise<Result<string[]>> {
		const pool: Pool = RelationalDatabase.getPool()!;

		const [results] = await pool.promise().execute<RowDataPacket[]>(`SELECT name FROM EmissionType`);

		const result: { name: string }[] = results as { name: string }[];

		return new Ok(
			200,
			result.map((emissionType) => {
				return emissionType.name;
			})
		);
	}
}
