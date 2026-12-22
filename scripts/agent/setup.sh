#!/usr/bin/env bash
# One-call setup for a fresh checkout or worktree: deps, .env, the shared local Docker DB, schema + seed.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
url="postgres://postgres:postgres@localhost:${LOCAL_DB_PORT:-5432}/easy_and_tasty"

if [[ ! -d node_modules || bun.lock -nt node_modules ]]; then
  bun install --frozen-lockfile 2>&1 | tail -2
fi
if [[ ! -f .env && -f $main/.env ]]; then cp "$main/.env" .env && echo ".env copied from the main checkout"; fi

# compose's fixed project name means every worktree shares one container and volume
# --env-file /dev/null: compose would parse the app's .env, which isn't in its format
dc() { docker compose --env-file /dev/null "$@"; }
out=$(dc up -d --wait 2>&1) || { tail -5 <<<"$out" >&2; echo "docker compose up failed: is Docker running?" >&2; exit 1; }
tables=$(dc exec -T db psql -U postgres -d easy_and_tasty -Atc \
  "select count(*) from information_schema.tables where table_name like 'easy-and-tasty_%'")
if [[ $tables == 0 ]]; then
  DATABASE_URL=$url bun db:setup 2>&1 | tail -2
else
  # an existing DB may predate migrations merged since; this applies only the missing ones
  # drizzle-kit exits 1 without printing the Postgres error, so point at the usual cause
  out=$(DATABASE_URL=$url bun db:migrate 2>&1) || { tail -1 <<<"$out" >&2
    echo "db:migrate failed. The shared DB probably has a change from another branch that isn't in drizzle.__drizzle_migrations; compare it with drizzle/, or run \`bun db:reset\` (wipes local data)." >&2; exit 1; }
fi
echo "ready (db: $url)"
