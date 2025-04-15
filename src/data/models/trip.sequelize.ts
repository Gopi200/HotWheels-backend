import { Trip } from "../../model/trip";
import { TripData } from "../../util/jsonobjects";
import { Ok, Result } from "../../util/result";
import { TripDatabase } from "../interfaces/tripdatabase";
import { TripSequelizeObject } from "./orm/trip";

export class TripSequelize implements TripDatabase {
	public constructor() {}

	/**
	 * Gets the amount of trips a user has from the sequelize database.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<number>> {
		const result: number = await TripSequelizeObject.count({
			where: {
				// eslint-disable-next-line @typescript-eslint/naming-convention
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
				// eslint-disable-next-line @typescript-eslint/naming-convention
				User_email: email
			},
			attributes: ["distance", "business", ["EmissionType_name", "emissionType"], "date"],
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
				return new Trip(trip.distance, trip.business === 1, trip.emissionType, trip.date);
			})
		);
	}
}
