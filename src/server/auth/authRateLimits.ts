import { normalizeEmail } from "@/lib/email";
import { consumeAll, createRateLimiter } from "@/server/auth/rateLimit";

const MINUTE = 60 * 1000;

// Per-IP limits stop one client spraying many accounts, and the tight per-IP-and-email ones stop it
// hammering a single account without locking its owner out. The per-email ones are a loose backstop
// against attacks spread over many IPs.
const limiters = {
  loginByIp: createRateLimiter({
    name: "loginByIp",
    limit: 30,
    windowMs: 15 * MINUTE,
  }),
  loginByIpAndEmail: createRateLimiter({
    name: "loginByIpAndEmail",
    limit: 10,
    windowMs: 15 * MINUTE,
  }),
  loginByEmail: createRateLimiter({
    name: "loginByEmail",
    limit: 100,
    windowMs: 15 * MINUTE,
  }),
  registerByIp: createRateLimiter({
    name: "registerByIp",
    limit: 5,
    windowMs: 60 * MINUTE,
  }),
  // Registration, password reset and verification resend all send an email
  emailRequestByIp: createRateLimiter({
    name: "emailRequestByIp",
    limit: 10,
    windowMs: 15 * MINUTE,
  }),
  emailRequestByIpAndEmail: createRateLimiter({
    name: "emailRequestByIpAndEmail",
    limit: 3,
    windowMs: 15 * MINUTE,
  }),
  emailRequestByEmail: createRateLimiter({
    name: "emailRequestByEmail",
    limit: 10,
    windowMs: 15 * MINUTE,
  }),
  // Tokens are 256-bit random, so this only caps how fast one client can try them
  tokenByIp: createRateLimiter({
    name: "tokenByIp",
    limit: 20,
    windowMs: 15 * MINUTE,
  }),
};

type HeaderSource = Headers | Record<string, unknown> | undefined;

const readHeader = (headers: HeaderSource, name: string) => {
  if (!headers) return null;
  if (headers instanceof Headers) return headers.get(name);
  const value = headers[name];
  if (Array.isArray(value))
    return typeof value[0] === "string" ? value[0] : null;
  return typeof value === "string" ? value : null;
};

/** The client IP set by the proxy (Vercel sets both headers), or null when there is none. */
export const getClientIp = (headers: HeaderSource) =>
  readHeader(headers, "x-forwarded-for")?.split(",")[0]?.trim() ||
  readHeader(headers, "x-real-ip")?.trim() ||
  null;

// Requests without an IP share one bucket per email, so they stay under the tight limit too
const ipAndEmail = (ip: string | null, email: string) =>
  `${ip ?? "unknown"}|${normalizeEmail(email)}`;

export const limitLogin = (ip: string | null, email: string) =>
  consumeAll([
    [limiters.loginByIp, ip],
    [limiters.loginByIpAndEmail, ipAndEmail(ip, email)],
    [limiters.loginByEmail, normalizeEmail(email)],
  ]);

export const limitRegistration = (ip: string | null, email: string) =>
  consumeAll([
    [limiters.registerByIp, ip],
    [limiters.emailRequestByIpAndEmail, ipAndEmail(ip, email)],
    [limiters.emailRequestByEmail, normalizeEmail(email)],
  ]);

export const limitEmailRequest = (ip: string | null, email: string) =>
  consumeAll([
    [limiters.emailRequestByIp, ip],
    [limiters.emailRequestByIpAndEmail, ipAndEmail(ip, email)],
    [limiters.emailRequestByEmail, normalizeEmail(email)],
  ]);

export const limitTokenUse = (ip: string | null) =>
  consumeAll([[limiters.tokenByIp, ip]]);

export const tooManyAttemptsMessage = (retryAfterMs: number) => {
  const minutes = Math.max(1, Math.ceil(retryAfterMs / MINUTE));
  return `Too many attempts. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`;
};
