import { assert } from "chai";
import { describe, it } from "mocha";
import { Department } from "../../src/model/departments";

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
});