import { NextFunction, Request, Response } from "express";

/**
 * Middleware that parses the cookies in the request and puts them into req.headers.
 * @param req The express request object
 * @param _res The express response object
 * @param next The express next function
 * @author Robin Walthuis
 */
export function cookieParser(req: Request, _res: Response, next: NextFunction): void {
	const cookies: Record<string, string> = getCookies(req.headers.cookie);
	req.cookies = cookies;
	next();
}

/**
 * Parses a request cookie header into a map of string to string.
 * @param cookieString The request cookie header
 * @returns A map of string to string
 * @author Robin Walthuis
 */
function getCookies(cookieString: string | undefined): Record<string, string> {
	const returnMap: Record<string, string> = {};

	if (cookieString !== undefined) {
		const cookies: string[] = cookieString.split(";");
		cookies.forEach((cookie) => {
			const splitCookie: string[] = cookie.trim().split("=");
			returnMap[splitCookie[0]] = splitCookie[1];
		});
	}

	return returnMap;
}
