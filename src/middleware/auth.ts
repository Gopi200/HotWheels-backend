import express from "express";
import { Session, SessionManager } from "../util/sessionmanager";

/**
 * Middleware to verify whether the role of the user connected to the session id is one of the roles in the roles parameter.
 * @param roles The list of roles that are allowed to access this route
 * @returns the instance of chekLoginStatus in a anonimous function
 * @author Robin Walthuis
 */
export function loginMiddleware(roles: string[]): (req: express.Request, res: express.Response, next: express.NextFunction) => void {
	return (req: express.Request, res: express.Response, next: express.NextFunction) => {
		checkLoginStatus(req, res, next, roles);
	};
}

/**
 * Checks whether the user is allowed to access this route.
 * @param req The express request object
 * @param res The express response object
 * @param next The express next function
 * @param roles The list of roles that are allowed to access this route
 * @author Noah Benabdallah
 */
export function checkLoginStatus(req: express.Request, res: express.Response, next: express.NextFunction, roles: string[]): void {
	const sessionId: string | undefined = req.cookies["sessionId"] as string; //extract the cookie from the request

	if (!sessionId) {
		res.status(401).json("Not authorized"); //checks if there is no sessionId in the request
		return;
	}

	const sessionManager: SessionManager = SessionManager.initializer();
	const isValid: boolean = sessionManager.validateSession(sessionId);

	if (!isValid) {
		//checks if there is an session in memory in the backend and checks if the role is correct
		res.status(401).json("Not authorized");
		return;
	}

	const sessionValue: Session = sessionManager.getInfoBySession(sessionId);

	if (!roles.includes(sessionValue.role)) {
		res.sendStatus(403).json("Forbidden");
		return;
	}

	req.session = sessionValue;
	next();
}
