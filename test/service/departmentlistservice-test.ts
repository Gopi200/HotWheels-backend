import { expect } from "chai";
import sinon, { SinonStubbedInstance } from "sinon";
import { DepartmentListService } from "../../src/service/departmentlistservice";
import { databaseInterface } from "../../src/data/interfaces/database";
import { Ok } from "../../src/util/result";
import { Department } from "../../src/model/departments";
import { DepartmentDatabaseInteraction } from "../data/interfaces/departmentdatabase";


describe("DepartmentListService", () => {
    let mockDatabase: SinonStubbedInstance<DepartmentDatabaseInteraction>;
    let service: DepartmentListService;

    beforeEach(() => {
        mockDatabase = {
            getDepartments: sinon.stub()
        } as SinonStubbedInstance<DepartmentDatabaseInteraction>;
        service = new DepartmentListService(mockDatabase);
    });

    afterEach(() => {
        sinon.restore();
    });

    it("should create an instance of DepartmentListService", () => {
        expect(service).to.be.instanceOf(DepartmentListService);
    });

    it("should return a list of departments when getDepartments is called", async () => {
        const mockDepartments = [
            new Department("HR" )
            ,
            new Department("IT")
        ];
        mockDatabase.getDepartments.resolves(new Ok(mockDepartments));

        const result = await service.getDepartments();

        expect(result).to.deep.equal(new Ok(mockDepartments));
        expect(mockDatabase.getDepartments.calledOnce).to.be.true;
    });

    it("should return an empty array if the database returns an empty array", async () => {
        mockDatabase.getDepartments.resolves(new Ok([]));

        const result = await service.getDepartments();

        expect(result).to.deep.equal(new Ok([]));
        expect(mockDatabase.getDepartments.calledOnce).to.be.true;
    });

    it("should call getDepartments method exactly once", async () => {
        mockDatabase.getDepartments.resolves(new Ok([]));

        await service.getDepartments();

        expect(mockDatabase.getDepartments.calledOnce).to.be.true;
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
});
