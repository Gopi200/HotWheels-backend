import express from "express";
import { Session, SessionManager } from "../util/sessionmanager"


/**
 * @author Noah
 * @param roles 
 * @returns the instance of chekLoginStatus in a anonimous function
 */
export function loginMiddleware(roles: string[]): (req: express.Request, res: express.Response, next: express.NextFunction) => void {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
        checkLoginStatus(req, res, next, roles)
    }
}

/**
 * @author Noah
 * @param req 
 * @param res 
 * @param next 
 */
export function checkLoginStatus(req: express.Request, res: express.Response, next: express.NextFunction, roles: string[]) {

    const sessionId: string | undefined = req.cookies['sessionId'] as string; //extract the cookie from the request
    if (!sessionId) {
        res.status(401).json("Not authorized"); //checks if there is no sessionId in the request
        return
    }


    const sessionValue: Session = SessionManager.initializer().getInfoBySession(sessionId);

    if (!sessionValue) {//checks if there is an session in memory in the backend and checks if the role is correct
        res.status(401).json("Not authorized");
        return
    }

    if (!(roles.includes(sessionValue.role))) {
        res.sendStatus(403).json("Forbidden")
        return
    }

    next();
}