/** True when a JWT issued at `iat` (seconds) predates the last password change. */
export const isIssuedBeforePasswordChange = (
  iat: unknown,
  passwordChangedAt: Date | null,
) =>
  passwordChangedAt !== null &&
  // iat has second precision, so a login in the same second as the change stays valid
  (typeof iat !== "number" ||
    iat < Math.floor(passwordChangedAt.getTime() / 1000));
