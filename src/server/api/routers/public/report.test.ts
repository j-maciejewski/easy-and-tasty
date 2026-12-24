import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { consumeAll } = vi.hoisted(() => ({ consumeAll: vi.fn() }));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll,
}));

import { createCaller } from "@/server/api/root";

const IP = "192.0.2.1";

const setup = ({ published = true } = {}) => {
  const values = vi.fn();
  const chain = {
    from: () => chain,
    where: () => chain,
    limit: async () => (published ? [{ id: 3 }] : []),
  };
  const { report } = createCaller({
    db: { select: () => chain, insert: () => ({ values }) },
    getSession: async () => null,
    headers: new Headers({ "x-forwarded-for": IP }),
  } as never).public;
  return { report: report.reportRecipe, values };
};

describe("report.reportRecipe", () => {
  beforeEach(() => {
    consumeAll.mockReset();
    consumeAll.mockResolvedValue({ allowed: true });
  });

  it("stores only the trimmed message, the reason and the recipe", async () => {
    const { report, values } = setup();

    await report({
      recipeId: 3,
      message: "  Too much salt ",
      reason: "amount",
      website: "",
    });
    await report({ recipeId: 3, message: "Typo in step 2" });

    expect(values.mock.calls).toEqual([
      [{ recipeId: 3, message: "Too much salt", reason: "amount" }],
      [{ recipeId: 3, message: "Typo in step 2" }],
    ]);
  });

  it.each([
    { message: "   " },
    { message: "x".repeat(501) },
    { message: "Hi", reason: "spam" as never },
  ])("rejects invalid input %#", async (input) => {
    const { report, values } = setup();

    await expect(report({ recipeId: 3, ...input })).rejects.toMatchObject({
      code: "BAD_REQUEST",
    });
    expect(values).not.toHaveBeenCalled();
  });

  it("silently drops reports with the honeypot filled in", async () => {
    const { report, values } = setup();

    await expect(
      report({ recipeId: 3, message: "Buy now", website: "https://spam" }),
    ).resolves.toBeUndefined();
    expect(values).not.toHaveBeenCalled();
  });

  it("rejects unpublished recipes", async () => {
    const { report, values } = setup({ published: false });

    await expect(report({ recipeId: 3, message: "Hi" })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
    expect(values).not.toHaveBeenCalled();
  });

  it("limits each visitor without passing on the raw IP", async () => {
    consumeAll.mockResolvedValue({ allowed: false, retryAfterMs: 60_000 });
    const { report, values } = setup();

    await expect(report({ recipeId: 3, message: "Hi" })).rejects.toMatchObject({
      code: "TOO_MANY_REQUESTS",
    });
    expect(values).not.toHaveBeenCalled();
    const [[[limiter, key]]] = consumeAll.mock.calls[0] as [
      [[{ name: string }, string]],
    ];
    expect(limiter.name).toBe("reportByVisitor");
    expect(key).toMatch(/^[0-9a-f]{64}$/);
  });
});
