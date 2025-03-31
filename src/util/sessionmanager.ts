import { v4 as uuid } from 'uuid';
import { Err, Ok, Result } from './result';

/**
 * Interface for the info that is linked to a session.
 * @author Finn Tigchelaar
 * @interface Session
 */
export interface Session {
    email: string;
    role: string;
    expiryTime: number;
}

/**
 * The class that manages the sessions.
 * @export
 * @class SessionManager
 * @author Finn Tigchelaar
 */
export class SessionManager {

    private static obj: SessionManager | null = null;

    private constructor() {
        this.clearInterval();
    }


    /**
     * This function makes this class a singleton.
     * @author Finn Tigchelaar
     * @static
     * @return {*}  {SessionManager}
     * @memberof SessionManager
     */
    public static initializer(): SessionManager {
        if (SessionManager.obj == null) {
            SessionManager.obj = new SessionManager();
        }
        return SessionManager.obj;
    }

    private sessions: { [key: string]: Session; } = {};

    /**
     * Creates session ids and links an email and role to it.
     * @author Finn Tigchelaar
     * @param {string} email
     * @param {string} role
     * @return {*}  {Result<string>}
     * @memberof SessionManager
     */
    public createSession(email: string, role: string): Result<string> {
        for (let i = 0; i < 10; i++) {
            const sessionId = uuid();
            if (!this.getEmailBySession(sessionId)) {
                this.sessions[sessionId] = { email: email, role: role, expiryTime: Date.now() + 24 * 60 * 60 * 1000 };
                return new Ok(sessionId);
            }
        }
        return new Err(500, "Could not find unique session id.");
    }

    /**
     * Gets the email that is linked to a session.
     * @author Finn Tigchelaar
     * @param {string} sessionId
     * @return {*}  {Session}
     * @memberof SessionManager
     */
    public getEmailBySession(sessionId: string): Session {
        return this.sessions[sessionId];
    }

    /**
     * Deletes the given session. 
     * @author Finn Tigchelaar
     * @param {string} sessionId
     * @memberof SessionManager
     */
    public deleteSession(sessionId: string) {
        delete this.sessions[sessionId];
    }


    /**
     * Validates of the given session exits and not expired is.
     * @author Finn Tigchelaar
     * @param {string} sessionId
     * @return {*}  {boolean}
     * @memberof SessionManager
     */
    public validateSession(sessionId: string): boolean {
        const expiretime: number = this.getEmailBySession(sessionId)?.expiryTime;

        if (!sessionId || expiretime < Date.now() || expiretime === undefined) {
            this.deleteSession(sessionId);
            return false;
        }
        return true;
    }

    /**
     * This function has an interval of an hour and each time it will delete all expired sessions. 
     * @author Finn Tigchelaar
     * @private
     * @memberof SessionManager
     */
    private clearInterval() {
        setInterval(() => {
            const thisMoment: number = Date.now();
            for (const [sessionId, session] of Object.entries(this.sessions)) {
                if (session.expiryTime < thisMoment) {
                    this.deleteSession(sessionId);
                }
            }
        }, 60 * 60 * 1000);
    }
}