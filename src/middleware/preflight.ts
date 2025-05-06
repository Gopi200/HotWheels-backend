import { NextFunction, Request, Response } from "express";

/**
 * Middleware to explicitly handle OPTIONS preflight requests, so other middleware won't interfere with it.
 * @param req The express request object.
 * @param res The express response object.
 * @param next The express next function object.
 * @author Robin Walthuis
 */
export function preflightMiddleware(req: Request, res: Response, next: NextFunction): void {
    if (req.method === "OPTIONS") {
        const requestMethod: string | undefined = req.headers["access-control-request-method"];

        if (requestMethod === undefined) {
            res.sendStatus(400);
        } else {
            handleOptions(res, requestMethod);
        }
    } else {
        next();
    }
}

/**
 * Sends the response to a valid OPTIONS request.
 * @param res The express response object.
 * @param requestMethod The Access-Control-Request-Method header of the OPTIONS request
 * @author Robin Walthuis
 */
function handleOptions(res: Response, requestMethod: string): void {
    const allowedPreflightMethods: string[] = ["POST", "PUT", "PATCH", "DELETE"];

    if (allowedPreflightMethods.includes(requestMethod)) {
        res.setHeader("Allow", requestMethod);
        res.status(200).send(requestMethod);
    }
}