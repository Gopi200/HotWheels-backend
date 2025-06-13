import { RelationalDatabase } from "../relationaldatabase";
import { YearReportDatabase } from "../interfaces/yearreportdatabse";
import { YearReportResponseData, YearReportEmissionData, YearReportDistance } from "../../model/yearreport";
import { Pool, RowDataPacket } from "mysql2";
import { Ok, Result } from "../../util/result";
import { dataModelDecorator } from "../../util/dependencyinjection";
import { YearreportModelFactory } from "../../util/yearreportmodelfactory";

@dataModelDecorator("yearreport", "SQL")
export class MysqlYearReportObject implements YearReportDatabase {
	public constructor() {}

	/**
	 * This function gets the total distances per vehicle and total emission and sorts it according to the YearReportResponseData rules.
	 * @returns report as YearreportResponseData
	 * @author Noah Benabdallah
	 */
	public async getYearReport(): Promise<Result<YearReportResponseData>> {
		const pool: Pool = RelationalDatabase.getPool() as Pool;

		const [results] = await pool.promise().query<
			RowDataPacket[][]
		>(`SELECT name, SUM(distance) as totalDistance, business FROM EmissionType LEFT JOIN Trip ON EmissionType_name = name GROUP BY name, business ORDER BY business;
        SELECT ROUND(SUM(distance*emission)/1070, 1) AS totalEmission 
        FROM EmissionType 
        JOIN Trip ON EmissionType_name = name;
    `);

		const distances: YearReportDistance[] = results[0] as YearReportDistance[];

		const yearReportResponseData: YearReportResponseData = YearreportModelFactory.getInstance().createYearreportResponseData(distances, results[1][0] as YearReportEmissionData);

		return new Ok(200, yearReportResponseData);
	}
}
