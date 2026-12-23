// The session cookie is httpOnly, so this readable cookie tells the client
// whether fetching the session is worth a request.
export const SESSION_HINT_COOKIE = "signed-in";
// next-auth's default session maxAge
export const SESSION_HINT_MAX_AGE = 30 * 24 * 60 * 60;
