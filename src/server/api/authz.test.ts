import type { Session } from "next-auth";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { appRouter, createCaller } from "@/server/api/root";

const caller = (session: Session | null) =>
  createCaller({
    db: {},
    getSession: async () => session,
    headers: new Headers(),
  } as never);

const sessionWithRole = (role: string) =>
  ({
    user: { id: "u1", role },
    expires: "2999-01-01T00:00:00.000Z",
  }) as Session;

type Fn = (input?: unknown) => Promise<unknown>;
const call = (c: ReturnType<typeof caller>, path: string) =>
  (
    path
      .split(".")
      .reduce((node, key) => (node as never)[key], c as unknown) as Fn
  )();

// Auth middleware runs before input parsing, so no input is needed.
const paths = Object.keys(appRouter._def.procedures).filter((p) =>
  p.startsWith("authorized."),
);

describe("authorized procedures", () => {
  it("finds procedures to test", () => {
    expect(paths.length).toBeGreaterThan(10);
  });

  it.each(paths)("%s rejects anonymous callers", async (path) => {
    await expect(call(caller(null), path)).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    });
  });

  it.each(paths)("%s rejects non-editors", async (path) => {
    await expect(
      call(caller(sessionWithRole("user")), path),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it.each(["editor", "admin"])("lets an %s in", async (role) => {
    await expect(
      call(caller(sessionWithRole(role)), "authorized.email.getTemplates"),
    ).resolves.toBeTruthy();
  });
});
