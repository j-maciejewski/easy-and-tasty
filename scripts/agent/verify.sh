#!/usr/bin/env bash
# CI's checks with quiet output: "ok <step>" or the failure's last 40 lines. --build adds `next build`.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
export SKIP_ENV_VALIDATION=1 NEXT_TELEMETRY_DISABLED=1 APP_URL=${APP_URL:-http://localhost:3000}
steps=(typecheck lint test knip)
[[ ${1:-} == --build ]] && steps+=(build)
fail=0
for s in "${steps[@]}"; do
  if out=$(bun run "$s" 2>&1); then echo "ok $s"; else echo "FAIL $s:"; tail -40 <<<"$out"; fail=1; fi
done
exit $fail
