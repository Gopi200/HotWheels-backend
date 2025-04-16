import { expect } from "chai";
import { YearReportService } from "../../src/service/yearreportservice";
import { YearReportDatabaseInteraction } from "../data/interfaces/yearreportdatabse";
import { MysqlYearReportObject } from "../../src/data/models/yearreportmysql";
import { YearReportSequelize } from "../../src/data/models/yearreport.sequelize";
import sinon, { SinonStubbedInstance } from "sinon";


describe("YearReportService", () => {
    let mockDatabase: SinonStubbedInstance<YearReportDatabaseInteraction>;
    let service: YearReportService;

    beforeEach(() => {
        mockDatabase = { getYearReport: sinon.stub() } as SinonStubbedInstance<YearReportDatabaseInteraction>;
        service = new YearReportService(mockDatabase);
    });

    afterEach(() => {
        sinon.restore();
    });

    it("should create an instance of YearReportService", () => {
        expect(service).to.be.instanceOf(YearReportService);
    });

    it("should initialize with a provided mysqlYearReportObject", () => {
        const mockDatabaseInteraction: YearReportDatabaseInteraction = {} as YearReportDatabaseInteraction;
        const service: YearReportService = new YearReportService(mockDatabaseInteraction);

        expect(service).to.have.property("mysqlYearReportObject", mockDatabaseInteraction);
    });

    it("should initialize with MysqlYearReportObject when DATABASE_TYPE is 'mysql'", () => {
        process.env.DATABASE_TYPE = "mysql";
        const service: YearReportService = new YearReportService();

        expect(service["mysqlYearReportObject"]).to.be.instanceOf(MysqlYearReportObject);
    });

    it("should initialize with YearReportSequelize when DATABASE_TYPE is 'sequelize'", () => {
        process.env.DATABASE_TYPE = "sequelize";
        const service: YearReportService = new YearReportService();

        expect(service["mysqlYearReportObject"]).to.be.instanceOf(YearReportSequelize);
    });
});