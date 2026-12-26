#!/usr/bin/env bash
# CI's checks with quiet output: "ok <step>" or the failure's last 40 lines. --build adds `next build`.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
export SKIP_ENV_VALIDATION=1 NEXT_TELEMETRY_DISABLED=1 APP_URL=${APP_URL:-http://localhost:3000}
# same commands as .github/workflows/ci.yml (CI lints with `biome ci`, not the `lint` script)
names=(typecheck lint test knip); cmds=("bun run typecheck" "bunx biome ci ./src" "bun run test" "bun run knip")
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
fail=0
report() { if [[ $2 == 0 ]]; then echo "ok $1"; else echo "FAIL $1:"; tail -40 "$tmp/$1"; fail=1; fi; }
pids=()
for i in "${!names[@]}"; do ${cmds[$i]} >"$tmp/${names[$i]}" 2>&1 & pids+=($!); done
for i in "${!names[@]}"; do wait "${pids[$i]}"; report "${names[$i]}" $?; done
# not in parallel: typecheck and build both write .next/types
if [[ ${1:-} == --build ]]; then bun run build >"$tmp/build" 2>&1; report build $?; fi
exit $fail
