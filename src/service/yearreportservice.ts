import { Result } from "../util/result";
import { YearReportResponseData } from "../model/yearreport";
import { YearReportDatabaseInteraction } from "../data/interfaces/yearreportdatabse";
import { MysqlYearReportObject } from "../data/models/yearreportmysql";



export class YearReportService {
	private mysqlYearReportObject: YearReportDatabaseInteraction;

	public constructor(mysqlYearReportObject?: YearReportDatabaseInteraction) {
		if (mysqlYearReportObject == undefined) {
			this.mysqlYearReportObject = new MysqlYearReportObject();
		} else {
			this.mysqlYearReportObject = mysqlYearReportObject;
		}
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
