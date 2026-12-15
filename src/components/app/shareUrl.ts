/**
 * Absolute URL for a share link. Reads the build-inlined public URL instead of
 * `@/env`, which would pull zod and t3-env into the client bundle.
 */
export const getShareUrl = (
  path: string,
  appUrl: string | undefined = process.env.NEXT_PUBLIC_APP_URL,
) => {
  const origin =
    appUrl || (typeof window === "undefined" ? "" : window.location.origin);
  return `${origin.replace(/\/+$/, "")}${path}`;
};
