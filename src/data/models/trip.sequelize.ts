import { col, fn, Optional } from "sequelize";
import { Trip } from "../../model/trip";
import { MysqlError, TripData } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { TripDatabase } from "../interfaces/tripdatabase";
import { TripSequelizeObject } from "./orm/trip";

export class TripSequelize implements TripDatabase {
	public constructor() { }

	/**
	 * Gets the amount of trips a user has from the sequelize database.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<number>> {
		const result: number = await TripSequelizeObject.count({
			where: {
				User_email: email
			}
		});

		return new Ok(result);
	}

	/**
	 * Gets a set of at most 50 trips of a user from the sequelize database.
	 * @param email The email of the user whose trips are being requested.
	 * @param setNumber The index of the set of 50 trips being requested.
	 * @returns An array of at most 50 trips.
	 * @author Robin Walthuis
	 */
	public async getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>> {
		const resultArray: TripSequelizeObject[] = await TripSequelizeObject.findAll({
			where: {
				User_email: email
			},
			attributes: ["distance", "business", ["EmissionType_name", "emissionType"], [fn("UNIX_TIMESTAMP", col("date")), "date"], ["User_email", "email"]],
			limit: 50,
			offset: setNumber * 50,
			order: [
				["date", "DESC"],
				["business", "DESC"]
			]
		});

		return new Ok(
			resultArray.map((result) => {
				const trip: TripData = result.get();
				return new Trip(trip.distance, trip.business === 1, trip.emissionType, trip.date, email);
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
		try {
			await TripSequelizeObject.bulkCreate(trips.map((trip) => { return trip.asSequelizeInsertable(); }) as Optional<TripSequelizeObject, keyof TripSequelizeObject>[]);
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
