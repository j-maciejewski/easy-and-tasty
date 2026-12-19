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

const editorCaller = (rows: unknown[]) =>
  createCaller({
    db: dbReturning(rows),
    getSession: async () =>
      ({
        user: { id: "editor-1", role: "editor" },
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
    await editorCaller([recipient]).sendEmail(input);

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
    await expect(editorCaller([]).sendEmail(input)).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: "User not found.",
    });
    expect(consumeAll).not.toHaveBeenCalled();
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("returns the rate-limit message once the editor is over the limit", async () => {
    consumeAll.mockResolvedValue({ allowed: false, retryAfterMs: 90_000 });

    await expect(
      editorCaller([recipient]).sendEmail(input),
    ).rejects.toMatchObject({
      code: "TOO_MANY_REQUESTS",
      message: "Too many attempts. Please try again in 2 minutes.",
    });
    expect(consumeAll).toHaveBeenCalledWith([
      [expect.objectContaining({ limit: 20 }), "editor-1"],
    ]);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("rejects a body over the limit before touching the database", async () => {
    await expect(
      editorCaller([recipient]).sendEmail({ ...input, body: "x".repeat(5001) }),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(sendEmail).not.toHaveBeenCalled();
  });
});
