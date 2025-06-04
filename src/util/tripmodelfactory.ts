import { Trip } from "../model/trip";

export class TripModelFactory {
	private static instance: TripModelFactory | null = null;

	private constructor() {}

	/**
	 * Creates a new or returns the existing instance of the singleton.
	 * @returns The singleton instance.
	 * @author Robin Walthuis
	 */
	public static getInstance(): TripModelFactory {
		if (TripModelFactory.instance == null) {
			TripModelFactory.instance = new TripModelFactory();
		}

		return TripModelFactory.instance;
	}

	/**
	 * Creates a trip business model from the data retrieved from the database.
	 * @param distance The distance covered in the trip
	 * @param business Whether it was a business trip or a regular trip
	 * @param emissionType The emission type of the vehicle the trip was made with
	 * @param date The date on which the trip occurred
	 * @param email The email of the user who made the trip
	 * @returns A trip object
	 * @author Robin Walthuis
	 */
	public createTrip(distance: number, business: number, emissionType: string, date: number, email: string): Trip {
		return new Trip(distance, business === 1, emissionType, date, email);
	}
}
