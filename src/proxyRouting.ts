import { Path } from "./config/paths";
import { isStaff } from "./lib/roles";

const PREVIEW_QUERY_KEY = "preview";

const SIGNED_IN_REDIRECT_PATHS: string[] = [
  Path.LOGIN,
  Path.SIGN_UP,
  Path.RESET_PASSWORD,
];

type ProxyRequest = {
  pathname: string;
  /** The raw query string, including the leading `?` when present. */
  search: string;
};

// Structural, so the decrypted next-auth JWT can be passed in as is.
export type ProxySession = { [claim: string]: unknown } | null;

const isDashboardPath = (lowerPath: string) =>
  lowerPath === Path.DASHBOARD || lowerPath.startsWith(`${Path.DASHBOARD}/`);

/**
 * Preview links used to be the public URL plus `?preview=<token>`. Previews now
 * live at /preview/<type>/<token>, so links shared before the move still work.
 */
export const getPreviewRedirect = ({
  pathname,
  search,
}: ProxyRequest): string | null => {
  const previewToken = new URLSearchParams(search).get(PREVIEW_QUERY_KEY);
  const lowerPath = pathname.toLowerCase();

  if (!previewToken || isDashboardPath(lowerPath)) return null;

  const type = lowerPath.startsWith("/recipe/") ? "recipe" : "article";

  return `/preview/${type}/${encodeURIComponent(previewToken)}`;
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
    if (isStaff(session?.role)) return null;
    if (lowerPath === Path.DASHBOARD) return Path.LOGIN;

    return `${Path.LOGIN}?from=${encodeURIComponent(pathname + search)}`;
  }

  // A reset link (/reset-password?token=…) must stay usable while signed in.
  const isResetLink =
    lowerPath === Path.RESET_PASSWORD &&
    new URLSearchParams(search).has("token");

  // A revoked session leaves a valid cookie without `sub` (see the jwt callback
  // in lib/auth.ts); that visitor is signed out and must be able to log in.
  if (
    session?.sub &&
    SIGNED_IN_REDIRECT_PATHS.includes(lowerPath) &&
    !isResetLink
  ) {
    return Path.HOME;
  }

  return null;
};
