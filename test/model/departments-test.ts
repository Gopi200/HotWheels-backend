import { assert, expect } from "chai";
import { describe, it } from "mocha";
import { Department, UpdateDepartment } from "../../src/model/departments";


/**
 * @author Noah Benabdallah
 */
describe("create department object", () => {
	it("isValid should return true if name is defined", () => {
		const department: Department = new Department("SOFTWARE");
		assert(department.isValide());
	});

	it("isValid should return false if name is empty string", () => {
		const department: Department = new Department("");
		assert(!department.isValide());
	});

	it("isValid should return false if name is undefined", () => {
		const department: Department = new Department(undefined as unknown as string);
		assert(!department.isValide());
	});

	it("Should return Err for empty newName", async () => {
		const updateDepartment: UpdateDepartment = new UpdateDepartment("test", "");
		expect(updateDepartment.isValide()).to.equal(false);
	});

	it("Should return Err for the same name for newName", async () => {
		const updateDepartment: UpdateDepartment = new UpdateDepartment("test", "test");
		expect(updateDepartment.isValide()).to.equal(false);
	});

	it("Should return Ok for correct newName", async () => {
		const updateDepartment: UpdateDepartment = new UpdateDepartment("test", "jantje");
		expect(updateDepartment.isValide()).to.equal(true);
	});

	it("Should return Ok for correct createName", async () => {
		const createDepartment: Department = new Department("jantje");
		expect(createDepartment.isValide()).to.equal(true);
	});
});
