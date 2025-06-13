import { TripSequelizeObject } from "./orm/trip";
import { YearReportDatabase } from "../interfaces/yearreportdatabse";
import { YearReportEmissionData, YearReportResponseData, YearReportDistance } from "../../model/yearreport";
import { col, fn, literal } from "sequelize";
import { Ok, Result } from "../../util/result";
import { EmissionTypeSequelizeObject } from "./orm/emissiontype";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { YearreportModelFactory } from "../../util/yearreportmodelfactory";

@dataModelDecorator("yearreport", "ORM")
export class YearReportSequelize implements YearReportDatabase {
	public constructor() {}

	/**
	 * This get function gets the total distance per Vehicle.
	 * And gets the total emission.
	 * @returns the object of the class YearReportResponseData
	 * @author Noah Benabdallah
	 */
	public async getYearReport(): Promise<Result<YearReportResponseData>> {
		const totalDistanceResult: EmissionTypeSequelizeObject[] = await EmissionTypeSequelizeObject.findAll({
			include: [
				{
					model: TripSequelizeObject,
					attributes: [],
					as: "Trip"
				}
			],
			attributes: [[fn("SUM", col("Trip.distance")), "totalDistance"], [col("Trip.business"), "business"], "name"],
			group: [col("EmissionTypeSequelizeObject.name"), col("Trip.business")],
			order: [col("Trip.business")],
			raw: true
		});

		const totalEmissionResult: TripSequelizeObject = (await TripSequelizeObject.findOne({
			include: [
				{
					model: EmissionTypeSequelizeObject,
					attributes: [],
					required: true
				}
			],
			attributes: [[literal("ROUND(SUM(distance*emission)/1070, 1)"), "totalEmission"]],
			group: []
		})) as TripSequelizeObject;

		const emissionResult: YearReportEmissionData = totalEmissionResult.get() as YearReportEmissionData;
		const distances: YearReportDistance[] = totalDistanceResult as unknown as YearReportDistance[];

		const yearReportResponseData: YearReportResponseData = YearreportModelFactory.getInstance().createYearreportResponseData(distances, emissionResult);

		return new Ok(200, yearReportResponseData);
	}
}
