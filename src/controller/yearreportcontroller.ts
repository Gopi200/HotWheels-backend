import express from "express";
import { Result } from "../util/result";
import { YearReportResponseData} from "../model/yearreport";
import { YearReportService } from "../service/yearreportservice";

export class YearReportController{

    public constructor(private yearreportService: YearReportService = new YearReportService()) {
        
    }

/**
 * @param _req express request
 * @param res expres response
 * @author Noah Benabdallah
 */
    public async getYearReport(_req: express.Request, res: express.Response): Promise<void> {
        
        try {
            const response: Result<YearReportResponseData> = await this.yearreportService.getYearReport();

            if (response.isOk()) {
                const responseData: YearReportResponseData = response.unwrap();
                res.status(200).json({ businessVehicles: responseData.businessVehicles, commutingVehicles: responseData.commutingVehicles, totalEmission: responseData.totalEmission });
            } else {
                const [errorcode, errormessage] = response.getErr();
                res.status(errorcode).json(errormessage);
            }
        }catch {
            res.status(500).json("Internal server error");
        }
        }
}