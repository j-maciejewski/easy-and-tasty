import { createSignedToken, verifySignedToken } from "@/lib/signedToken";

// Long enough that the link in an old digest still works.
export const UNSUBSCRIBE_TTL_SECONDS = 90 * 24 * 60 * 60;

export const createUnsubscribeToken = (userId: string, now = Date.now()) =>
  createSignedToken(
    "unsubscribe",
    { uid: userId },
    UNSUBSCRIBE_TTL_SECONDS,
    now,
  );

/** The user id the token was issued for, or null if it is invalid or expired */
export const verifyUnsubscribeToken = (
  token: string | null | undefined,
  now = Date.now(),
) => {
  const uid = verifySignedToken("unsubscribe", token, now)?.uid;

  return typeof uid === "string" && uid ? uid : null;
};
