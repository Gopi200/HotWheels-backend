import { expect } from "chai";
import {
    hashWithArgon,
    verifyPasswordWithArgon,
    generateRandomString,
    hashPassword,
    verifyPassword,
} from "../../src/util/password";
import { it } from "mocha";

describe("argon2", () => {
    it("can hash a password", async () => {
        expect(await hashWithArgon("mypassword")).lengthOf(97);
    });

    it("same passwords have different hashes", async () => {
        expect(await hashWithArgon("mypassword")).not.equals(
            await hashWithArgon("mypassword")
        );
    });

    it("can verify a valid password", async () => {
        expect(
            await verifyPasswordWithArgon(
                await hashWithArgon("mypassword") as string,
                "mypassword"
            )
        ).equals(true);
    });

    it("can reject an invalid password", async () => {
        expect(
            await verifyPasswordWithArgon(
                await hashWithArgon("mypassword") as string,
                "notgood"
            )
        ).equals(false);
    });
});

describe("crypto", () => {
    it("salt has correct length", () => {
        expect(generateRandomString()).length(32);
    });

    it("hashed password has correct length", async () => {
        expect(await hashPassword("mypassword")).length(161);
    });

    it("same passwords have different hashes", async () => {
        expect(await hashPassword("mypassword")).not.equal(
            await hashPassword("mypassword")
        );
    });

    it("hashed password starts with the salt", async () => {
        const [salt] = (await hashPassword("mypassword")).split(":");
        expect(salt).length(32);
    });

    it("can verify a valid password", async () => {
        expect(
            await verifyPassword(await hashPassword("mypassword"), "mypassword")
        ).equal(true);
    });

    it("can reject an invalid password", async () => {
        expect(
            await verifyPassword(await hashPassword("mypassword"), "notgood")
        ).equal(false);
    });
});