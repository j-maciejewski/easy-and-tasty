import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

import { env } from "@/env";

// Long enough that the link in an old digest still works.
export const UNSUBSCRIBE_TTL_SECONDS = 90 * 24 * 60 * 60;

const getSecret = () => {
  if (!env.NEXTAUTH_SECRET) {
    throw new Error("NEXTAUTH_SECRET is required to sign unsubscribe links");
  }

  return env.NEXTAUTH_SECRET;
};

const sign = (data: string) =>
  createHmac("sha256", getSecret()).update(`unsubscribe:${data}`).digest();

export const createUnsubscribeToken = (userId: string, now = Date.now()) => {
  const exp = Math.floor(now / 1000) + UNSUBSCRIBE_TTL_SECONDS;
  const data = Buffer.from(JSON.stringify({ uid: userId, exp })).toString(
    "base64url",
  );

  return `${data}.${sign(data).toString("base64url")}`;
};

/** The user id the token was issued for, or null if it is invalid or expired */
export const verifyUnsubscribeToken = (
  token: string | null | undefined,
  now = Date.now(),
): string | null => {
  if (!token || token.length > 512) return null;

  const [data, signature, ...rest] = token.split(".");
  if (!data || !signature || rest.length > 0) return null;

  const expected = sign(data);
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  try {
    const { uid, exp } = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8"),
    ) as { uid?: unknown; exp?: unknown };

    if (typeof uid !== "string" || !uid) return null;
    if (typeof exp !== "number" || exp * 1000 <= now) return null;

    return uid;
  } catch {
    return null;
  }
};
