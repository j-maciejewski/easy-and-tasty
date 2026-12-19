import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  env: { NEXTAUTH_SECRET: "test-secret" as string | undefined },
}));

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: mocks.env }));

import {
  createUnsubscribeToken,
  UNSUBSCRIBE_TTL_SECONDS,
  verifyUnsubscribeToken,
} from "./token";

const NOW = Date.UTC(2026, 0, 15, 12, 0, 0);

beforeEach(() => {
  mocks.env.NEXTAUTH_SECRET = "test-secret";
});

describe("unsubscribe tokens", () => {
  it("round-trips the user id", () => {
    const token = createUnsubscribeToken("user-1", NOW);
    expect(verifyUnsubscribeToken(token, NOW)).toBe("user-1");
  });

  it("rejects an expired token", () => {
    const token = createUnsubscribeToken("user-1", NOW);
    const expiry = NOW + UNSUBSCRIBE_TTL_SECONDS * 1000;
    expect(verifyUnsubscribeToken(token, expiry - 1)).toBe("user-1");
    expect(verifyUnsubscribeToken(token, expiry)).toBeNull();
  });

  it("rejects a tampered payload", () => {
    const [, signature] = createUnsubscribeToken("user-1", NOW).split(".");
    const forged = Buffer.from(
      JSON.stringify({ uid: "user-2", exp: NOW / 1000 + 60 }),
    ).toString("base64url");
    expect(verifyUnsubscribeToken(`${forged}.${signature}`, NOW)).toBeNull();
  });

  it("rejects a tampered signature", () => {
    const token = createUnsubscribeToken("user-1", NOW);
    const last = token.at(-1) === "A" ? "B" : "A";
    expect(verifyUnsubscribeToken(token.slice(0, -1) + last, NOW)).toBeNull();
  });

  it("rejects a token signed with another secret", () => {
    const token = createUnsubscribeToken("user-1", NOW);
    mocks.env.NEXTAUTH_SECRET = "rotated-secret";
    expect(verifyUnsubscribeToken(token, NOW)).toBeNull();
  });

  it("rejects malformed tokens", () => {
    for (const token of [
      null,
      undefined,
      "",
      "abc",
      "a.b.c",
      "x".repeat(600),
    ]) {
      expect(verifyUnsubscribeToken(token, NOW)).toBeNull();
    }
  });
});
