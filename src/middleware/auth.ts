import express from "express";
import { Session, SessionManager } from "../util/sessionmanager"


export function loginMiddleware(roles:string[]): (req: express.Request, res: express.Response, next: express.NextFunction) => void {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
        checkLoginStatus(req, res, next, roles)
    }
}

/**
 * 
 * @param req 
 * @param res 
 * @param next 
 */
export function checkLoginStatus(req: express.Request, res: express.Response, next: express.NextFunction, roles: string[]) {

    const sessionId: string = req.cookies.sessionId; //extract the cookie fromm the request

    if (!sessionId) {
        res.status(401).json("Not authorized"); //checkt if there is no sessionId in the request
    }

    
    const cookieValue: Session = SessionManager.initializer().getEmailBySession(sessionId);

    if (!cookieValue) {//checks if there is an session in memory in the backend and checks if the role is correct
        res.status(401).json("Not authorized");
    }

    if (!(cookieValue.role in roles)) {
        res.sendStatus(403)
    }
    
    next();
}