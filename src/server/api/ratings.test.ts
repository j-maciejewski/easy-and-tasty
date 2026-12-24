import { PgDialect } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/pg-proxy";
import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));

import { recipes } from "@/server/db/schema";

import { subqueryRatings } from "./helpers";

// Drizzle prints bare column names in single-table selects, where "id" would be the rating's own
it("counts the recipe's ratings in a select without joins", () => {
  const query = drizzle(async () => ({ rows: [] }))
    .select(subqueryRatings)
    .from(recipes);

  expect(
    new PgDialect()
      .sqlToQuery(query.getSQL())
      .sql.match(/= "easy-and-tasty_recipe"\."id"/g),
  ).toHaveLength(2);
});
