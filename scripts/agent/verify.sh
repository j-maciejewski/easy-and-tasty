#!/usr/bin/env bash
# CI's checks with quiet output: "ok <step>" or the failure's last 40 lines. --build adds `next build`.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
export SKIP_ENV_VALIDATION=1 NEXT_TELEMETRY_DISABLED=1 APP_URL=${APP_URL:-http://localhost:3000}
# same commands as .github/workflows/ci.yml (CI lints with `biome ci`, not the `lint` script)
names=(typecheck lint test knip); cmds=("bun run typecheck" "bunx biome ci ./src" "bun run test" "bun run knip")
[[ ${1:-} == --build ]] && { names+=(build); cmds+=("bun run build"); }
fail=0
for i in "${!names[@]}"; do
  if out=$(${cmds[$i]} 2>&1); then echo "ok ${names[$i]}"; else echo "FAIL ${names[$i]}:"; tail -40 <<<"$out"; fail=1; fi
done
exit $fail
