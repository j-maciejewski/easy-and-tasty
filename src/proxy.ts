import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

import { SESSION_HINT_COOKIE, SESSION_HINT_MAX_AGE } from "./lib/sessionHint";
import {
  getAuthRedirect,
  getPreviewRedirect,
  needsSession,
} from "./proxyRouting";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const routingRequest = { pathname, search };

  const previewRedirect = getPreviewRedirect(routingRequest);
  if (previewRedirect) {
    return NextResponse.redirect(new URL(previewRedirect, request.url));
  }

  const token = await getToken({ req: request });
  if (needsSession(pathname)) {
    const authRedirect = getAuthRedirect(routingRequest, token);
    if (authRedirect) {
      return NextResponse.redirect(new URL(authRedirect, request.url));
    }
  }

  const response = NextResponse.next();
  // Covers OAuth sign-ins and sessions from before the hint existed
  if (token?.sub && !request.cookies.has(SESSION_HINT_COOKIE)) {
    response.cookies.set(SESSION_HINT_COOKIE, "1", {
      path: "/",
      sameSite: "lax",
      maxAge: SESSION_HINT_MAX_AGE,
    });
  }
  return response;
}

// Matcher values must be static literals, so the paths, the preview key and the
// cookie names are repeated here rather than imported.
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/sign-up",
    "/reset-password",
    {
      source:
        "/((?!api|_next/static|_next/image|favicon|mock/|icons/|sw\\.js|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico)$).*)",
      has: [{ type: "query", key: "preview" }],
    },
    {
      source:
        "/((?!api|_next/static|_next/image|favicon|mock/|icons/|sw\\.js|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico)$).*)",
      has: [{ type: "cookie", key: "next-auth.session-token" }],
      missing: [{ type: "cookie", key: "signed-in" }],
    },
    {
      source:
        "/((?!api|_next/static|_next/image|favicon|mock/|icons/|sw\\.js|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico)$).*)",
      has: [{ type: "cookie", key: "__Secure-next-auth.session-token" }],
      missing: [{ type: "cookie", key: "signed-in" }],
    },
  ],
};
