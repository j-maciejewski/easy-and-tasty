# Easy and Tasty — agent guide

Recipe site + admin dashboard: Next.js 16 (app router, React Compiler, Cache Components), tRPC v11, drizzle + Postgres, next-auth v4 (JWT; revoked through `users.password_changed_at`), UploadThing, shadcn/ui, Tailwind v4, biome, bun. Runs on Vercel serverless: many instances, so shared state (rate limits, locks) lives in Postgres, never in module variables.

## Commands
- Fresh checkout or worktree: `scripts/agent/setup.sh` (deps, `.env`, shared local Docker DB, migrations, seed).
- Verify: `scripts/agent/verify.sh` prints `ok <step>` or the failure's tail. Add `--build` when routes, caching, config or client JS change.
- Unit tests: `bun run test [file]` (`bun test` is Bun's own runner). They sit next to code as `*.test.ts`; files importing `server-only` can't be tested, so put logic in a sibling file without it.
- Format: `bunx biome check --write <paths>`.
- Client JS changed: compare `bun run analyze [route…]` before and after.
- e2e: `scripts/agent/e2e.sh [playwright args]` builds if the code changed, runs against this worktree's own database and port, and prints only failures. Don't write your own database, server or wait loop.
- Running app: `scripts/agent/e2e.sh --serve` prints the URL of a seeded production server; `--stop` ends it. Screenshots: `bunx playwright screenshot [--full-page] [--color-scheme dark] [--device "iPhone 15"] <url> <file>`.
- Merging: turn on auto-merge once the PR is ready (`pull_request_merge` with `auto`, or `gh pr merge --auto --squash`) and end your turn. Never poll checks with `sleep`.
- Schema: edit `schema.ts`, then `bun db:generate`; never hand-edit `drizzle/meta`. Production applies migrations on deploy while the old code still serves, so add in one PR and drop in a later one.

## Read before touching
- Workflows, e2e tags, migrations, deploys: `docs/ci-and-deploys.md`.
- Local DB problems, seeding, pulling production content: `docs/local-database.md`.
- Any Next API: `rg` it in `node_modules/next/dist/docs/` and read only that section. Next 16 differs from what you remember.

## Where things are
- `src/app/(app)` public, `src/app/(dashboard)/dashboard` admin, `src/app/api` routes.
- `src/server/api/routers/{public,authenticated,authorized}` = anonymous / logged-in / staff (`authorizedProcedure` for editors and admins, `adminProcedure` for admins, `ownerProcedure` for deleting accounts and mass emails; the owner passes every check, so compare roles with `src/lib/roles.ts`; admin pages live in `dashboard/(admin)`). Shared: `helpers.ts` one level up; `authorized/contentAdmin.ts` (recipe + article admin); `{authorized,public}/taxonomy.ts` (build the category and cuisine routers).
- `src/constants/formSchemas.ts`: zod schemas and `FIELD_LIMITS`, used by forms and server inputs. Home/page sections: `src/constants/{homeSections,pageSections}.ts`, rendered by `src/app/(app)/sections.tsx`.
- `src/constants/site.ts`: app name, contact email and other site-wide values. Enum values live once in `src/constants/{recipeEnums,diets,courses,emails,reports}.ts`; `schema.ts` and the forms read them.
- Ingredient catalogue: `src/constants/ingredients.ts`; saving a recipe relinks it through `src/utils/matchRecipeIngredients.ts`. After a catalogue change see `docs/local-database.md`.
- Signed links (previews, unsubscribe): `src/lib/signedToken.ts`. A reader's choice kept on the device (units, avoided ingredients): `src/context/storedChoice.ts`.
- Dashboard tables: `src/components/dashboard/tables/shared/`; publish/delete actions: `src/utils/dashboard/createPublishableActions.ts`; form fields: `src/components/dashboard/forms/shared/`.
- Global types (Recipe, Category, Session…): `src/types/global.ts`.

## Caching
- Cached reads live in `src/lib/data.ts` (`"use cache: remote"`, tags from `src/lib/cacheTags.ts`). Every mutation of cached content expires its tags through `src/server/revalidate.ts`.
- No route segment configs (`dynamic`, `revalidate`). Request data (`searchParams`, `cookies()`, session) and render-time `new Date()` go inside `<Suspense>`.
- Public `[slug]` routes set `ensureStatic = "navigation"` so unknown slugs return 404; they can't read request data. That is why editor previews live at `/preview/<type>/<token>`.

## Conventions
- Comments: only a non-obvious why (constraint, workaround, gotcha), in one or two lines. Never restate code, label sections, narrate changes or reference tasks or PRs.
- Import from barrels (`@/components/ui`, `@/components/app`, `@/utils`…); inside a folder, import the file. `src/utils`, `src/constants` and `schema.ts` import each other's files directly, because barrels there form cycles. Barrels use named re-exports; `export *` is a lint error because it bloats bundles.
- Public pages: heavy or signed-in-only UI loads on intent: `useLazyDialog.ts` for dialogs, `preloadOnIntent.ts` for the rest, both in `src/components/app`. Lists there share `LoadMore.tsx` and `cardGrid.ts`.
- Client data: `useTRPC()` from `@/trpc/react`, then TanStack Query with `queryOptions()` / `mutationOptions()`. Dashboard pages load it with `prefetch` + `HydrateClient` from `@/trpc/server`.
- Server inputs reuse the form schemas; limits match column sizes. Wrap writes to unique columns in `withUniqueConflict` so clashes return `CONFLICT`.
- Dates rendered on both server and client need an explicit `timeZone`.
- A new top-level route goes in `RESERVED_SLUGS`.
- New env vars: add to `src/env.js` and to both Production and Preview on Vercel, or every build fails.
- New dependency or GitHub Action: look up the latest release (`npm view <pkg> version`, `gh api`). Pin Actions by commit SHA with the tag in a comment.
- Published recipes keep their slug on rename; drafts follow the title.

## Expensive to read
`drizzle/meta/*.json`, `drizzle/seed/data.ts` and `bun.lock` are huge: `rg` them. `src/components/ui` is stock shadcn and holds no app logic.
