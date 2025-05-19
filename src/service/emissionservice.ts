import { EmissionDatabase } from "../data/interfaces/emissiondatabase";
import { EmissionSequelize } from "../data/models/emission.sequelize";
import { EmissionMysql } from "../data/models/emissionmysql";
import { UserEmission } from "../model/useremission";
import { Err, Result } from "../util/result";
import { validatePositiveInteger } from "../util/validator";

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
	 * @param email The email of the user whose emission is being requested.
	 * @param year The year for which the emission is being requested.
	 * @returns A result containing the emission of a user.
	 * @author Robin Walthuis
	 */
	public async getEmissionByUserYear(email: string, year: number): Promise<Result<UserEmission>> {
		if (validatePositiveInteger(year)) {
			return this.emissionDatabase.getEmissionByUserYear(email, year);
		} else {
			return new Err(400);
		}
	}

	/**
	 * Gets all emission types.
	 * @returns All emission types.
	 * @author Robin Walthuis
	 */
	public async getEmissionTypes(): Promise<Result<string[]>> {
		return this.emissionDatabase.getEmissionTypes();
	}
}
