import { drizzle } from "drizzle-orm/pg-proxy";
import { beforeEach, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { createCaller } from "@/server/api/root";

let query = { sql: "", params: [] as unknown[] };
const { getArticlesForSection } = createCaller({
  db: drizzle(async (sql, params) => {
    query = { sql, params };
    return { rows: [] };
  }),
  getSession: async () => null,
  headers: new Headers(),
} as never).public.article;

beforeEach(() => {
  query = { sql: "", params: [] };
});

it("shows every hand-picked article in the picked order", async () => {
  await getArticlesForSection({
    mode: "specific",
    articleIds: [9, 2, 7],
    limit: 1,
  });

  expect(query.sql).toMatch(/order by array_position\(ARRAY\[/);
  expect(query.sql).not.toContain("limit");
  // The filter's ids, then the sort's
  expect(query.params).toEqual([9, 2, 7, 9, 2, 7]);
});

it("limits the newest articles", async () => {
  await getArticlesForSection({ mode: "most_recent", limit: 4 });

  expect(query.sql).toMatch(/order by .*"publishedAt" desc limit/);
  expect(query.params).toEqual([4]);
});
