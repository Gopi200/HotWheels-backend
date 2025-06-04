import { EmissionDatabase } from "../data/interfaces/emissiondatabase";
import { UserEmission } from "../model/useremission";
import { serviceDecorator } from "../util/dependencyinjection";
import { Err, Result } from "../util/result";
import { validatePositiveInteger } from "../util/validator";
import { Service } from "./superservice";
import "../data/models/emission.sequelize";
import "../data/models/emissionmysql";

@serviceDecorator(["emission"])
export class EmissionService extends Service<EmissionDatabase> {
	public constructor(database: EmissionDatabase) {
		super(database);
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
			return this.database.getEmissionByUserYear(email, year);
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
		return this.database.getEmissionTypes();
	}
}
