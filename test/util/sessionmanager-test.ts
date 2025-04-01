import { expect } from "chai";
import { it } from "mocha";
import { ReturnBody, SessionManager } from '../../src/util/sessionmanager';
import { Ok, Result } from '../../src/util/result';

describe('SessionManager', () => {
    let sessionManager: SessionManager;

    beforeEach(() => {
        sessionManager = SessionManager.initializer();
    });

    it('Should create a new session and return a session ID', () => {
        const result = sessionManager.createSession('test@example.com', 'admin');
        expect(result).to.be.instanceOf(Ok);
        const sessionId = result.unwrap();
        expect(sessionId).to.be.an('object');
        expect(sessionId).to.have.property('sessionId').that.is.a('string');
        expect(sessionId).to.have.property('expiryTime').that.is.a('number');
    });

    it('Should store the correct email and role in the session', () => {
        const result = sessionManager.createSession('user@example.com', 'user');
        const sessionInfo = result.unwrap();
        const session = sessionManager.getInfoBySession(sessionInfo.sessionId);
        expect(session.email).to.eq('user@example.com');
        expect(session.role).to.eq('user');
    });

    it('Should validate an active session', () => {
        const result = sessionManager.createSession('valid@example.com', 'user');
        const sessionInfo = result.unwrap();
        const isValid = sessionManager.validateSession(sessionInfo.sessionId);
        expect(isValid).to.be.true;
    });

    it('Should invalidate a session if it has expired', () => {
        const result = sessionManager.createSession('expired@example.com', 'user');
        const sessionInfo = result.unwrap();
        // Manually expire the session
        sessionManager.getInfoBySession(sessionInfo.sessionId).expiryTime = Date.now() - 1000;
        const isValid = sessionManager.validateSession(sessionInfo.sessionId);
        expect(isValid).to.be.false;
    });

    it('Should delete a session properly', () => {
        const result = sessionManager.createSession('delete@example.com', 'user');
        const sessionInfo = result.unwrap();
        sessionManager.deleteSession(sessionInfo.sessionId);
        const session = sessionManager.getInfoBySession(sessionInfo.sessionId);
        expect(session).to.be.undefined;
    });

    it('Should not find email for a non-existing session', () => {
        const session = sessionManager.getInfoBySession('non-existing-id');
        expect(session).to.be.undefined;
    });

    it('Should return false when validating a non-existing session', () => {
        const isValid = sessionManager.validateSession('invalid-session-id');
        expect(isValid).to.be.false;
    });
});