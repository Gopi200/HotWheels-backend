import { UserEmission } from "../model/useremission";

export class UserEmissionModelFactory {
	private static instance: UserEmissionModelFactory | null = null;

	private constructor() {}

	/**
	 * Creates a new or returns the existing instance of the singleton.
	 * @returns The singleton instance.
	 * @author Robin Walthuis
	 */
	public static getInstance(): UserEmissionModelFactory {
		if (UserEmissionModelFactory.instance == null) {
			UserEmissionModelFactory.instance = new UserEmissionModelFactory();
		}

		return UserEmissionModelFactory.instance;
	}

	/**
	 * Creates a user emission business model from the data retrieved from the database.
	 * @param emission The total emission for this year.
	 * @param distance The total distance for this year.
	 * @returns A user emisison object
	 * @author Robin Walthuis
	 */
	public createUserEmission(emission: number, distance: number): UserEmission {
		return new UserEmission(emission, distance);
	}
}
