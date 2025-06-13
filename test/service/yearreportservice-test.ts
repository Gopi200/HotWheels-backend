import { expect } from "chai";
import { YearReportService } from "../../src/service/yearreportservice";
import { YearReportDatabase } from "../../src/data/interfaces/yearreportdatabse";
import sinon, { SinonStubbedInstance } from "sinon";


/**
 * @author Noah Benabdallah
 */
describe("YearReportService", () => {
	let mockDatabase: SinonStubbedInstance<YearReportDatabase>;
	let service: YearReportService;

	beforeEach(() => {
		mockDatabase = { getYearReport: sinon.stub() } as SinonStubbedInstance<YearReportDatabase>;
		service = new YearReportService(mockDatabase);
	});

	afterEach(() => {
		sinon.restore();
	});

	it("should create an instance of YearReportService", () => {
		expect(service).to.be.instanceOf(YearReportService);
	});

	it("should initialize with a provided mysqlYearReportObject", () => {
		const mockDatabaseInteraction: YearReportDatabase = {} as YearReportDatabase;
		const service: YearReportService = new YearReportService(mockDatabaseInteraction);

		expect(service).to.have.property("database", mockDatabaseInteraction);
	});
});
