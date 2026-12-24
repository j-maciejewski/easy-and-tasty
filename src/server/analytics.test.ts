import { createHash, createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  env: {
    APP_URL: "https://www.example.test",
    NEXTAUTH_SECRET: "test-secret" as string | undefined,
  },
}));

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: mocks.env }));
vi.mock("@/server/db", () => ({ db: {} }));

import { getReferrerHost, getVisitorHash, isBot } from "./analytics";

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const SAFARI_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const FIREFOX =
  "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0";

// Documentation-range addresses (RFC 5737), not real visitors.
const IP_A = "192.0.2.10";
const IP_B = "198.51.100.20";

const headers = (init: Record<string, string>) => new Headers(init);

describe("isBot", () => {
  it.each([
    ["Chrome", CHROME],
    ["iOS Safari", SAFARI_IOS],
    ["Firefox", FIREFOX],
  ])("lets %s through", (_, userAgent) => {
    expect(isBot(userAgent)).toBe(false);
  });

  it.each([
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 (compatible; Yahoo! Slurp; http://help.yahoo.com/help/us/ysearch/slurp)",
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse",
    "Mozilla/5.0 (compatible; UptimeRobot/2.0; http://www.uptimerobot.com/)",
    "curl/8.11.0",
    "Wget/1.24.5",
    "python-requests/2.32.3",
    "axios/1.7.9",
    "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)",
    "Go-http-client/2.0",
    "Java/21.0.5",
    "Mozilla/5.0 (compatible; SemrushBot/7~bl; +http://www.semrush.com/bot.html)",
  ])("flags %s", (userAgent) => {
    expect(isBot(userAgent)).toBe(true);
  });

  it("treats a missing or empty user agent as a bot", () => {
    expect(isBot(null)).toBe(true);
    expect(isBot("")).toBe(true);
  });

  it("matches case-insensitively", () => {
    expect(isBot("SOMECRAWLER/1.0")).toBe(true);
  });
});

describe("getReferrerHost", () => {
  it("returns only the host of an external referrer", () => {
    expect(getReferrerHost("https://news.example.org/story?id=1#top")).toBe(
      "news.example.org",
    );
  });

  it("drops a leading www.", () => {
    expect(getReferrerHost("https://www.google.com/")).toBe("google.com");
  });

  it("keeps other subdomains distinct", () => {
    expect(getReferrerHost("https://m.facebook.com/")).toBe("m.facebook.com");
  });

  it.each([
    "https://www.example.test/recipe/soup",
    "https://example.test/",
    "http://example.test:3000/",
    "https://EXAMPLE.test/",
  ])("treats same-site navigation (%s) as no source", (referrer) => {
    expect(getReferrerHost(referrer)).toBeNull();
  });

  it("does not treat a subdomain of the app as same-site", () => {
    expect(getReferrerHost("https://blog.example.test/")).toBe(
      "blog.example.test",
    );
  });

  it.each([
    ["undefined", undefined],
    ["an empty string", ""],
    ["a relative path", "/recipe/soup"],
    ["garbage", "not a url"],
    ["a host-less URL", "about:blank"],
  ])("returns null for %s", (_, referrer) => {
    expect(getReferrerHost(referrer)).toBeNull();
  });
});

describe("getVisitorHash", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-01T12:00:00Z"));
    mocks.env.NEXTAUTH_SECRET = "test-secret";
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const visitor = headers({ "x-forwarded-for": IP_A, "user-agent": CHROME });

  it("returns a SHA-256 hex digest that contains neither IP nor user agent", () => {
    const hash = getVisitorHash(visitor);

    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain(IP_A);
  });

  it("matches the documented salt|ip construction", () => {
    const salt = createHmac("sha256", "test-secret")
      .update("2026-06-01")
      .digest("hex");
    const expected = createHash("sha256")
      .update(`${salt}|${IP_A}`)
      .digest("hex");

    expect(getVisitorHash(visitor)).toBe(expected);
  });

  it("is stable for the same visitor within a UTC day", () => {
    vi.setSystemTime(new Date("2026-06-01T00:00:00Z"));
    const morning = getVisitorHash(visitor);
    vi.setSystemTime(new Date("2026-06-01T23:59:59.999Z"));

    expect(getVisitorHash(visitor)).toBe(morning);
  });

  it("rotates at UTC midnight", () => {
    vi.setSystemTime(new Date("2026-06-01T23:59:59.999Z"));
    const today = getVisitorHash(visitor);
    vi.setSystemTime(new Date("2026-06-02T00:00:00Z"));

    expect(getVisitorHash(visitor)).not.toBe(today);
  });

  it("depends on the server secret", () => {
    const before = getVisitorHash(visitor);
    mocks.env.NEXTAUTH_SECRET = "another-secret";

    expect(getVisitorHash(visitor)).not.toBe(before);
  });

  it("still hashes without a secret configured (local development)", () => {
    mocks.env.NEXTAUTH_SECRET = undefined;

    expect(getVisitorHash(visitor)).toMatch(/^[0-9a-f]{64}$/);
  });

  it("distinguishes visitors by IP but not by user agent", () => {
    const base = getVisitorHash(visitor);

    expect(
      getVisitorHash(
        headers({ "x-forwarded-for": IP_B, "user-agent": CHROME }),
      ),
    ).not.toBe(base);
    expect(
      getVisitorHash(
        headers({ "x-forwarded-for": IP_A, "user-agent": FIREFOX }),
      ),
    ).toBe(base);
  });

  it("uses the client (first) address of a proxy chain", () => {
    expect(
      getVisitorHash(
        headers({
          "x-forwarded-for": ` ${IP_A} , ${IP_B}`,
          "user-agent": CHROME,
        }),
      ),
    ).toBe(getVisitorHash(visitor));
  });

  it("falls back to x-real-ip when x-forwarded-for is absent", () => {
    expect(
      getVisitorHash(headers({ "x-real-ip": IP_A, "user-agent": CHROME })),
    ).toBe(getVisitorHash(visitor));
  });

  it("prefers x-forwarded-for over x-real-ip", () => {
    expect(
      getVisitorHash(
        headers({
          "x-forwarded-for": IP_A,
          "x-real-ip": IP_B,
          "user-agent": CHROME,
        }),
      ),
    ).toBe(getVisitorHash(visitor));
  });

  // Regression: `??` kept an empty x-forwarded-for value, so every visitor
  // behind such a proxy collapsed into one hash per user agent.
  it.each([
    ["empty", ""],
    ["a leading empty entry", ` , ${IP_B}`],
  ])("falls back to x-real-ip when x-forwarded-for is %s", (_, forwarded) => {
    expect(
      getVisitorHash(
        headers({
          "x-forwarded-for": forwarded,
          "x-real-ip": IP_A,
          "user-agent": CHROME,
        }),
      ),
    ).toBe(getVisitorHash(visitor));
  });

  it("hashes requests without any identifying headers consistently", () => {
    expect(getVisitorHash(headers({}))).toBe(getVisitorHash(headers({})));
  });
});
