import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

type Row = { identifier: string; token: string; expires: Date };
const rows: Row[] = [];

// Fake of the only query consumeToken issues: delete(...).where(...).returning()
vi.mock("drizzle-orm", async (orig) => ({
  ...(await orig<typeof import("drizzle-orm")>()),
  eq: (_c: unknown, v: string) => (r: Row) => r.token === v,
  like: (_c: unknown, v: string) => (r: Row) =>
    r.identifier.startsWith(v.replace("%", "")),
  and:
    (...fns: ((r: Row) => boolean)[]) =>
    (r: Row) =>
      fns.every((f) => f(r)),
}));
vi.mock("@/server/db", () => ({ db: {} }));

import { createHash } from "node:crypto";

import { consumeToken } from "@/server/auth/tokens";

const tx = {
  delete: () => ({
    where: (match: (r: Row) => boolean) => ({
      returning: async () => {
        const i = rows.findIndex(match);
        return i < 0 ? [] : rows.splice(i, 1);
      },
    }),
  }),
} as never;

const seed = (token: string, expires: Date, purpose = "reset-password") =>
  rows.push({
    identifier: `${purpose}:a@b.c`,
    token: createHash("sha256").update(token).digest("hex"),
    expires,
  });

describe("consumeToken", () => {
  beforeEach(() => {
    rows.length = 0;
  });

  it("returns the email once, then rejects reuse", async () => {
    seed("t", new Date(Date.now() + 60_000));
    expect(await consumeToken(tx, "reset-password", "t")).toBe("a@b.c");
    expect(await consumeToken(tx, "reset-password", "t")).toBeNull();
  });

  it("rejects an expired token", async () => {
    seed("t", new Date(Date.now() - 1));
    expect(await consumeToken(tx, "reset-password", "t")).toBeNull();
  });

  it("rejects a token issued for another purpose", async () => {
    seed("t", new Date(Date.now() + 60_000), "verify-email");
    expect(await consumeToken(tx, "reset-password", "t")).toBeNull();
  });
});
