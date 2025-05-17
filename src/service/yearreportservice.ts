import { Result } from "../util/result";
import { YearReportResponseData } from "../model/yearreport";
import { YearReportDatabaseInteraction } from "../data/interfaces/yearreportdatabse";

export class YearReportService {
	

	public constructor(private mysqlYearReportObject: YearReportDatabaseInteraction) {
	}
	
	/**
	 * Gets all departments from the database.
	 * @returns A result containing an array of all departments
	 * @author Noah Benabdallah
	 */
	public async getYearReport(): Promise<Result<YearReportResponseData>> {
		return this.mysqlYearReportObject.getYearReport();
	}
}
