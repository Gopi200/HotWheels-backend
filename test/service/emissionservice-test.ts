import sinon from "sinon";
import { EmissionDatabase } from "../data/interfaces/emissiondatabase";
import { EmissionService } from "../../src/service/emissionservice";
import { SessionManager } from "../../src/util/sessionmanager";
import { Err, Ok, Result } from "../../src/util/result";
import { UserEmission } from "../../src/model/useremission";
import { expect } from "chai";

describe("EmissionService", () => {
    let mockDatabase: EmissionDatabase;
    let service: EmissionService;
    let sessionManager: SessionManager;

    beforeEach(() => {
        mockDatabase = {
            getEmissionByUserYear: sinon.stub().resolves(new Ok)
        };
        service = new EmissionService(mockDatabase);
        sessionManager = SessionManager.initializer();
    });

    afterEach(() => {
        sinon.restore();
    });

    it("should return an error on a NaN year", async () => {
        sinon.stub(sessionManager, "getInfoBySession").returns({email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity});
        const result: Result<UserEmission> = await service.getEmissionByUserYear("sessionId", "Not a number");
        expect(result).to.be.instanceOf(Err);
        expect(result.getErr()[0]).to.equal(400);
    });

    it("should return an error on an out of bounds year", async () => {
        sinon.stub(sessionManager, "getInfoBySession").returns({email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity});
        const result: Result<UserEmission> = await service.getEmissionByUserYear("sessionId", "Infinity");
        expect(result).to.be.instanceOf(Err);
        expect(result.getErr()[0]).to.equal(400);
    });

    it("should return an error on a decimal year", async () => {
        sinon.stub(sessionManager, "getInfoBySession").returns({email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity});
        const result: Result<UserEmission> = await service.getEmissionByUserYear("sessionId", "3.1415");
        expect(result).to.be.instanceOf(Err);
        expect(result.getErr()[0]).to.equal(400);
    });

    it("should return an ok on a valid year", async () => {
        sinon.stub(sessionManager, "getInfoBySession").returns({email: "finn@hva.nl", role: "MEDEWERKER", expiryTime: Infinity});
        const result: Result<UserEmission> = await service.getEmissionByUserYear("sessionId", "2025");
        expect(result).to.be.instanceOf(Ok);
    });
});