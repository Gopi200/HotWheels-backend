export function getCookies(cookieString: string): { [key: string]: string } {
  let returnMap: { [key: string]: string } = {};

  const cookies = cookieString.split(";");
  cookies.forEach((cookie) => {
    const splitCookie = cookie.trim().split("=");
    returnMap[splitCookie[0]] = splitCookie[1];
  });

  return returnMap;
}
