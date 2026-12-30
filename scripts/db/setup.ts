import { spawnSync } from "node:child_process";
import { readMigrationFiles } from "drizzle-orm/migrator";

import { connectLocal, createSearchSupport, localDatabaseUrl } from "./local";
import { seed } from "./seed";

localDatabaseUrl();
await createSearchSupport();

// The committed migrations don't replay on an empty database (0000 alters tables
// that were first created with db:push), so create the schema from schema.ts.
const push = spawnSync("bunx", ["drizzle-kit", "push", "--force"], {
  env: { ...process.env, SKIP_ENV_VALIDATION: "1" },
  stdio: "inherit",
});
if (push.status !== 0) process.exit(push.status ?? 1);

// Record every existing migration as applied, so `bun db:migrate` only runs ones
// generated after this point, the same way it does in production.
const { conn } = connectLocal();
try {
  // From migration 0029: schema.ts can't declare them, and the daily refresh fails without them
  await conn`create unique index if not exists recipe_view_stats_recipe_idx on "easy-and-tasty_recipe_view_stats" (recipe_id)`;
  await conn`create unique index if not exists recipe_co_views_pair_idx on "easy-and-tasty_recipe_co_views" (recipe_id, other_recipe_id)`;
  await conn`create schema if not exists drizzle`;
  await conn`create table if not exists drizzle.__drizzle_migrations (id serial primary key, hash text not null, created_at bigint)`;
  const [{ count }] = await conn<
    [{ count: number }]
  >`select count(*)::int as count from drizzle.__drizzle_migrations`;
  if (count === 0) {
    for (const migration of readMigrationFiles({
      migrationsFolder: "drizzle",
    })) {
      await conn`insert into drizzle.__drizzle_migrations (hash, created_at) values (${migration.hash}, ${migration.folderMillis})`;
    }
  }
} finally {
  await conn.end();
}

await seed();
