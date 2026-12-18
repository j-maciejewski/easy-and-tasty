# CI and deploys

## Required checks on a PR

| Check | Workflow | What it runs |
| --- | --- | --- |
| Typecheck, lint, build | `ci.yml` | typecheck, `biome ci ./src`, unit tests, knip, a schema-vs-migration check (fails if `schema.ts` changed without `bun db:generate`), then the build |
| Playwright smoke tests | `e2e.yml` | e2e against a seeded Postgres in CI, basic or full tier (below) |
| Lighthouse budgets | `lighthouse.yml` | 3 desktop runs per page against `next start`; fails on `lighthouserc.json` / `budget.json` budgets |
| Production migration applied | `migration-guard.yml` | fails while a PR adds a migration and lacks the `migration-applied` label |

Not required:
- **Vercel**: the preview deployment. "Deployment rate limited — retry in 24 hours" is the account's build quota, not a code failure.
- **Lighthouse bot comment**: a results table posted on each PR. Only the `Lighthouse budgets` check gates.
- **Dependency review**: blocks dependencies with high-severity advisories.

### Skips
The required checks still pass when their job is skipped:
- CI and E2E skip PRs that only touch docs (`docs/`, `.claude/`, `.github/screenshots/`, `*.md`).
- Lighthouse skips PRs that only touch tests, docs, other workflows or the dashboard (`src/app/(dashboard)`, `src/components/dashboard`, `src/utils/dashboard`).

## e2e tiers
- Untagged tests are basic (read-only smoke). Tests that write data, need the service worker or are slow go in `test.describe(..., { tag: "@advanced" })`.
- CI picks the tier from the changed paths (`e2e.yml`): DB, server, caching, auth, dashboard, config or dependency changes run the full suite. The `e2e:full` PR label forces it.
- Locally: `bun run test:e2e:basic` for small changes, `bun run test:e2e` for the full suite, after `bun run build` and against the local Docker DB.
- Advanced tests must stay re-runnable and parallel-safe: unique names per run, and never modify seeded rows other specs read.
- Repeated local runs can hit the login rate limit (30 per IP per 15 min): clear the `easy-and-tasty_rate_limit` table.

## After merge
- Vercel deploys `main` to production. `scripts/ci/vercel-ignore.sh` skips builds when only tests, docs or CI config changed.
- **Deployment smoke** (`deployment-smoke.yml`) runs `e2e/preview/` (read-only, data-agnostic, real DB) against each deployment. Locally: `PREVIEW_URL=https://easy-and-tasty.vercel.app bunx playwright test -c playwright.preview.config.ts`.
- **Vercel env** (`vercel-env.yml`, daily) checks that every variable `src/env.js` requires exists on both Production and Preview; a missing one fails every Preview build.

## Production migrations
Migrations never run on deploy. For a PR that adds one:
1. Apply it with the direct (non-pooled) Neon connection string, passed inline and never saved to `.env`:
   ```bash
   SKIP_ENV_VALIDATION=1 DATABASE_URL='postgres://…' bun db:migrate
   ```
2. Add the `migration-applied` label to the PR, then merge.

## Dependencies
Dependabot opens weekly update PRs, waiting 3 days after a release. Patch and minor updates auto-merge once `main`'s required checks pass (`dependabot-automerge.yml`); majors are reviewed by hand.
