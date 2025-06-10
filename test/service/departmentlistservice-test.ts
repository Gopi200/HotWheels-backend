import { assert, expect } from "chai";
import sinon, { SinonStubbedInstance } from "sinon";
import { DepartmentListService } from "../../src/service/departmentlistservice";
import { Err, Ok, Result } from "../../src/util/result";
import { Department } from "../../src/model/departments";
import { DepartmentDatabase } from "../../src/data/interfaces/departmentdatabase";


/**
 * @author Noah Benabdallah
 */
describe("DepartmentListService", () => {
	let mockDatabase: SinonStubbedInstance<DepartmentDatabase>;
	let service: DepartmentListService;

	beforeEach(() => {
		mockDatabase = {
			getDepartments: sinon.stub(),
			updateDepartments: sinon.stub(),
			createDepartments: sinon.stub(),
			deleteDepartment: sinon.stub()
		} as SinonStubbedInstance<DepartmentDatabase>;
		service = new DepartmentListService(mockDatabase);
	});

	afterEach(() => {
		sinon.restore();
	});

	it("should create an instance of DepartmentListService", () => {
		expect(service).to.be.instanceOf(DepartmentListService);
	});

	it("should return a list of departments when getDepartments is called", async () => {
		const mockDepartments: Department[] = [new Department("HR"), new Department("IT")];
		mockDatabase.getDepartments.resolves(new Ok(200, mockDepartments));

		const result: Result<Department[]> = await service.getDepartments();

		expect(result).to.deep.equal(new Ok(200, mockDepartments));
		assert(mockDatabase.getDepartments.calledOnce);
	});

	it("should return an empty array if the database returns an empty array", async () => {
		mockDatabase.getDepartments.resolves(new Ok(200, []));

		const result: Result<Department[]> = await service.getDepartments();

		expect(result).to.deep.equal(new Ok(200, []));
		assert(mockDatabase.getDepartments.calledOnce);
	});

	it("should call getDepartments method exactly once", async () => {
		mockDatabase.getDepartments.resolves(new Ok(200, []));

		await service.getDepartments();

		assert(mockDatabase.getDepartments.calledOnce);
	});

	it("should handle errors if getDepartments throws an error", async () => {
		mockDatabase.getDepartments.rejects(new Error("Database error"));

		try {
			await service.getDepartments();
			throw new Error("Expected method to reject");
		} catch (error) {
			expect(error).to.be.instanceOf(Error);

			if (error instanceof Error) {
				expect(error.message).to.equal("Database error");
			} else {
				throw new Error("Unexpected error type");
			}
		}
	});

	it("Should return Err for empty newName", async () => {
		const updateDepartment: Result = await service.updateDepartments("test", "");
		expect(updateDepartment).to.deep.equal(new Err(400, "Bad request"));
	});

	it("Should return Ok for correct newName", async () => {
		mockDatabase.updateDepartments.resolves(new Ok(200));
		const updateDepartment: Result = await service.updateDepartments("test", "Patatje");
		expect(updateDepartment).to.deep.equal(new Ok(200));
	});

	it("Should return Err for empty createName", async () => {
		const createDepartment: Result = await service.createDepartments("");
		expect(createDepartment).to.deep.equal(new Err(400, "Bad request"));
	});

	it("Should return Ok for correct createName", async () => {
		mockDatabase.createDepartments.resolves(new Ok(200));
		const createDepartment: Result = await service.createDepartments("Patatje");
		expect(createDepartment).to.deep.equal(new Ok(200));
	});

	it("Should return Ok for correct deleteName", async () => {
		mockDatabase.deleteDepartment.resolves(new Ok(200));
		const deleteDepartment: Result = await service.deleteDepartment("Test department");
		expect(deleteDepartment).to.deep.equal(new Ok(200));
	});

	it("Should return Err for empty createName", async () => {
		const deleteDepartment: Result = await service.deleteDepartment("");
		expect(deleteDepartment).to.deep.equal(new Err(400, "Bad request"));
	});
});
