import { Result } from "../util/result";
import { YearReportResponseData } from "../model/yearreport";
import { YearReportDatabaseInteraction } from "../data/interfaces/yearreportdatabse";
import { MysqlYearReportObject } from "../data/models/yearreportmysql";
import { YearReportSequelize } from "../data/models/yearreport.sequelize";



export class YearReportService {
	private mysqlYearReportObject: YearReportDatabaseInteraction;

	public constructor(mysqlYearReportObject?: YearReportDatabaseInteraction) {
		if (mysqlYearReportObject == undefined) {
			this.mysqlYearReportObject = process.env.DATABASE_TYPE === "sequelize" ? new YearReportSequelize() : new MysqlYearReportObject();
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
