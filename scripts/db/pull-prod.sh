#!/usr/bin/env bash
# Copies published content (recipes, categories, cuisines, articles, menus,
# SEO and site config) from production into the local Docker database. Users, auth
# tables, comments, ratings, bookmarks, collections, reports and tracking events
# are never copied. The local tables are truncated with CASCADE first, which also
# deletes local comments, ratings, bookmarks and reports (they reference the
# replaced recipes) and so empties local collections.
# Reads production only; pg_dump and psql run inside the db container, so the
# dump matches its Postgres 16 and no host client tools are needed.
set -euo pipefail

: "${PROD_DATABASE_URL:?Set PROD_DATABASE_URL to the production connection string (the direct Neon host, not the pooler)}"

tables=(category cuisine recipe recipe_category recipe_cuisine recipe_ingredient article menu menu_recipe seo config)

dump_args=()
truncate_list=()
for table in "${tables[@]}"; do
  dump_args+=(--table "public.\"easy-and-tasty_${table}\"")
  truncate_list+=("\"easy-and-tasty_${table}\"")
done

dump=$(mktemp)
trap 'rm -f "$dump"' EXIT

export PROD_DATABASE_URL
# Passed via the environment, not argv, so the URL stays out of `ps`.
docker compose exec -T -e PROD_DATABASE_URL db sh -c 'exec pg_dump "$PROD_DATABASE_URL" "$@"' sh \
  --data-only --no-owner --no-privileges "${dump_args[@]}" >"$dump"

{
  echo "TRUNCATE $(IFS=,; echo "${truncate_list[*]}") RESTART IDENTITY CASCADE;"
  cat "$dump"
} | docker compose exec -T db psql -U postgres -d easy_and_tasty \
  --quiet --single-transaction -v ON_ERROR_STOP=1 --output /dev/null

echo "Copied ${tables[*]} from production"
