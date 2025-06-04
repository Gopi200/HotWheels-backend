import { TripDatabase } from "../data/interfaces/tripdatabase";
import { Trip } from "../model/trip";
import { serviceDecorator } from "../util/dependencyinjection";
import { TripIdentifierInterface, TripResponseData, UpdateTripData } from "../util/jsonobjects";
import { Err, Ok, Result } from "../util/result";
import { validatePositiveInteger } from "../util/validator";
import { Service } from "./superservice";
import "../data/models/trip.sequelize";
import "../data/models/tripmysql";
import { TripModelFactory } from "../util/tripmodelfactory";
import { TripIdentifier } from "../model/tripidentifier";

@serviceDecorator(["trip"])
export class TripService extends Service<TripDatabase> {
	public constructor(database: TripDatabase) {
		super(database);
	}

	/**
	 * Gets the amount of trips a user has.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<{ amount: number }>> {
		const result: Result<number> = await this.database.getTripAmountByUser(email);

		if (result.isOk()) {
			const [status, value] = result.unwrap();
			return new Ok(status, { amount: value });
		} else {
			return new Err(...result.getErr());
		}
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
			return this.database.getTripSetByUser(email, setNumber);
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

		if (!Array.isArray(tripData)) {
			return new Err(400, "Request body must be an array.");
		}

		for (let i: number = 0; i < tripData.length; i++) {
			const trip: Trip = TripModelFactory.getInstance().createTrip(tripData[i].distance, +tripData[i].business, tripData[i].emissionType, tripData[i].date, email);

			if (trip.validate()) {
				trips.push(trip);
			} else {
				return new Err(400);
			}
		}

		return this.database.createTrips(trips);
	}

	/**
	 * Validates a request and updates a trip in the database.
	 * @param updateTripData The identifying data of the trip to be deleted and the new data to replace it with.
	 * @param email The email of the user performing the operation.
	 * @returns A result of whether the update was successful
	 * @author Robin Walthuis
	 */
	public async updateTrip(updateTripData: UpdateTripData, email: string): Promise<Result> {
		const newTrip: Trip = TripModelFactory.getInstance().createTrip(updateTripData.new.distance, +updateTripData.new.business, updateTripData.new.emissionType, updateTripData.new.date, email);
		const oldTrip: TripIdentifier = TripModelFactory.getInstance().createTripIdentifier(updateTripData.old.business, updateTripData.old.date, email);

		if (newTrip.validate() && oldTrip.validate()) {
			return this.database.updateTrip(oldTrip, newTrip);
		} else {
			return new Err(400);
		}
	}

	/**
	 * Validates a request and deletes a trip in the database.
	 * @param deleteTripData The identifying data of the trip to be deleted.
	 * @param email The email of the user performing the operation.
	 * @returns A result of whether the delete was successful
	 * @author Robin Walthuis
	 */
	public async deleteTrip(deleteTripData: TripIdentifierInterface, email: string): Promise<Result> {
		const trip: TripIdentifier = TripModelFactory.getInstance().createTripIdentifier(deleteTripData.business, deleteTripData.date, email);

		if (trip.validate()) {
			return this.database.deleteTrip(trip);
		} else {
			return new Err(400);
		}
	}
}
