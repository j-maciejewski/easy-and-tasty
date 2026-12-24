import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

import { env } from "@/env";

const sign = (purpose: string, data: string) => {
  if (!env.NEXTAUTH_SECRET) {
    throw new Error(`NEXTAUTH_SECRET is required to sign ${purpose} links`);
  }

  return createHmac("sha256", env.NEXTAUTH_SECRET)
    .update(`${purpose}:${data}`)
    .digest();
};

/** A stateless link token. The purpose is signed too, so one kind of link can't be used as another. */
export const createSignedToken = (
  purpose: string,
  payload: Record<string, unknown>,
  ttlSeconds: number,
  now: number,
) => {
  const exp = Math.floor(now / 1000) + ttlSeconds;
  const data = Buffer.from(JSON.stringify({ ...payload, exp })).toString(
    "base64url",
  );

  return `${data}.${sign(purpose, data).toString("base64url")}`;
};

/** The token's payload, for the caller to validate, or null if it is invalid or expired */
export const verifySignedToken = (
  purpose: string,
  token: string | null | undefined,
  now: number,
): (Record<string, unknown> & { exp: number }) | null => {
  if (!token || token.length > 512) return null;

  const [data, signature, ...rest] = token.split(".");
  if (!data || !signature || rest.length > 0) return null;

  const expected = sign(purpose, data);
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    return typeof payload?.exp === "number" && payload.exp * 1000 > now
      ? payload
      : null;
  } catch {
    return null;
  }
};
