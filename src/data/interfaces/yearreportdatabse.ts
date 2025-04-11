import { Result } from "../../util/result";
import { YearReportResponseData } from "../../model/yearreport";

export interface YearReportDatabaseInteraction{
    getYearReport():Promise<Result<YearReportResponseData>>;

}