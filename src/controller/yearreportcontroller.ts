import express from "express";
import { Result } from "../util/result";
import { YearReportResponseData } from "../model/yearreport";
import { YearReportService } from "../service/yearreportservice";
import { Controller } from "./supercontroller";
import { serviceDecorator } from "../util/dependencyinjection";

@serviceDecorator()
export class YearReportController extends Controller<YearReportService> {
	public constructor(service: YearReportService) {
		super(service);
	}

	/**
	 * @param _req express request
	 * @param res expres response
	 * @author Noah Benabdallah
	 */
	public async getYearReport(_req: express.Request, res: express.Response): Promise<void> {
		try {
			const response: Result<YearReportResponseData> = await this.service.getYearReport();

			this.sendFullResponse(response, res);
		} catch {
			res.status(500).json("Internal server error");
		}
	}
}
