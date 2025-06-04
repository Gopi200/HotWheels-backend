import { v4 as uuid } from "uuid";
import { Err, Ok, Result } from "./result";

/**
 * Interface for the info that is linked to a session.
 * @author Finn Tigchelaar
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
 * @author Finn Tigchelaar
 */
export class SessionManager {
	private static obj: SessionManager | null = null;

	private constructor() {
		this.clearInterval();
	}

	/**
	 * This function makes this class a singleton.
	 * @returns The session manager singleton object
	 * @author Finn Tigchelaar
	 */
	public static initializer(): SessionManager {
		if (SessionManager.obj == null) {
			SessionManager.obj = new SessionManager();
		}

		return SessionManager.obj;
	}

	private sessions: Record<string, Session> = {};

	/**
	 * Creates session ids and links an email and role to it.
	 * @param email The email of the user whose session is being created
	 * @param role The role of the user whose session is being created
	 * @returns A result containing a return body
	 * @author Finn Tigchelaar
	 */
	public createSession(email: string, role: string): Result<ReturnBody> {
		for (let i: number = 0; i < 10; i++) {
			const sessionId: string = uuid();

			if (!this.getInfoBySession(sessionId)) {
				const expiryTime: number = Date.now() + 24 * 60 * 60 * 1000;
				this.sessions[sessionId] = { email: email, role: role, expiryTime: expiryTime };
				const returnBody: ReturnBody = { sessionId, expiryTime };
				return new Ok(200, returnBody);
			}
		}

		return new Err(500, "Could not find unique session id.");
	}

	/**
	 * Gets the data that is linked to a session.
	 * @param sessionId The session id of  the session whose info is being requested
	 * @returns A session
	 * @author Finn Tigchelaar
	 */
	public getInfoBySession(sessionId: string): Session {
		return this.sessions[sessionId];
	}

	/**
	 * Deletes the given session.
	 * @param sessionId The id of the session which is being deleted
	 * @author Finn Tigchelaar
	 */
	public deleteSession(sessionId: string): void {
		delete this.sessions[sessionId];
	}

	/**
	 * Validates whether the given session exists and is not expired.
	 * @param sessionId The id of the session being validated
	 * @returns Whether the session is still valid or not
	 * @author Finn Tigchelaar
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
	 */
	private clearInterval(): void {
		setInterval(
			() => {
				const thisMoment: number = Date.now();
				const sessions: [string, Session][] = Object.entries(this.sessions);

				for (let i: number = 0; i < sessions.length; ) {
					const [sessionId, session] = sessions[i];

					if (session.expiryTime < thisMoment) {
						this.deleteSession(sessionId);
					} else {
						i++;
					}
				}
			},
			60 * 60 * 1000
		);
	}
}
