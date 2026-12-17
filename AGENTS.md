<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Easy and Tasty — agent guide

Recipe site + admin dashboard. Next.js 16 (app router, `reactCompiler: true`), tRPC v11, drizzle + Postgres, next-auth v4 (JWT sessions; revoked on password reset or user deletion via `users.password_changed_at`), UploadThing, shadcn/ui (radix-ui), Tailwind v4, biome, bun. Deployed on Vercel (serverless, many instances).

## Commands
- New worktree or checkout: `scripts/agent/setup.sh` (deps, `.env`, the shared local Docker DB, schema + seed) in one call. Don't set these up by hand.
- Verify: `scripts/agent/verify.sh` (typecheck, lint, test, knip; `--build` adds the build) prints `ok <step>` or only the failure's tail. Prefer it to running the steps one by one.
- Verify a change (same as CI): `bun run typecheck && bun run lint && bun run test && bun run knip`. `bun run build` only when routes/caching/config changed.
- Bundle size: `bun run analyze [route…]` builds with Turbopack's analyzer and prints initial client JS per route (framework vs app + deps, top owners). Run it before and after changes that add client code.
- Format/fix: `bunx biome check --write <paths>`. Lint only covers `./src`. A lefthook pre-commit hook (installed by `bun install`) runs it on staged `src/` files.
- e2e: `bun run build && bunx playwright test`, against the local Docker DB (`bun db:up`). Needs `DATABASE_URL=postgres://postgres:postgres@localhost:5432/easy_and_tasty`; never run against a remote DB.
  - Tiers: untagged tests are basic (read-only smoke); tests that write data, need the service worker or are slow go in a `test.describe(..., { tag: "@advanced" })`. Small changes: `bun run test:e2e:basic`. Changes to the DB, server, caching, auth, the dashboard, config or dependencies: the full suite. CI picks the tier from the changed paths (`.github/workflows/e2e.yml`); the `e2e:full` PR label forces the full suite.
  - Deployment smoke (`deployment-smoke.yml`): after each Vercel deployment, `e2e/preview/` (read-only, data-agnostic, real DB) runs against it via `playwright.preview.config.ts`. Locally: `PREVIEW_URL=https://easy-and-tasty.vercel.app bunx playwright test -c playwright.preview.config.ts`.
  - Lighthouse (`lighthouse.yml`) skips its audit on PRs that only touch tests, docs, other workflows or the dashboard (`src/app/(dashboard)`, `src/components/dashboard`, `src/utils/dashboard`); the required check still passes.
  - CI and E2E skip PRs that only touch docs (`docs/`, `.claude/`, `.github/screenshots/`, `*.md`); the required checks still pass.
  - Advanced tests must stay re-runnable and parallel-safe: unique names per run, and never modify seeded rows other specs read. Repeated local runs can hit the login rate limit (30 per IP per 15 min); clear the `easy-and-tasty_rate_limit` table.
- DB: `db:setup`, `db:seed`, `db:reset`, `db:push` are guarded to localhost (CI runs `drizzle-kit push` directly).

## Where things are
- `src/app/(app)` public pages; `src/app/(dashboard)/dashboard` admin; `src/app/api` (auth, trpc, upload, preview, cron).
- `src/server/api/routers/{public,authenticated,authorized}` = anonymous / logged-in / editor. Shared helpers: `src/server/api/helpers.ts`; recipe+article admin procedures: `authorized/contentAdmin.ts`; category+cuisine routers are built by `{authorized,public}/taxonomy.ts`.
- `src/server/db/schema.ts` tables (prefix `easy-and-tasty_`); migrations in `drizzle/` (never hand-edit snapshots). Production migrations are applied by hand, never on deploy: a PR that adds one must not merge until it has run on production (the required `migration-guard.yml` check fails until the PR has the `migration-applied` label).
- Cache Components is on (`cacheComponents` in `next.config.js`): no route segment configs (`dynamic`, `revalidate`); request data (`searchParams`, `cookies()`, session) must sit inside `<Suspense>`, and render-time `new Date()` needs `use cache` or Suspense. Cached server reads: `src/lib/data.ts` (`"use cache: remote"` functions with `cacheTag` from `src/lib/cacheTags.ts` and the `content` cacheLife profile); invalidate via `src/server/revalidate.ts`. Partial Prefetching is on: the public `[slug]` routes set `ensureStatic = "navigation"` so unknown slugs still answer 404, which means they can't read request data. Editor previews therefore live at `/preview/<type>/<token>` (rendered per request, noindex); old `?preview=` links are redirected there by `src/proxy.ts`.
- Dashboard tables: `src/components/dashboard/tables/shared/{TableShell,PublishableTable,TaxonomyTable}`; per-entity actions from `src/utils/dashboard/createPublishableActions.ts`.
- Forms: zod schemas in `src/constants/formSchemas.ts`; shared fields in `src/components/dashboard/forms/shared/`. Page/home sections: `src/constants/{homeSections,pageSections}.ts`, rendered by `src/app/(app)/sections.tsx`.
- Global ambient types (Recipe, Category, Session…) in `src/types/global.ts` (a knip entry in `knip.json`, since nothing imports it).
- Unit tests sit next to code as `*.test.ts` (vitest; files importing `server-only` can't be tested directly).

## Conventions
- Adding or bumping a dependency or GitHub Action: use its latest release (`npm view <pkg> version`, `gh api repos/<owner>/<repo>/releases/latest`), never a version from memory. Actions are pinned by commit SHA with the tag in a comment (`uses: owner/action@<sha> # vX.Y.Z`; `gh api repos/<owner>/<repo>/commits/<tag> --jq .sha`). Dependabot (`.github/dependabot.yml`) opens weekly update PRs; patch/minor ones auto-merge once `main`'s required checks pass (`dependabot-automerge.yml`), majors are reviewed by hand.
- Import from barrels (`@/components/ui`, `@/components/app`, `@/utils`…). Barrels use named re-exports only (`export *` is a lint error: it bloats bundles).
- tRPC procedure names/inputs/outputs are inferred by clients; changing them breaks types across the repo.
- Input limits live in `FIELD_LIMITS` (`src/constants/formSchemas.ts`) and match column sizes; server inputs reuse the form schemas rather than redefining them. Wrap writes to unique columns in `withUniqueConflict` (`helpers.ts`) so clashes return `CONFLICT`, not 500.
- Article slugs can't use top-level route names (`RESERVED_SLUGS`, kept in sync by `reservedSlugs.test.ts`); add new top-level routes there.
- Comments only for non-obvious "why".
- `.env` must point at the local DB; production env vars live only in Vercel (every var must exist on Production and Preview, `src/env.js` validates them).

## Token-saving tips
- Next.js docs (the block above): grep `node_modules/next/dist/docs/` for the API you are changing and read only that section, once per thread. Don't read whole guides; agents here read them hundreds of times a month.
- Don't read `drizzle/meta/*.json` or `drizzle/seed/data.ts` (huge, generated/data).
- Grep before reading; most files are <250 lines, routers are the largest (`public/recipe.ts`, `authorized/recipe.ts`).
- `src/components/ui` is shadcn; rarely the place to look for app logic.
- Known open issues (audit 2026-12): published recipes keep their slug on rename, but there are no redirects from old slugs.
