import { TripDatabase } from "../data/interfaces/tripdatabase";
import { TripSequelize } from "../data/models/trip.sequelize";
import { TripMysql } from "../data/models/tripmysql";
import { Trip } from "../model/trip";
import { Err, Result } from "../util/result";
import { Session, SessionManager } from "../util/sessionmanager";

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
	 * @param sessionId The sessionId of the user whose trips are being requested.
	 * @returns The amount of trips the user has.
	 * @author Robin Walthuis
	 */
	public async getTripAmount(sessionId: string): Promise<Result<number>> {
		const session: Session = SessionManager.initializer().getInfoBySession(sessionId);

		return this.tripDatabase.getTripAmount(session.email);
	}

	/**
	 * Gets a set of at most 50 trips of a user.
	 * @param sessionId The sessionId of the user whose trips are being requested.
	 * @param setNumber The index of the set of 50 trips being requested.
	 * @returns An array of at most 50 trips.
	 * @author Robin Walthuis
	 */
	public async getTrips(sessionId: string, setNumber: number): Promise<Result<Trip[]>> {
		const session: Session = SessionManager.initializer().getInfoBySession(sessionId);

		if (Number.isNaN(setNumber) || !Number.isFinite(setNumber) || !Number.isInteger(setNumber)) {
			return new Err(400);
		} else {
			return this.tripDatabase.getTrips(session.email, setNumber);
		}
	}
}
