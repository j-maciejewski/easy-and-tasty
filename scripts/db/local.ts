import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/server/db/schema";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

// These scripts write to the database, so never let them run against a hosted one.
export const localDatabaseUrl = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  const { hostname } = new URL(url);
  if (!LOCAL_HOSTS.has(hostname)) {
    throw new Error(
      `Refusing to run against ${hostname}: DATABASE_URL must point at the local database (see README)`,
    );
  }

  return url;
};

export const connectLocal = () => {
  const conn = postgres(localDatabaseUrl(), { max: 1, onnotice: () => {} });
  return { conn, db: drizzle(conn, { schema }) };
};
