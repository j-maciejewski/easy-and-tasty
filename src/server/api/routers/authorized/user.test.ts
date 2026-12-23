import type { Session } from "next-auth";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { sendEmail, consumeAll } = vi.hoisted(() => ({
  sendEmail: vi.fn(),
  consumeAll: vi.fn(),
}));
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

describe("last admin guard", () => {
  // The target lookup resolves at `where`, the guard's locked admin list at `for`
  const removing = (target: { id: string; role: string }, admins: string[]) => {
    const update = vi.fn(() => ({ set: () => ({ where: async () => [] }) }));
    const chain = {
      select: () => chain,
      from: () => chain,
      where: () =>
        Object.assign(Promise.resolve([target]), {
          for: async () => admins.map((id) => ({ id })),
        }),
      update,
      insert: () => ({ values: async () => [] }),
      transaction: (run: (tx: unknown) => unknown) => run(chain),
    };
    const caller = createCaller({
      db: chain,
      getSession: async () =>
        ({
          user: { id: "admin-1", role: "admin" },
          expires: "2999-01-01T00:00:00.000Z",
        }) as Session,
      headers: new Headers(),
    } as never).authorized.user;
    return { caller, update };
  };
  const lastAdmin = { code: "BAD_REQUEST" };

  it("refuses to demote or delete the only admin left", async () => {
    const { caller, update } = removing({ id: "2", role: "admin" }, ["2"]);

    for (const role of ["editor", "viewer"] as const)
      await expect(caller.setUserRole({ id: "2", role })).rejects.toMatchObject(
        lastAdmin,
      );
    await expect(caller.deleteUser("2")).rejects.toMatchObject(lastAdmin);
    expect(update).not.toHaveBeenCalled();
  });

  it("demotes an admin while another remains", async () => {
    const { caller, update } = removing({ id: "2", role: "admin" }, [
      "admin-1",
      "2",
    ]);

    await caller.setUserRole({ id: "2", role: "editor" });
    expect(update).toHaveBeenCalledOnce();
  });

  it("doesn't count editors as admins", async () => {
    const { caller, update } = removing({ id: "2", role: "editor" }, []);

    await caller.setUserRole({ id: "2", role: "viewer" });
    expect(update).toHaveBeenCalledOnce();
  });

  it("refuses to demote or delete yourself", async () => {
    const { caller } = removing({ id: "admin-1", role: "admin" }, [
      "admin-1",
      "2",
    ]);

    await expect(
      caller.setUserRole({ id: "admin-1", role: "editor" }),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.deleteUser("admin-1")).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
  });
});
