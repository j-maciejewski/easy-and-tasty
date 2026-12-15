import { describe, expect, it } from "vitest";

import {
  getClientIp,
  limitEmailRequest,
  limitLogin,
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
  it("blocks one email after 10 attempts, whatever the casing or IP", () => {
    for (let i = 0; i < 10; i++) {
      expect(limitLogin(`198.51.100.${i}`, "Cook@Example.com").allowed).toBe(
        true,
      );
    }

    expect(limitLogin("198.51.100.99", " cook@example.com ").allowed).toBe(
      false,
    );
    expect(limitLogin("198.51.100.99", "other@example.com").allowed).toBe(true);
  });

  it("blocks one IP after 30 attempts across many emails", () => {
    for (let i = 0; i < 30; i++) {
      expect(limitLogin("192.0.2.1", `spray-${i}@example.com`).allowed).toBe(
        true,
      );
    }

    expect(limitLogin("192.0.2.1", "spray-new@example.com").allowed).toBe(
      false,
    );
    expect(limitLogin("192.0.2.2", "spray-new@example.com").allowed).toBe(true);
  });
});

describe("limitEmailRequest", () => {
  it("allows 3 emails per address in the window", () => {
    for (let i = 0; i < 3; i++) {
      expect(limitEmailRequest(null, "reset@example.com").allowed).toBe(true);
    }

    expect(limitEmailRequest(null, "reset@example.com").allowed).toBe(false);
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
