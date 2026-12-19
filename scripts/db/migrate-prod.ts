// Applies pending migrations to production during the Vercel build (vercel.json
// buildCommand), so a failure fails the deploy and the old one stays live.
// --check reports what would run; --baseline records every migration in drizzle/
// as applied without running it (one-time repair, see docs/ci-and-deploys.md).
import { readFileSync } from "node:fs";
import { readMigrationFiles } from "drizzle-orm/migrator";
import postgres from "postgres";

import { planMigrations } from "@/server/db/migrationPlan";

const check = process.argv.includes("--check");
const baseline = process.argv.includes("--baseline");

// Preview deployments may point at the production database: only production migrates.
if (!check && !baseline && process.env.VERCEL_ENV !== "production") {
  console.log("Not a production build: skipping migrations.");
  process.exit(0);
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

const { entries } = JSON.parse(
  readFileSync("drizzle/meta/_journal.json", "utf8"),
) as { entries: { tag: string }[] };
const local = readMigrationFiles({ migrationsFolder: "drizzle" }).map(
  (m, i) => ({ ...m, tag: entries[i]?.tag ?? String(m.folderMillis) }),
);

// One connection and a transaction-scoped lock: works through a pgbouncer pooler,
// and concurrent production builds wait here, then find nothing left to apply.
const conn = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
try {
  await conn.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(hashtext('easy-and-tasty:migrate'))`;
    const [{ exists }] = await tx<[{ exists: boolean }]>`
      select to_regclass('drizzle.__drizzle_migrations') is not null as exists`;
    const applied = exists
      ? await tx<{ hash: string; created_at: string }[]>`
          select hash, created_at from drizzle.__drizzle_migrations`
      : [];

    if (baseline) {
      const recorded = new Set(applied.map((m) => Number(m.created_at)));
      const missing = local.filter((m) => !recorded.has(m.folderMillis));
      await tx`create schema if not exists drizzle`;
      await tx`create table if not exists drizzle.__drizzle_migrations (id serial primary key, hash text not null, created_at bigint)`;
      for (const m of missing) {
        await tx`insert into drizzle.__drizzle_migrations (hash, created_at) values (${m.hash}, ${m.folderMillis})`;
      }
      console.log(`Recorded ${missing.length} migration(s) as applied.`);
      return;
    }

    const pending = planMigrations(local, applied);
    if (pending.length === 0) {
      console.log("No pending migrations.");
      return;
    }
    if (check) {
      console.log(`Pending: ${pending.map((m) => m.tag).join(", ")}`);
      return;
    }
    for (const m of pending) {
      console.log(`Applying ${m.tag}`);
      for (const statement of m.sql) await tx.unsafe(statement);
      await tx`insert into drizzle.__drizzle_migrations (hash, created_at) values (${m.hash}, ${m.folderMillis})`;
    }
  });
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await conn.end();
}
