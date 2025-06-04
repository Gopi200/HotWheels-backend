import { Result } from "../util/result";
import { YearReportResponseData } from "../model/yearreport";
import { YearReportDatabase } from "../data/interfaces/yearreportdatabse";
import { Service } from "./superservice";
import { serviceDecorator } from "../util/dependencyinjection";
import "../data/models/yearreport.sequelize";
import "../data/models/yearreportmysql";

@serviceDecorator(["yearreport"])
export class YearReportService extends Service<YearReportDatabase> {
	public constructor(database: YearReportDatabase) {
		super(database);
	}

	/**
	 * Gets all departments from the database.
	 * @returns A result containing an array of all departments
	 * @author Noah Benabdallah
	 */
	public async getYearReport(): Promise<Result<YearReportResponseData>> {
		return this.database.getYearReport();
	}
}
