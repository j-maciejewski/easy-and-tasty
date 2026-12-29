#!/bin/sh
# Vercel's ignoreCommand: exit 0 skips the build, 1 builds. Kept here because
# vercel.json caps the command at 256 characters.
base=${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}
# Gone after a force-push or outside the shallow clone: build.
git cat-file -e "$base^{commit}" 2>/dev/null || exit 1
exec git diff --quiet "$base" HEAD -- . ':!docs' ':!e2e' ':!.github' ':!.claude' \
  ':!*.md' ':!*.test.ts' ':!*.test.tsx' ':!playwright.config.ts' \
  ':!lighthouserc.json' ':!lighthouserc.mobile.json' ':!budget.json' ':!lefthook.yml' ':!knip.json'
