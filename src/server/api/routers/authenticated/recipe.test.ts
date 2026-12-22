import type { Session } from "next-auth";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { consumeAll, revalidateRecipeRating } = vi.hoisted(() => ({
  consumeAll: vi.fn(),
  revalidateRecipeRating: vi.fn(),
}));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll,
}));
vi.mock("@/server/revalidate", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  revalidateRecipeRating,
}));

import { createCaller } from "@/server/api/root";

/** A caller whose rating writes report `written` rows */
const recipeCaller = (written: { id: number }[]) => {
  const chain = {
    select: () => chain,
    from: () => chain,
    where: () => chain,
    limit: async () => [{ id: 1 }],
    insert: () => chain,
    values: () => chain,
    onConflictDoUpdate: () => chain,
    delete: () => chain,
    returning: async () => written,
    query: { recipes: { findFirst: async () => ({ slug: "soup" }) } },
  };
  return createCaller({
    db: chain,
    getSession: async () =>
      ({
        user: { id: "u1", role: "viewer" },
        expires: "2999-01-01T00:00:00.000Z",
      }) as Session,
    headers: new Headers(),
  } as never).authenticated.recipe;
};

describe("rating a recipe", () => {
  beforeEach(() => {
    consumeAll.mockReset().mockResolvedValue({ allowed: true });
    revalidateRecipeRating.mockReset();
  });

  it("expires the recipe only when the score changed", async () => {
    await recipeCaller([]).rateRecipe({ recipeId: 1, score: 5 });
    await recipeCaller([]).unrateRecipe(1);
    expect(revalidateRecipeRating).not.toHaveBeenCalled();

    await recipeCaller([{ id: 1 }]).rateRecipe({ recipeId: 1, score: 5 });
    await recipeCaller([{ id: 1 }]).unrateRecipe(1);
    expect(revalidateRecipeRating).toHaveBeenCalledTimes(2);
  });

  it("refuses once the user is over the limit", async () => {
    consumeAll.mockResolvedValue({ allowed: false, retryAfterMs: 1000 });

    await expect(
      recipeCaller([{ id: 1 }]).rateRecipe({ recipeId: 1, score: 5 }),
    ).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    expect(revalidateRecipeRating).not.toHaveBeenCalled();
  });
});
