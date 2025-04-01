import { NextFunction, Request, Response } from "express";

export function cookieParser(req: Request, res: Response, next: NextFunction) {
    const cookies = getCookies(req.headers.cookie)
    req.cookies = cookies
    next()
}

function getCookies(cookieString: string | undefined): {
    [key: string]: string;
  } {
    let returnMap: { [key: string]: string } = {};
  
    if (cookieString !== undefined) {
      const cookies = cookieString.split(";");
      cookies.forEach((cookie) => {
        const splitCookie = cookie.trim().split("=");
        returnMap[splitCookie[0]] = splitCookie[1];
      });
    }
    return returnMap;
  }
  