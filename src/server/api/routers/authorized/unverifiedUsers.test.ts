import { getTableName } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));

import { staleUnverifiedUsers } from "@/server/api/routers/authorized/unverifiedUsers";
import { users } from "@/server/db/schema";

const column = (name: string) => `"${getTableName(users)}"."${name}"`;

describe("staleUnverifiedUsers", () => {
  it("only matches unverified password viewers created before the cutoff", () => {
    const now = Date.parse("2026-12-19T12:00:00Z");
    const where = staleUnverifiedUsers(30, now);
    if (!where) throw new Error("expected a condition");
    const { sql, params } = new PgDialect().sqlToQuery(where);

    expect(sql).toBe(
      `((${column("emailVerified")} is null and ${column("password")} is not null) and ${column("role")} = $1 and ${column("created_at")} < $2)`,
    );
    expect(params[0]).toBe("viewer");
    expect(params[1]).toBe(new Date("2026-11-19T12:00:00Z").toISOString());
  });
});
