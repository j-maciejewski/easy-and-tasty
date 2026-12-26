#!/usr/bin/env bash
# Playwright against this worktree's own seeded database, port and production build, with quiet output.
#   e2e.sh [playwright args]   run tests, e.g. `e2e.sh bookmarks` or `e2e.sh --grep-invert @advanced`
#   e2e.sh --serve             leave the app running and print its URL
#   e2e.sh --stop              stop that server and drop its database
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
port=$((20000 + $(pwd | cksum | cut -d' ' -f1) % 10000))
db=e2e_$port
url=http://localhost:$port
# placeholders, so tests never reach the real services in .env
export SKIP_ENV_VALIDATION=1 NEXT_TELEMETRY_DISABLED=1 E2E_PORT=$port APP_URL=$url NEXTAUTH_URL=$url \
  NEXTAUTH_SECRET=local-e2e UPLOADTHING_TOKEN=local-e2e SMTP_HOST= \
  DATABASE_URL="postgres://postgres:postgres@localhost:${LOCAL_DB_PORT:-5432}/$db"

quiet() { local out; out=$("$@" 2>&1) || { tail -40 <<<"$out" >&2; exit 1; }; }
psql() { docker compose --env-file /dev/null exec -T db psql -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
stop() {
  fuser -k "$port/tcp" >/dev/null 2>&1 || true
  psql -c "drop database if exists $db with (force)" 2>/dev/null
}

[[ ${1:-} == --stop ]] && { stop; exit; }

quiet scripts/agent/setup.sh
stop
psql -c "create database $db"
quiet bun db:setup

# everything git sees except tests and docs, committed or not
hash=$(git ls-files -co --exclude-standard -- . ':!e2e' ':!docs' ':!*.md' ':!*.test.ts' ':!scripts/agent' \
  | while read -r f; do [[ -f $f ]] && sha1sum "$f"; done | sha1sum)
if [[ ! -f .next/BUILD_ID || $(cat .next/e2e-hash 2>/dev/null) != "$hash $url" ]]; then
  rm -f .next/e2e-hash
  quiet bun run build
  echo "$hash $url" > .next/e2e-hash
fi

if [[ ${1:-} == --serve ]]; then
  setsid bun run start --port "$port" >.next/e2e-server.log 2>&1 </dev/null &
  timeout 30 bash -c "until curl -sfo /dev/null $url; do sleep 0.2; done" || { tail -20 .next/e2e-server.log >&2; exit 1; }
  echo "$url (log: .next/e2e-server.log, stop: scripts/agent/e2e.sh --stop)"
  exit
fi

trap stop EXIT
bunx playwright test --reporter=dot "$@" 2>&1 | { grep -v '^\[WebServer\]' || true; } | tail -80
