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

// drizzle-kit push doesn't create extensions or search configurations, and the schema's
// indexes and search vector need them (production gets them from migrations 0022 and 0057).
export const createSearchSupport = async () => {
  const { conn } = connectLocal();
  try {
    await conn`create extension if not exists pg_trgm`;
    await conn`create extension if not exists unaccent`;
    const [existing] =
      await conn`select 1 from pg_ts_config where cfgname = 'english_unaccent'`;
    if (!existing) {
      await conn`create text search configuration english_unaccent (copy = english)`;
      await conn`alter text search configuration english_unaccent alter mapping for hword, hword_part, word with unaccent, english_stem`;
    }
  } finally {
    await conn.end();
  }
};

export const connectLocal = () => {
  const conn = postgres(localDatabaseUrl(), { max: 1, onnotice: () => {} });
  return { conn, db: drizzle(conn, { schema }) };
};
