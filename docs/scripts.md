# Scripts

| Script | What it does |
| --- | --- |
| `bun dev` | Start the development server with Turbopack |
| `bun run build` | Create a production build (`bun build` would run Bun's bundler instead) |
| `bun start` | Start the production server |
| `bun lint` | Run Biome checks without writing changes |
| `bun lint:fix` | Run Biome checks and apply safe fixes |
| `bun typecheck` | Generate Next.js route types and type-check with `tsc --noEmit` (needs a `.env`, or `SKIP_ENV_VALIDATION=1`) |
| `bun run test` | Run the Vitest unit tests (`bun test` would run Bun's own runner instead) |
| `bun test:e2e` / `bun test:e2e:basic` | Run the Playwright suite, or only the smoke tests (needs a build and the local database) |
| `bun knip` | Find unused files, exports and dependencies |
| `bun analyze [route…]` | Report initial client JS per route |
| `bun db:up` / `bun db:down` | Start or stop the local database |
| `bun db:setup` | Create the local schema and seed it |
| `bun db:reset` | Recreate the local database from scratch |
| `bun db:seed` | Seed the local database |
| `bun db:upload-seed-images` | Upload new seed images to UploadThing and record their URLs |
| `bun db:ingredient-links` | Print the SQL that links the seed recipes to their ingredients, for a data migration |
| `bun db:pull-prod` | Copy production content into the local database |
| `bun db:generate` | Generate database migrations |
| `bun db:push` | Push database changes (local database only) |
| `bun db:migrate` | Apply database migrations |
| `bun db:migrate:prod` | Production build step: applies pending migrations (`--check` / `--baseline`, see [CI and deploys](ci-and-deploys.md)) |
| `bun db:studio` | Open Drizzle Studio |

The `db:*` scripts that write data are described in [Local database](local-database.md).
