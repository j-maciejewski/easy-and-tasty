import { drizzle } from "drizzle-orm/pg-proxy";
import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));
vi.mock("@/server/revalidate", () => ({ revalidateContent: vi.fn() }));

import { createCaller } from "@/server/api/root";

const addMenu = (existingRecipes: number) => {
  const db = drizzle(async (sql) => {
    if (sql.startsWith("insert")) return { rows: [[1]] };
    return { rows: Array.from({ length: existingRecipes }, (_, id) => [id]) };
  });
  // The proxy driver has no transactions.
  db.transaction = ((run: (tx: typeof db) => unknown) => run(db)) as never;

  return createCaller({
    db,
    getSession: async () => ({ user: { id: "e1", role: "editor" } }),
    headers: new Headers(),
  } as never).authorized.menu.addMenu({
    title: "Sunday lunch",
    slug: "sunday-lunch",
    image: "",
    description: "Slow food.",
    recipes: [
      { id: 1, course: "main" },
      { id: 2, course: "dessert" },
    ],
    published: false,
  });
};

it("tells the editor when a recipe on the menu was deleted meanwhile", async () => {
  await expect(addMenu(1)).rejects.toMatchObject({ code: "CONFLICT" });
  await expect(addMenu(2)).resolves.toEqual({ id: 1 });
});
