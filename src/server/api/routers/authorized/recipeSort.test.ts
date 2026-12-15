import { getTableName } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";

import { getRecipesOrderBy } from "@/server/api/routers/authorized/recipeSort";
import { recipes } from "@/server/db/schema";

const dialect = new PgDialect();
const column = (name: string) => `"${getTableName(recipes)}"."${name}"`;
const toSql = (orderBy: string, orderDir: "asc" | "desc") =>
  dialect.sqlToQuery(getRecipesOrderBy(orderBy, orderDir)).sql;

describe("getRecipesOrderBy", () => {
  it("orders by a recipe column", () => {
    expect(toSql("title", "asc")).toBe(`${column("title")} asc`);
    expect(toSql("title", "desc")).toBe(`${column("title")} desc`);
  });

  it("orders by an aggregate select alias", () => {
    expect(toSql("avg_rating", "desc")).toBe('"avg_rating" DESC');
    expect(toSql("bookmarks_count", "asc")).toBe('"bookmarks_count" ASC');
  });

  it("falls back to createdAt for unknown keys", () => {
    expect(toSql("password", "desc")).toBe(`${column("created_at")} desc`);
    expect(toSql("toString", "asc")).toBe(`${column("created_at")} asc`);
    expect(toSql("", "asc")).toBe(`${column("created_at")} asc`);
  });
});
