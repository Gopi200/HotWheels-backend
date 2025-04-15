import { TripSequelizeObject } from "./orm/trip";
import { YearReportDatabaseInteraction } from "../interfaces/yearreportdatabse";
import { YearReportEmissionData, YearReportResponseData, YearReportDistance } from "../../model/yearreport";
import { col, fn, literal } from "sequelize";
import { Ok, Result } from "../../util/result";
import { EmissionTypeSequelizeObject } from "./orm/emissiontype";


export class YearReportSequelize implements YearReportDatabaseInteraction {
    public constructor() { };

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

        const totalEmissionResult: TripSequelizeObject = await TripSequelizeObject.findOne({
            include: [{
                model: EmissionTypeSequelizeObject,
                attributes: [],
                required: true
            }],
            attributes: [
                [literal("SUM(distance*emission)/1.07"), "totalEmission"]
            ]
        }) as TripSequelizeObject;

        const emissionResult: YearReportEmissionData = totalEmissionResult.get() as YearReportEmissionData;
        const distances: YearReportDistance[] = totalDistanceResult as unknown as YearReportDistance[];

        const businessVehicles: Record<string, number> = {};

        distances.forEach((distance) => { businessVehicles[distance.name] = distance.business ? +distance.totalDistance : 0; });

        const commutingVehicles: Record<string, number> = Object.fromEntries(Object.keys(businessVehicles).map((key) => { return [key, 0]; }));

        distances.forEach((distance) => { if (distance.business === 0) { commutingVehicles[distance.name] = +distance.totalDistance; } });

        const yearReportResponseData: YearReportResponseData = new YearReportResponseData(businessVehicles, commutingVehicles, emissionResult as YearReportEmissionData);

        return new Ok(yearReportResponseData);
    }
}
