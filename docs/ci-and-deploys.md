# CI and deploys

## Required checks on a PR

| Check | Workflow | What it runs |
| --- | --- | --- |
| Typecheck, lint, build | `ci.yml` | typecheck, `biome ci ./src`, unit tests, knip, a schema-vs-migration check (fails if `schema.ts` changed without `bun db:generate`), then the build |
| Playwright smoke tests | `e2e.yml` | e2e against a seeded Postgres in CI, basic or full tier (below), split over 4 runners by `scripts/ci/e2e-shard.ts` |
| Lighthouse budgets | `lighthouse.yml` | 3 desktop runs per page against `next start`, one runner per page in `lighthouserc.json`; fails on `lighthouserc.json` / `budget.json` budgets. Then 3 phone runs whose best LCP must stay under 2 s (`lighthouserc.mobile.json`); the first run is slow because it converts the images |

Not required:
- **Vercel**: the preview deployment. "Deployment rate limited — retry in 24 hours" is the account's build quota, not a code failure.
- **Lighthouse bot comment**: a results table posted on each PR. Only the `Lighthouse budgets` check gates.
- **Dependency review**: blocks dependencies with high-severity advisories.

The last two are summary jobs: they pass only when every shard or page job passed. Jobs share `.github/actions/setup` (Node, Bun, dependencies, Postgres). Tests are CPU-bound, so to go faster add shards, not Playwright workers.

### Skips
The required checks still pass when their job is skipped:
- CI and E2E skip PRs that only touch docs (`docs/`, `.claude/`, `.github/screenshots/`, `*.md`).
- Lighthouse skips PRs that only touch tests (including the Playwright configs), docs, `.github/` (except its own workflow and `.github/actions`) or the dashboard (`src/app/(dashboard)`, `src/components/dashboard`, `src/utils/dashboard`).

## e2e tiers
- Untagged tests are basic (smoke tests; only `dashboard.spec.ts` writes, one new recipe per run). Other tests that write data, need the service worker or are slow go in `test.describe(..., { tag: "@advanced" })`.
- CI picks the tier from the changed paths (`e2e.yml`): DB, server, caching, auth, dashboard, config or dependency changes run the full suite. The `e2e:full` PR label forces it.
- Locally: `bun run test:e2e:basic` for small changes, `bun run test:e2e` for the full suite, after `bun run build` and against the local Docker DB.
- Advanced tests must stay re-runnable and parallel-safe: unique names per run, and never modify seeded rows other specs read.
- The suite starts the app on port 3100; set `E2E_PORT` to change it.
- Repeated local runs can hit the login rate limit (30 per IP per 15 min): clear the `easy-and-tasty_rate_limit` table.

## After merge
- Vercel deploys `main` to production, and a preview for other branches except `docs/*`, `ci/*` and `chore/*` (`deploymentEnabled` in `vercel.json`). `scripts/ci/vercel-ignore.sh` skips builds when only tests, docs or CI config changed.
- Functions run in Frankfurt (`regions` in `vercel.json`), next to the Neon database. Opening a connection takes several round trips, so a distant region adds about a second to every uncached request. If the database moves, move this too.
- **Deployment smoke** (`deployment-smoke.yml`) runs `e2e/preview/` (read-only, data-agnostic, real DB) against each deployment. Locally: `PREVIEW_URL=https://easy-and-tasty.vercel.app bunx playwright test -c playwright.preview.config.ts`.
- **Vercel env** (`vercel-env.yml`, daily) checks that every variable `src/env.js` requires exists on both Production and Preview; a missing one fails every Preview build.
- Deployment smoke needs the `VERCEL_AUTOMATION_BYPASS_SECRET` repository secret and Vercel env needs `VERCEL_TOKEN`. Without them the jobs pass with a warning and check nothing.
- **Warm images** (`warm-images.yml`, daily) requests every photo in the sizes screens use, because Vercel takes about 2 s to resize one for the first visitor. Run it by hand after publishing a lot of content. The Hobby plan allows 5,000 resizes a month (photos × widths, repeated every 30 days); past that, new photos fail to load, so keep `deviceSizes` in `next.config.js` short.

## Scheduled jobs
Vercel Cron calls these (`crons` in `vercel.json`, times in UTC) with `CRON_SECRET`:

| Job | When | What it does |
| --- | --- | --- |
| `/api/cron/refresh-view-stats` | daily, 02:00 | Refreshes the view stats behind "most viewed", "trending" and "People also viewed" |
| `/api/cron/anonymize-events` | daily, 03:00 | Deletes search and engaged-read events older than 90 days and anonymizes the rest. Deletes expired tokens and rate limits, and email log rows older than 30 days |
| `/api/cron/newsletter-digest` | Thursday, 08:00 and 10:00 | Sends the weekly digest; the second run finishes a send that ran out of time |

## Production migrations
Production deploys apply pending migrations before `next build` (`vercel.json` `buildCommand` → `bun db:migrate:prod`, `scripts/db/migrate-prod.ts`):
- Only when `VERCEL_ENV` is `production`. Preview builds skip it, since they may point at the production database.
- All pending migrations run in one transaction under a Postgres advisory lock, so concurrent production builds wait, then find nothing to do.
- Any failure fails the build and the previous deployment stays live. The schema can still be ahead of the live code if a later build step fails, so migrations must stay compatible with the code currently deployed (add first, drop in a later PR).
- An enum value can't be used in the transaction that adds it: ship `ADD VALUE` in one PR and the migration that uses it in the next, after the first has deployed.
- It refuses to run when `drizzle.__drizzle_migrations` doesn't match `drizzle/`: an empty table, a migration missing below the last recorded one, or a migration edited after it was applied. drizzle's own migrator would replay or silently skip those.

Check production from a `main` checkout with the direct (non-pooled) connection string, passed inline and never saved to `.env`:
```bash
DATABASE_URL='postgres://…' bun db:migrate:prod --check
```
It prints the pending migrations or the mismatch. To repair the table after confirming production's schema already has every migration in `drizzle/`, `--baseline` records the missing ones as applied without running them.

## Dependencies
Dependabot opens weekly update PRs, waiting 3 days after a release. Patch and minor updates auto-merge once `main`'s required checks pass (`dependabot-automerge.yml`); majors are reviewed by hand.
