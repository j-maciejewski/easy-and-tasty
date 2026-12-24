import { beforeEach, expect, it, vi } from "vitest";

const { limitLogin, findFirst } = vi.hoisted(() => ({
  limitLogin: vi.fn(),
  findFirst: vi.fn(),
}));

vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/server/auth/adapter", () => ({ createAuthAdapter: () => ({}) }));
vi.mock("@/server/auth/authRateLimits", () => ({
  getClientIp: () => null,
  limitLogin,
}));
vi.mock("@/server/db", () => ({ db: { query: { users: { findFirst } } } }));

import { authOptions } from "./auth";

const logIn = () =>
  (
    authOptions.providers.at(-1)!.options as {
      authorize: (credentials: object) => Promise<unknown>;
    }
  ).authorize({ email: "a@b.c", password: "wrong" });

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  limitLogin.mockResolvedValue({ allowed: true });
});

it("never tells the browser what went wrong in the database", async () => {
  const failure = new Error("Failed query: select … params: a@b.c");

  limitLogin.mockRejectedValueOnce(failure);
  await expect(logIn()).rejects.toThrow(/^LoginFailed$/);

  findFirst.mockRejectedValueOnce(failure);
  await expect(logIn()).rejects.toThrow(/^LoginFailed$/);
});

it("still says when there were too many attempts", async () => {
  limitLogin.mockResolvedValue({ allowed: false, retryAfterMs: 1 });
  await expect(logIn()).rejects.toThrow(/^TooManyAttempts$/);
});
