import { TripDatabase } from "../data/interfaces/tripdatabase";
import { TripSequelize } from "../data/models/trip.sequelize";
import { TripMysql } from "../data/models/tripmysql";
import { Trip } from "../model/trip";
import { TripResponseData } from "../util/jsonobjects";
import { Err, Result } from "../util/result";
import { validatePositiveInteger } from "../util/validator";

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
		if (validatePositiveInteger(setNumber)) {
			return this.tripDatabase.getTripSetByUser(email, setNumber);
		} else {
			return new Err(400);
		}
	}

	/**
	 * Creates an array of trips and inserts them into the database.
	 * @param tripData The data of the trips to be created.
	 * @param email The email of the user.
	 * @returns A result of whether the creation of the trip worked
	 * @author Robin Walthuis
	 */
	public async createTrips(tripData: TripResponseData[], email: string): Promise<Result> {
		const trips: Trip[] = [];

		for (let i: number = 0; i < tripData.length; i++) {
			const trip: Trip = new Trip(tripData[i].distance, tripData[i].business, tripData[i].emissionType, tripData[i].date, email);

			if (trip.validate()) {
				trips.push(trip);
			} else {
				return new Err(400);
			}
		}

		return this.tripDatabase.createTrips(trips);
	}
}
