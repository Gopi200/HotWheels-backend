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

export interface ReturnBody {
    sessionId: string;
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
    public createSession(email: string, role: string): Result<ReturnBody> {
        for (let i = 0; i < 10; i++) {
            const sessionId = uuid();
            if (!this.getInfoBySession(sessionId)) {
                const expiryTime = Date.now() + 24 * 60 * 60 * 1000;
                this.sessions[sessionId] = { email: email, role: role, expiryTime: expiryTime };
                const returnBody: ReturnBody = { sessionId, expiryTime };
                return new Ok(returnBody);
            }
        }
        return new Err(500, "Could not find unique session id.");
    }

    /**
     * Gets the data that is linked to a session.
     * @author Finn Tigchelaar
     * @param {string} sessionId
     * @return {*}  {Session}
     * @memberof SessionManager
     */
    public getInfoBySession(sessionId: string): Session {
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
     * Validates whether the given session exists and is not expired.
     * @author Finn Tigchelaar
     * @param {string} sessionId
     * @return {*}  {boolean}
     * @memberof SessionManager
     */
    public validateSession(sessionId: string): boolean {
        const expiretime: number = this.getInfoBySession(sessionId)?.expiryTime;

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
            let i = 0;
            const sessions = Object.entries(this.sessions);
            while (i < sessions.length) {
                const [sessionId, session] = sessions[i];
                if (session.expiryTime < thisMoment) {
                    this.deleteSession(sessionId);
                } else {
                    i++;
                }
            }
        }, 60 * 60 * 1000);
    }
}