import type { Session } from "next-auth";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { appRouter, createCaller } from "@/server/api/root";

// Every query builder chain on it ends in a rejection.
const db: unknown = new Proxy(() => {}, {
  get: (_, key) =>
    key === "then"
      ? (_resolve: unknown, reject: (error: Error) => void) =>
          reject(new Error("no database"))
      : db,
  apply: () => db,
});

const caller = (session: Session | null) =>
  createCaller({
    db,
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

const ADMIN_ONLY =
  /^authorized\.(audit|email|navigation|newsletter|seo|user)\.(?!getCurrentUser$)/;

const OWNER_ONLY =
  /^authorized\.(newsletter\.send|user\.(deleteUser|deleteStaleUnverified)$)/;

// Auth middleware runs before input parsing, so no input is needed.
const paths = Object.keys(appRouter._def.procedures).filter((p) =>
  p.startsWith("authorized."),
);

// The newsletter uses the global db, not the one in the context
const callable = paths.filter(
  (path) => !path.startsWith("authorized.newsletter."),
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
      call(caller(sessionWithRole("viewer")), path),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it.each(paths.filter((path) => ADMIN_ONLY.test(path)))(
    "%s rejects editors",
    async (path) => {
      await expect(
        call(caller(sessionWithRole("editor")), path),
      ).rejects.toMatchObject({ code: "FORBIDDEN" });
    },
  );

  // Past the role check these fail on the missing input or the database instead.
  it.each(paths.filter((path) => !ADMIN_ONLY.test(path)))(
    "%s lets editors in",
    async (path) => {
      const error: unknown = await call(
        caller(sessionWithRole("editor")),
        path,
      ).catch((e) => e);
      expect(error).not.toMatchObject({ code: "FORBIDDEN" });
    },
  );

  it.each(paths.filter((path) => OWNER_ONLY.test(path)))(
    "%s rejects admins",
    async (path) => {
      await expect(
        call(caller(sessionWithRole("admin")), path),
      ).rejects.toMatchObject({ code: "FORBIDDEN" });
    },
  );

  it.each(
    callable.filter((path) => ADMIN_ONLY.test(path) && !OWNER_ONLY.test(path)),
  )("%s lets admins in", async (path) => {
    const error: unknown = await call(
      caller(sessionWithRole("admin")),
      path,
    ).catch((e) => e);
    expect(error).not.toMatchObject({ code: "FORBIDDEN" });
  });

  it.each(callable)("%s lets the owner in", async (path) => {
    const error: unknown = await call(
      caller(sessionWithRole("owner")),
      path,
    ).catch((e) => e);
    expect(error).not.toMatchObject({ code: "FORBIDDEN" });
  });
});
