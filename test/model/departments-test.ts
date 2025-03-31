/**
 * @author Noah
 */

import { expect } from "chai";
import { describe, it } from "mocha";
import { Department } from "../../src/model/departments";

describe('create department object', () => {
    it('isValid should return true if name is defined', () => {
        const department: Department = new Department({ name: 'SOFTWARE' });
        expect(department.isValide()).to.be.true;
    })

    it('isValid should return false if name is empty string', () => {
        const department: Department = new Department({ name: "" });
        expect(department.isValide()).to.be.false;
    })

    it('isValid should return false if name is undefined', () => {
        const department: Department = new Department({ name: (undefined as any) });
        expect(department.isValide()).to.be.false;
    })
});