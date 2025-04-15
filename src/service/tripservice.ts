import { TripDatabase } from "../data/interfaces/tripdatabase";
import { TripSequelize } from "../data/models/trip.sequelize";
import { TripMysql } from "../data/models/tripmysql";
import { Trip } from "../model/trip";
import { Err, Result } from "../util/result";
import { Validator } from "../util/validator";

export class TripService {
	private tripDatabase: TripDatabase;

	public constructor(tripDatabase?: TripDatabase) {
		if (tripDatabase) {
			this.tripDatabase = tripDatabase;
		} else {
			this.tripDatabase = process.env.DATABASE_TYPE === "sequelize" ? new TripSequelize() : new TripMysql();
		}
	}

	/**
	 * Gets the amount of trips a user has.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<number>> {
		return this.tripDatabase.getTripAmountByUser(email);
	}

	/**
	 * Gets a set of at most 50 trips of a user.
	 * @param email The email of the user whose trips are being requested.
	 * @param setNumber The index of the set of 50 trips being requested.
	 * @returns An array of at most 50 trips.
	 * @author Robin Walthuis
	 */
	public async getTripSetByUser(email: string, setNumber: number): Promise<Result<Trip[]>> {
		if (Validator.validateNumber(setNumber)) {
			return this.tripDatabase.getTripSetByUser(email, setNumber);
		} else {
			return new Err(400);
		}
	}
}
