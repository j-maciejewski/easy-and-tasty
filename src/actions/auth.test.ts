import { beforeEach, expect, it, vi } from "vitest";

const { tx, transaction, consumeToken, update } = vi.hoisted(() => {
  const update = vi.fn();
  const tx = {
    update: () => ({ set: () => ({ where: update }) }),
  };
  return {
    tx,
    update,
    transaction: vi.fn((run: (tx: object) => unknown) => run(tx)),
    consumeToken: vi.fn(),
  };
});

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
// No `update` outside a transaction, so writing past it fails these tests
vi.mock("@/server/db", () => ({ db: { transaction } }));
vi.mock("@/server/auth/email", () => ({}));
vi.mock("@/server/auth/tokens", () => ({ consumeToken }));

import { redirect } from "next/navigation";

import { resetPassword, verifyEmail } from "./auth";

const form = new FormData();
form.set("token", "t");
form.set("password", "Test1234.");

const cases = [
  { name: "resetPassword", action: resetPassword, purpose: "reset-password" },
  { name: "verifyEmail", action: verifyEmail, purpose: "verify-email" },
];

beforeEach(() => {
  vi.clearAllMocks();
  consumeToken.mockResolvedValue("a@b.c");
  update.mockResolvedValue(undefined);
});

it.each(cases)(
  "$name uses the token and updates the user in one transaction",
  async ({ action, purpose }) => {
    await action(undefined, form);

    expect(transaction).toHaveBeenCalledOnce();
    expect(consumeToken).toHaveBeenCalledWith(tx, purpose, "t");
    expect(update).toHaveBeenCalledOnce();
    expect(redirect).toHaveBeenCalledOnce();
  },
);

it.each(cases)("$name rolls back when the update fails", async ({ action }) => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  update.mockRejectedValue(new Error("connection lost"));

  const state = await action(undefined, form);

  await expect(transaction.mock.results[0]?.value).rejects.toThrow();
  expect(state?.errors?._form).toHaveLength(1);
  expect(redirect).not.toHaveBeenCalled();
});
