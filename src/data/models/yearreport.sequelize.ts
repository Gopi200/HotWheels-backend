import { TripSequelizeObject } from "./orm/trip";
import { YearReportDatabaseInteraction } from "../interfaces/yearreportdatabse";
import { VehicleColumn, Car, Vehicle, YearReportEmissionData, YearReportInterface, YearReportResponseData } from "../../model/yearreport";
import { Result } from "../../util/result";
import { col, fn, literal, Op, where } from "sequelize";
import { Ok, Result } from "../../util/result";
import sequelize from "sequelize/types/sequelize";


export class YearReportSequelize implements YearReportDatabaseInteraction{
    public constructor() { };


    public async getYearReport(): Promise<Result<YearReportResponseData>>{
        const result: TripSequelizeObject = await TripSequelizeObject.findAll({

        });
    }
}
