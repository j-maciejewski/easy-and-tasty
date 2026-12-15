import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

import {
  DRAFT_MODE_COOKIE,
  getAuthRedirect,
  getPreviewRedirect,
  needsSession,
} from "./proxyRouting";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const routingRequest = {
    pathname,
    search,
    hasDraftModeCookie: request.cookies.has(DRAFT_MODE_COOKIE),
  };

  const previewRedirect = getPreviewRedirect(routingRequest);
  if (previewRedirect) {
    return NextResponse.redirect(new URL(previewRedirect, request.url));
  }

  if (!needsSession(pathname)) return NextResponse.next();

  const token = await getToken({ req: request });
  const authRedirect = getAuthRedirect(routingRequest, token);
  if (authRedirect) {
    return NextResponse.redirect(new URL(authRedirect, request.url));
  }

  return NextResponse.next();
}

// Matcher values must be static literals, so the paths and the preview/cookie
// keys are repeated here rather than imported.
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
      missing: [{ type: "cookie", key: "__prerender_bypass" }],
    },
  ],
};
