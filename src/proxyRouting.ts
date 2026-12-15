import { Path } from "./config/paths";

const PREVIEW_QUERY_KEY = "preview";
export const DRAFT_MODE_COOKIE = "__prerender_bypass";

const SIGNED_IN_REDIRECT_PATHS: string[] = [
  Path.LOGIN,
  Path.SIGN_UP,
  Path.RESET_PASSWORD,
];

export type ProxyRequest = {
  pathname: string;
  /** The raw query string, including the leading `?` when present. */
  search: string;
  hasDraftModeCookie: boolean;
};

// Structural, so the decrypted next-auth JWT can be passed in as is.
export type ProxySession = { [claim: string]: unknown } | null;

const isDashboardPath = (lowerPath: string) =>
  lowerPath === Path.DASHBOARD || lowerPath.startsWith(`${Path.DASHBOARD}/`);

/**
 * /api/preview verifies the token, turns on draft mode and redirects back, so
 * a request that already carries the draft-mode cookie is let through.
 */
export const getPreviewRedirect = ({
  pathname,
  search,
  hasDraftModeCookie,
}: ProxyRequest): string | null => {
  const previewToken = new URLSearchParams(search).get(PREVIEW_QUERY_KEY);

  if (
    !previewToken ||
    hasDraftModeCookie ||
    isDashboardPath(pathname.toLowerCase())
  ) {
    return null;
  }

  const params = new URLSearchParams({ token: previewToken, path: pathname });

  return `/api/preview?${params}`;
};

/** Whether the request's routing depends on the session token. */
export const needsSession = (pathname: string) => {
  const lowerPath = pathname.toLowerCase();

  return (
    isDashboardPath(lowerPath) || SIGNED_IN_REDIRECT_PATHS.includes(lowerPath)
  );
};

export const getAuthRedirect = (
  { pathname, search }: Pick<ProxyRequest, "pathname" | "search">,
  session: ProxySession,
): string | null => {
  const lowerPath = pathname.toLowerCase();

  if (isDashboardPath(lowerPath)) {
    if (session?.role === "editor") return null;
    if (lowerPath === Path.DASHBOARD) return Path.LOGIN;

    return `${Path.LOGIN}?from=${encodeURIComponent(pathname + search)}`;
  }

  // A reset link (/reset-password?token=…) must stay usable while signed in.
  const isResetLink =
    lowerPath === Path.RESET_PASSWORD &&
    new URLSearchParams(search).has("token");

  if (session && SIGNED_IN_REDIRECT_PATHS.includes(lowerPath) && !isResetLink) {
    return Path.HOME;
  }

  return null;
};
