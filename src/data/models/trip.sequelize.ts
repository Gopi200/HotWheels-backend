import { col, DatabaseError, fn, Optional } from "sequelize";
import { Trip } from "../../model/trip";
import { Count, TripData } from "../../util/jsonobjects";
import { Err, Ok, Result } from "../../util/result";
import { TripDatabase } from "../interfaces/tripdatabase";
import { TripSequelizeObject } from "./orm/trip";
import { handleSequelizeError } from "../../util/errorhandler";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { TripModelFactory } from "../../util/tripmodelfactory";
import { TripIdentifier } from "../../model/tripidentifier";

@dataModelDecorator("trip", "ORM")
export class TripSequelize implements TripDatabase {
	public constructor() {}

	/**
	 * Gets the amount of trips a user has from the sequelize database.
	 * @param email The email of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmountByUser(email: string): Promise<Result<Count>> {
		const result: number = await TripSequelizeObject.count({
			where: {
				User_email: email
			}
		});

		return new Ok(200, { count: result });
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
			200,
			resultArray.map((result) => {
				const trip: TripData = result.get();
				return TripModelFactory.getInstance().createTrip(trip.distance, trip.business, trip.emissionType, trip.date, email);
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
			await TripSequelizeObject.bulkCreate(
				trips.map((trip) => {
					return trip.asSequelizeInsertable();
				}) as Optional<TripSequelizeObject, keyof TripSequelizeObject>[]
			);
			return new Ok(201);
		} catch (error) {
			return new Err(handleSequelizeError(error as DatabaseError));
		}
	}

	/**
	 * Edits a trip in the database.
	 * @param oldTrip The trip to be edited.
	 * @param newTrip The new trip data.
	 * @returns A result of whether the update was successful
	 * @author Robin Walthuis
	 */
	public async updateTrip(oldTrip: TripIdentifier, newTrip: Trip): Promise<Result> {
		try {
			await TripSequelizeObject.update({ distance: newTrip.distance }, { where: { User_email: oldTrip.email, business: +oldTrip.business, date: new Date(oldTrip.date * 1000) } });
			return new Ok(200);
		} catch (error) {
			return new Err(handleSequelizeError(error as DatabaseError));
		}
	}

	/**
	 * Deletes a trip in the database.
	 * @param trip The trip to be deleted.
	 * @returns A result of whether the delete was successful
	 * @author Robin Walthuis
	 */
	public async deleteTrip(trip: TripIdentifier): Promise<Result> {
		await TripSequelizeObject.destroy({ where: { User_email: trip.email, business: +trip.business, date: new Date(trip.date * 1000) } });
		return new Ok(200);
	}
}
