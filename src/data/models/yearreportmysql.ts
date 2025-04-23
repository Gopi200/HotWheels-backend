
import { RelationalDatabase } from "../relationaldatabase";
import { YearReportDatabaseInteraction } from "../interfaces/yearreportdatabse";
import { YearReportResponseData, YearReportEmissionData, YearReportDistance } from "../../model/yearreport";
import { Pool, RowDataPacket } from "mysql2";
import { Ok, Result } from "../../util/result";

export class MysqlYearReportObject implements YearReportDatabaseInteraction {
    public constructor() {
    }

    /**
     * This function gets the total distances per vehicle and total emission and sorts it according to the YearReportResponseData rules.
     * @returns report as YearreportResponseData
     * @author Noah Benabdallah
     */
    public async getYearReport(): Promise<Result<YearReportResponseData>> {
        const pool: Pool = RelationalDatabase.getPool() as Pool;

        const [results] = await pool.promise().query<RowDataPacket[][]>(`SELECT name, SUM(distance) as totalDistance, business FROM EmissionType LEFT JOIN Trip ON EmissionType_name = name GROUP BY name, business ORDER BY business;
        SELECT SUM(distance*emission)/1.07 AS totalEmission 
        FROM EmissionType 
        JOIN Trip ON EmissionType_name = name;
    `);

        const distances: YearReportDistance[] = results[0] as YearReportDistance[];

        const businessVehicles: Record<string, number> = {};

        distances.forEach((distance) => { businessVehicles[distance.name] = distance.business ? +distance.totalDistance : 0; });

        const commutingVehicles: Record<string, number> = Object.fromEntries(Object.keys(businessVehicles).map((key) => { return [key, 0]; }));

        distances.forEach((distance) => { if (distance.business === 0) { commutingVehicles[distance.name] = +distance.totalDistance; } });

        const yearReportResponseData: YearReportResponseData = new YearReportResponseData(businessVehicles, commutingVehicles, results[1][0] as YearReportEmissionData);

        return new Ok(yearReportResponseData);


    };
}
