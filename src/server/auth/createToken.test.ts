import { drizzle } from "drizzle-orm/pg-proxy";
import { expect, it, vi } from "vitest";

const { queries } = vi.hoisted(() => ({ queries: [] as string[] }));

vi.mock("server-only", () => ({}));
vi.mock("@/server/db", () => {
  const db = drizzle(async (sql) => {
    queries.push(sql);
    return { rows: [] };
  });
  // The proxy driver has no transactions.
  db.transaction = ((run: (tx: typeof db) => unknown) => run(db)) as never;
  return { db };
});

import { createToken } from "./tokens";

it("locks the address before looking for an earlier token, so parallel requests can't each issue one", async () => {
  await expect(createToken("reset-password", "a@b.c")).resolves.toMatch(
    /^[0-9a-f]{64}$/,
  );
  expect(queries[0]).toContain("pg_advisory_xact_lock");
  expect(queries[1]).toMatch(/^select/);
});
