import { EmissionDatabase } from "../interfaces/emissiondatabase";
import { UserEmission } from "../../model/useremission";
import { Ok, Result } from "../../util/result";
import { TripSequelizeObject } from "./orm/trip";
import { EmissionTypeSequelizeObject } from "./orm/emissiontype";
import { col, fn, literal, Op, where } from "sequelize";
import { EmissionData } from "../../util/jsonobjects";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { UserEmissionModelFactory } from "../../util/useremissionmodelfactory";

@dataModelDecorator("emission", "ORM")
export class EmissionSequelize implements EmissionDatabase {
	public constructor() {}

	/**
	 * Gets all emission of a user in the specified year from the Mysql database.
	 * @param email The email of the user whose emission is being requested.
	 * @param year The year in which the emission was emitted.
	 * @returns A UserEmission object containing the emission and distance driven of the user.
	 * @author Robin Walthuis
	 */
	public async getEmissionByUserYear(email: string, year: number): Promise<Result<UserEmission>> {
		const result: TripSequelizeObject | null = await TripSequelizeObject.findOne({
			include: [
				{
					model: EmissionTypeSequelizeObject,
					attributes: []
				}
			],
			where: {
				[Op.and]: [
					{
						User_email: email
					},
					where(fn("YEAR", col("date")), year)
				]
			},
			attributes: [
				[fn("SUM", col("distance")), "distance"],
				[literal("ROUND(SUM(distance * emission)/1000, 1)"), "emission"]
			],
			group: "User_email"
		});

		if (result) {
			const resultData: EmissionData = result.get();
			return new Ok(200, UserEmissionModelFactory.getInstance().createUserEmission(resultData.emission, resultData.distance));
		} else {
			return new Ok(200, UserEmissionModelFactory.getInstance().createUserEmission(0, 0));
		}
	}

	/**
	 * Gets all emission types.
	 * @returns All emission types.
	 * @author Robin Walthuis
	 */
	public async getEmissionTypes(): Promise<Result<string[]>> {
		const results: EmissionTypeSequelizeObject[] = await EmissionTypeSequelizeObject.findAll({
			attributes: ["name"]
		});

		return new Ok(
			200,
			results.map((emissionType) => {
				return emissionType.get().name;
			})
		);
	}
}
