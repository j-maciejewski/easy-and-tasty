import { describe, expect, it, vi } from "vitest";

// In-memory stand-in for the Postgres counters: fixed limit per `name:key`, all-or-nothing.
vi.mock("@/server/db", () => ({ db: {} }));
vi.mock("./rateLimit", async (importOriginal) => {
  const counts = new Map<string, number>();
  return {
    ...(await importOriginal<typeof import("./rateLimit")>()),
    consumeAll: async (
      checks: [{ name: string; limit: number }, string | null][],
    ) => {
      const active = checks.filter((pair) => pair[1] !== null) as [
        { name: string; limit: number },
        string,
      ][];
      const full = active.some(
        ([{ name, limit }, key]) =>
          (counts.get(`${name}:${key}`) ?? 0) >= limit,
      );
      if (full) return { allowed: false, retryAfterMs: 1000 };
      for (const [{ name }, key] of active)
        counts.set(`${name}:${key}`, (counts.get(`${name}:${key}`) ?? 0) + 1);
      return { allowed: true };
    },
  };
});

import {
  getClientIp,
  limitEmailRequest,
  limitLogin,
  limitRegistration,
  tooManyAttemptsMessage,
} from "./authRateLimits";

describe("getClientIp", () => {
  it("takes the first x-forwarded-for entry", () => {
    const headers = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" });

    expect(getClientIp(headers)).toBe("203.0.113.7");
  });

  it("falls back to x-real-ip", () => {
    expect(getClientIp(new Headers({ "x-real-ip": " 203.0.113.8 " }))).toBe(
      "203.0.113.8",
    );
  });

  it("reads the plain header object next-auth passes to authorize", () => {
    expect(getClientIp({ "x-forwarded-for": "203.0.113.9" })).toBe(
      "203.0.113.9",
    );
    expect(getClientIp({ "x-forwarded-for": ["203.0.113.10"] })).toBe(
      "203.0.113.10",
    );
  });

  it("returns null without an IP header", () => {
    expect(getClientIp(new Headers())).toBeNull();
    expect(getClientIp({ "x-forwarded-for": "" })).toBeNull();
    expect(getClientIp(undefined)).toBeNull();
  });
});

describe("limitLogin", () => {
  it.each(["198.51.100.1", null])(
    "blocks 10 attempts at one email from %s without locking out its owner",
    async (ip) => {
      const email = `cook-${ip}@example.com`;
      for (let i = 0; i < 10; i++) {
        expect((await limitLogin(ip, email.toUpperCase())).allowed).toBe(true);
      }

      expect((await limitLogin(ip, ` ${email} `)).allowed).toBe(false);
      expect((await limitLogin("198.51.100.99", email)).allowed).toBe(true);
    },
  );

  it("blocks one email after 100 attempts from many IPs", async () => {
    for (let i = 0; i < 100; i++) {
      const result = await limitLogin(`203.0.113.${i}`, "target@example.com");
      expect(result.allowed).toBe(true);
    }

    expect(
      (await limitLogin("203.0.113.200", "target@example.com")).allowed,
    ).toBe(false);
  });

  it("blocks one IP after 30 attempts across many emails", async () => {
    for (let i = 0; i < 30; i++) {
      const result = await limitLogin("192.0.2.1", `spray-${i}@example.com`);
      expect(result.allowed).toBe(true);
    }

    expect(
      (await limitLogin("192.0.2.1", "spray-new@example.com")).allowed,
    ).toBe(false);
    expect(
      (await limitLogin("192.0.2.2", "spray-new@example.com")).allowed,
    ).toBe(true);
  });
});

describe("limitEmailRequest", () => {
  it.each(["198.51.100.1", null])(
    "allows 3 emails per address from %s without blocking its owner",
    async (ip) => {
      const email = `reset-${ip}@example.com`;
      for (let i = 0; i < 3; i++) {
        expect((await limitEmailRequest(ip, email)).allowed).toBe(true);
      }

      expect((await limitEmailRequest(ip, email)).allowed).toBe(false);
      expect((await limitEmailRequest("198.51.100.99", email)).allowed).toBe(
        true,
      );
    },
  );
});

describe("limitRegistration", () => {
  it("shares the per-address email quota across IPs", async () => {
    await limitEmailRequest(null, "taken@example.com");
    for (let i = 0; i < 9; i++) {
      const result = await limitRegistration(
        `203.0.113.${i}`,
        "Taken@Example.com",
      );
      expect(result.allowed).toBe(true);
    }

    expect(
      (await limitRegistration("203.0.113.50", "taken@example.com")).allowed,
    ).toBe(false);
  });
});

describe("tooManyAttemptsMessage", () => {
  it("rounds the wait up to whole minutes", () => {
    expect(tooManyAttemptsMessage(1)).toBe(
      "Too many attempts. Please try again in 1 minute.",
    );
    expect(tooManyAttemptsMessage(61 * 1000)).toBe(
      "Too many attempts. Please try again in 2 minutes.",
    );
  });
});
