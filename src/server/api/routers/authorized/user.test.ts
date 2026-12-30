import type { Session } from "next-auth";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { sendEmail, consumeAll, revalidateContent } = vi.hoisted(() => ({
  sendEmail: vi.fn(),
  revalidateContent: vi.fn(),
  consumeAll: vi.fn(),
}));
vi.mock("@/server/revalidate", () => ({ revalidateContent }));
vi.mock("@/server/auth/email", () => ({
  sendEmail,
  sendVerificationEmail: vi.fn(),
}));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll,
}));

import { createCaller } from "@/server/api/root";

// getTargetUser's `select().from().where()` resolves to these rows
const dbReturning = (rows: unknown[]) => {
  const chain = {
    select: () => chain,
    from: () => chain,
    where: async () => rows,
  };
  return chain;
};

const adminCaller = (rows: unknown[]) =>
  createCaller({
    db: dbReturning(rows),
    getSession: async () =>
      ({
        user: { id: "admin-1", role: "admin" },
        expires: "2999-01-01T00:00:00.000Z",
      }) as Session,
    headers: new Headers(),
  } as never).authorized.user;

const input = { id: "3", subject: "Hi", body: "<script>x</script>" };
const recipient = { id: "3", role: "viewer", email: "someone@example.com" };

describe("authorized.user.sendEmail", () => {
  beforeEach(() => {
    sendEmail.mockReset();
    consumeAll.mockReset().mockResolvedValue({ allowed: true });
  });

  it("sends the escaped body to the user's stored address", async () => {
    await adminCaller([recipient]).sendEmail(input);

    expect(sendEmail).toHaveBeenCalledTimes(1);
    const email = sendEmail.mock.calls[0]?.[0];
    expect(email).toMatchObject({
      type: "custom",
      to: recipient.email,
      subject: "Hi",
    });
    expect(email.html).toContain("&lt;script&gt;x&lt;/script&gt;");
    expect(email.html).not.toContain("<script>");
  });

  it("rejects an unknown user id without sending", async () => {
    await expect(adminCaller([]).sendEmail(input)).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "User not found.",
    });
    expect(consumeAll).not.toHaveBeenCalled();
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("returns the rate-limit message once the admin is over the limit", async () => {
    consumeAll.mockResolvedValue({ allowed: false, retryAfterMs: 90_000 });

    await expect(
      adminCaller([recipient]).sendEmail(input),
    ).rejects.toMatchObject({
      code: "TOO_MANY_REQUESTS",
      message: "Too many attempts. Please try again in 2 minutes.",
    });
    expect(consumeAll).toHaveBeenCalledWith([
      [expect.objectContaining({ limit: 20 }), "admin-1"],
    ]);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("rejects a body over the limit before touching the database", async () => {
    await expect(
      adminCaller([recipient]).sendEmail({ ...input, body: "x".repeat(5001) }),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(sendEmail).not.toHaveBeenCalled();
  });
});

describe("changing roles and deleting accounts", () => {
  const as = (actorRole: string, target: { id: string; role: string }) => {
    const update = vi.fn(() => ({ set: () => ({ where: async () => [] }) }));
    const chain = {
      select: () => chain,
      from: () => chain,
      where: async () => [target],
      update,
      insert: () => ({ values: async () => [] }),
      transaction: (run: (tx: unknown) => unknown) => run(chain),
      delete: () => ({ where: async () => [] }),
      selectDistinct: () => ({
        from: () => ({
          innerJoin: () => ({ where: async () => [{ slug: "rated" }] }),
        }),
      }),
    };
    const caller = createCaller({
      db: chain,
      getSession: async () =>
        ({
          user: { id: "actor", role: actorRole },
          expires: "2999-01-01T00:00:00.000Z",
        }) as Session,
      headers: new Headers(),
    } as never).authorized.user;
    return { caller, update };
  };
  const forbidden = { code: "FORBIDDEN" };

  it.each([
    ["admin", "viewer", "editor", true],
    ["admin", "editor", "viewer", true],
    ["admin", "editor", "admin", false],
    ["admin", "admin", "viewer", false],
    ["admin", "owner", "viewer", false],
    ["owner", "viewer", "admin", true],
    ["owner", "admin", "editor", true],
    ["owner", "owner", "admin", false],
  ] as const)("%s changing %s to %s: %s", async (actor, from, to, allowed) => {
    const { caller, update } = as(actor, { id: "2", role: from });
    const change = caller.setUserRole({ id: "2", role: to });

    if (allowed) await change;
    else await expect(change).rejects.toMatchObject(forbidden);
    expect(update).toHaveBeenCalledTimes(allowed ? 1 : 0);
  });

  it("never grants the owner role", async () => {
    const { caller } = as("owner", { id: "2", role: "admin" });

    await expect(
      caller.setUserRole({ id: "2", role: "owner" as never }),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("refuses to demote or delete yourself", async () => {
    const { caller } = as("owner", { id: "actor", role: "owner" });

    await expect(
      caller.setUserRole({ id: "actor", role: "editor" }),
    ).rejects.toMatchObject(forbidden);
    await expect(caller.deleteUser("actor")).rejects.toMatchObject(forbidden);
  });

  it("expires the cached ratings and comments of a deleted account", async () => {
    const { caller } = as("owner", { id: "2", role: "viewer" });

    await caller.deleteUser("2");

    expect(revalidateContent).toHaveBeenCalledWith(
      "recipes",
      "recipe:rated",
      "comments",
    );
  });
});
