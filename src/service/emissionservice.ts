import { EmissionDatabase } from "../data/interfaces/emissiondatabase";
import { EmissionSequelize } from "../data/models/emission.sequelize";
import { EmissionMysql } from "../data/models/emissionmysql";
import { UserEmission } from "../model/useremission";
import { Err, Result } from "../util/result";
import { Session, SessionManager } from "../util/sessionmanager";

export class EmissionService {
	private emissionDatabase: EmissionDatabase;

	public constructor(emissionDatabase?: EmissionDatabase) {
		if (emissionDatabase) {
			this.emissionDatabase = emissionDatabase;
		} else {
			this.emissionDatabase = process.env.DATABASE_TYPE === "sequelize" ? new EmissionSequelize() : new EmissionMysql();
		}
	}

	/**
	 * Gets all emission of a user in a specified year.
	 * @param sessionId The sessionId used to identify the user.
	 * @param year The year for which the emission is being requested.
	 * @returns A result containing the emission of a user.
	 * @author Robin Walthuis
	 */
	public async getEmissionByUserYear(sessionId: string, year: string): Promise<Result<UserEmission>> {
		const session: Session = SessionManager.initializer().getInfoBySession(sessionId);
		const yearNumber: number = +year;

		if (Number.isNaN(yearNumber) || !Number.isFinite(yearNumber) || !Number.isInteger(yearNumber)) {
			return new Err(400);
		} else {
			return this.emissionDatabase.getEmissionByUserYear(session.email, yearNumber);
		}
	}
}
