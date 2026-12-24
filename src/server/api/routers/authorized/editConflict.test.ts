import { drizzle } from "drizzle-orm/pg-proxy";
import type { Session } from "next-auth";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));
vi.mock("@/server/revalidate", () => ({ revalidateContent: vi.fn() }));

import { createCaller } from "@/server/api/root";

/** `exists`: the row is there; `matches`: the guarded update finds it. */
const setup = ({ exists, matches }: { exists: boolean; matches: boolean }) => {
  const queries: { sql: string; params: unknown[] }[] = [];
  const db = drizzle(async (sql, params) => {
    queries.push({ sql, params });
    if (sql.startsWith("update")) return { rows: matches ? [[1]] : [] };
    if (!sql.startsWith("select")) return { rows: [] };
    if (sql.includes("json_agg")) return { rows: [[1, [1], [1]]] };
    return { rows: exists ? [["soup", null]] : [] };
  });
  // The proxy driver has no transactions.
  db.transaction = ((run: (tx: typeof db) => unknown) => run(db)) as never;

  const caller = createCaller({
    db,
    getSession: async () =>
      ({
        user: { id: "editor-1", role: "editor" },
        expires: "2999-01-01T00:00:00.000Z",
      }) as Session,
    headers: new Headers(),
  } as never);

  return {
    caller,
    getUpdate: () => queries.find(({ sql }) => sql.startsWith("update")),
  };
};

const loadedAt = new Date("2026-12-01T10:00:00.123Z");

const recipe = {
  id: 1,
  title: "Tomato soup",
  image: "https://example.com/soup.png",
  description: "A quick tomato soup.",
  content: "### Ingredients:\n- tomatoes\n\n### Steps:\n1. Simmer.",
  categories: [1],
  cuisines: [1],
  difficulty: "easy" as const,
  diets: [],
  time: 10,
  prepTime: 5,
  cookTime: 5,
  servings: 2,
  published: true,
};

const article = {
  id: 1,
  title: "About soup",
  slug: "about-soup",
  image: "https://example.com/soup.png",
  description: "Everything about soup.",
  sections: [{ id: "a", type: "markdown" as const, content: "Soup." }],
  published: true,
};

it("editRecipe leaves the budget alone unless it is sent", async () => {
  const { caller, getUpdate } = setup({ exists: true, matches: true });
  await caller.authorized.recipe.editRecipe({ ...recipe, updatedAt: null });
  expect(getUpdate()?.sql).not.toContain('"budget"');

  const cleared = setup({ exists: true, matches: true });
  await cleared.caller.authorized.recipe.editRecipe({
    ...recipe,
    budget: null,
    updatedAt: null,
  });
  expect(cleared.getUpdate()?.sql).toContain('"budget"');
});
const menu = {
  id: 1,
  title: "Soup night",
  slug: "soup-night",
  image: "https://example.com/soup.png",
  description: "Two soups and bread.",
  recipes: [{ id: 1, course: "starter" as const }],
  published: true,
};

type Caller = ReturnType<typeof setup>["caller"];

describe.each([
  {
    name: "editRecipe",
    edit: (caller: Caller, updatedAt: Date | null) =>
      caller.authorized.recipe.editRecipe({ ...recipe, updatedAt }),
  },
  {
    name: "editArticle",
    edit: (caller: Caller, updatedAt: Date | null) =>
      caller.authorized.article.editArticle({ ...article, updatedAt }),
  },
  {
    name: "editMenu",
    edit: (caller: Caller, updatedAt: Date | null) =>
      caller.authorized.menu.editMenu({ ...menu, updatedAt }),
  },
])("$name", ({ edit }) => {
  it("returns the version the next save must send", async () => {
    const { caller, getUpdate } = setup({ exists: true, matches: true });

    const { updatedAt } = await edit(caller, loadedAt);

    expect(getUpdate()?.params).toContain(updatedAt.toISOString());
  });

  it("compares versions at millisecond precision", async () => {
    const { caller, getUpdate } = setup({ exists: true, matches: true });

    await edit(caller, loadedAt);

    expect(getUpdate()?.sql).toContain("date_trunc('milliseconds'");
    expect(getUpdate()?.params).toContain(loadedAt.toISOString());
  });

  it("matches a never-edited row on a null version", async () => {
    const { caller, getUpdate } = setup({ exists: true, matches: true });

    await edit(caller, null);

    expect(getUpdate()?.sql).toMatch(/"updatedAt" is null/);
  });

  it("rejects a save based on an older version", async () => {
    const { caller } = setup({ exists: true, matches: false });

    await expect(edit(caller, loadedAt)).rejects.toMatchObject({
      code: "CONFLICT",
    });
  });

  it("reports a row deleted meanwhile", async () => {
    const { caller } = setup({ exists: false, matches: false });

    await expect(edit(caller, loadedAt)).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});

it("editRecipe rejects prep and cook times longer than the total", async () => {
  const { caller, getUpdate } = setup({ exists: true, matches: true });

  await expect(
    caller.authorized.recipe.editRecipe({
      ...recipe,
      cookTime: 6,
      updatedAt: loadedAt,
    }),
  ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  expect(getUpdate()).toBeUndefined();
});

it.each(["publishRecipe", "unpublishRecipe"] as const)(
  "%s changes the version",
  async (action) => {
    const { caller, getUpdate } = setup({ exists: true, matches: true });

    await caller.authorized.recipe[action](1);

    expect(getUpdate()?.sql).toMatch(/set .*"updatedAt" = /);
  },
);
