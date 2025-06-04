import { Result } from "../../util/result";
import { YearReportResponseData } from "../../model/yearreport";
import { DatabaseInteraction } from "./superdatabase";

export interface YearReportDatabase extends DatabaseInteraction {
	getYearReport(): Promise<Result<YearReportResponseData>>;
}
