import { attachDatabasePool } from "@vercel/functions";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env } from "@/env";

import * as schema from "./schema";

/**
 * Cache the database connection in development. This avoids creating a new connection on every HMR
 * update.
 */
const globalForDb = globalThis as unknown as {
  conn: postgres.Sql | undefined;
};

// Low per-instance cap: each serverless instance holds its own pool.
const conn =
  globalForDb.conn ??
  postgres(env.DATABASE_URL, {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: env.DATABASE_PREPARE,
  });
if (env.NODE_ENV !== "production") globalForDb.conn = conn;
// Vercel suspends idle functions with sockets still open; a resumed instance
// would hang or fail on those dead connections. This closes them first.
attachDatabasePool(conn);

export const db = drizzle(conn, { schema });
