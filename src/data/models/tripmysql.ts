import { Pool, ResultSetHeader, RowDataPacket } from "mysql2";
import { Err, Ok, Result } from "../../util/result";
import { TripDatabase } from "../interfaces/tripdatabase";
import { RelationalDatabase } from "../relationaldatabase";
import { Trip } from "../../model/trip";
import { MysqlError, TripData } from "../../util/jsonobjects";

export class TripMysql implements TripDatabase {
	public constructor() { }

	/**
	 * Gets the amount of trips a user has from the MySQL database.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<number>> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		const [result] = await pool.promise().execute<RowDataPacket[]>(`SELECT COUNT(*) AS amount FROM HotWheels.Trip WHERE User_email = ?`, [email]);
		const resultValue: { amount: number } = result[0] as { amount: number };

		return new Ok(resultValue.amount);
	}

	/**
	 * Gets a set of at most 50 trips of a user from the MySQL database.
	 * @param email The email of the user whose trips are being requested.
	 * @param setNumber The index of the set of 50 trips being requested.
	 * @returns An array of at most 50 trips.
	 * @author Robin Walthuis
	 */
	public async getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		const [result] = await pool
			.promise()
			.execute<
				RowDataPacket[]
			>(`SELECT distance, business, EmissionType_name AS emissionType, UNIX_TIMESTAMP(date) AS date, User_email AS email FROM HotWheels.Trip WHERE User_email = ? ORDER BY date DESC, business DESC LIMIT 50 OFFSET ?`, [email, (setNumber * 50).toString()]);
		const resultValue: TripData[] = result as TripData[];

		return new Ok(
			resultValue.map((trip) => {
				return new Trip(trip.distance, trip.business === 1, trip.emissionType, trip.date, trip.email);
			})
		);
	}

	/**
	 * Inserts an array of trips into the database.
	 * @param trips The array of trips to be inserted.
	 * @returns A result of whether the insertion worked.
	 * @author Robin Walthuis
	 */
	public async createTrips(trips: Trip[]): Promise<Result> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		try {
			await pool
				.promise()
				.query<ResultSetHeader>(
					"INSERT INTO Trip (distance, business, EmissionType_name, User_email, date) VALUES ?;",
					[trips.map((trip) => { return trip.asMysqlInsertable(); })]
				);
			return new Ok();
		} catch (error) {
			const mysqlErr: MysqlError = error as MysqlError;

			if (mysqlErr.errno === 1062) {
				return new Err(409, "Trip already exists");
			}

			return new Err(500, "Internal server error");
		}
	}
}
