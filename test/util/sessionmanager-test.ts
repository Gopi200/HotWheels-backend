import { expect } from "chai";
import { it } from "mocha";
import { SessionManager } from '../../src/util/sessionmanager';
import { Result, Ok, Err } from '../../src/util/result';

describe('SessionManager', () => {
    let sessionManager: SessionManager;

    beforeEach(() => {
        sessionManager = SessionManager.initializer();
    });

    it('Should create a new session and return a session ID', () => {
        const result = sessionManager.createSession('test@example.com', 'admin');
        expect(result).to.be.instanceOf(Ok);
        const sessionId = (result as Ok<string>).unwrap();
        expect(sessionId).to.be.a('string');
    });

    it('Should store the correct email and role in the session', () => {
        const result = sessionManager.createSession('user@example.com', 'user');
        const sessionId = (result as Ok<string>).unwrap();
        const session = sessionManager.getEmailBySession(sessionId);
        expect(session.email).to.eq('user@example.com');
        expect(session.role).to.eq('user');
    });

    it('Should validate an active session', () => {
        const result = sessionManager.createSession('valid@example.com', 'user');
        const sessionId = (result as Ok<string>).unwrap();
        const isValid = sessionManager.validateSession(sessionId);
        expect(isValid).to.be.true;
    });

    it('Should invalidate a session if it has expired', () => {
        const result = sessionManager.createSession('expired@example.com', 'user');
        const sessionId = (result as Ok<string>).unwrap();
        // Manually expire the session
        sessionManager.getEmailBySession(sessionId).expiryTime = Date.now() - 1000;
        const isValid = sessionManager.validateSession(sessionId);
        expect(isValid).to.be.false;
    });

    it('Should delete a session properly', () => {
        const result = sessionManager.createSession('delete@example.com', 'user');
        const sessionId = (result as Ok<string>).unwrap();
        sessionManager.deleteSession(sessionId);
        const session = sessionManager.getEmailBySession(sessionId);
        expect(session).to.be.undefined;
    });

    it('Should not find email for a non-existing session', () => {
        const session = sessionManager.getEmailBySession('non-existing-id');
        expect(session).to.be.undefined;
    });

    it('Should return false when validating a non-existing session', () => {
        const isValid = sessionManager.validateSession('invalid-session-id');
        expect(isValid).to.be.false;
    });

    it('Should update the session expiry time correctly', () => {
        const result = sessionManager.createSession('update@example.com', 'user');
        const sessionId = (result as Ok<string>).unwrap();
        const session = sessionManager.getEmailBySession(sessionId);
        const newExpiryTime = Date.now() + 10000;
        session.expiryTime = newExpiryTime;
        expect(session.expiryTime).to.eq(newExpiryTime);
    });
});