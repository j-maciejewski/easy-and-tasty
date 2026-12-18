# Easy and Tasty

A recipe site with an editor dashboard, built with Next.js 16, React 19 and TypeScript.

## Screenshots

### Site

![Home page](.github/screenshots/home.png)

| Recipe page | All recipes |
| --- | --- |
| ![Recipe page](.github/screenshots/recipe.png) | ![All recipes](.github/screenshots/all-recipes.png) |

<details>
<summary>Full recipe page</summary>

![Full Banana Bread recipe page](.github/screenshots/recipe-full.png)

</details>

| Categories | Cuisine |
| --- | --- |
| ![Categories](.github/screenshots/categories.png) | ![Italian cuisine page](.github/screenshots/cuisine.png) |

| Articles | Article |
| --- | --- |
| ![Articles](.github/screenshots/articles.png) | ![Article page](.github/screenshots/article.png) |

| Recently viewed | Mobile |
| --- | --- |
| ![Recently viewed recipes](.github/screenshots/recently-viewed.png) | <img src=".github/screenshots/mobile-home.png" alt="Home page on mobile" width="260"> <img src=".github/screenshots/mobile-recipe.png" alt="Recipe page on mobile" width="260"> <img src=".github/screenshots/mobile-search.png" alt="Recipe search on mobile" width="260"> |

### Dashboard

| Summary | Reader tracking |
| --- | --- |
| ![Dashboard summary](.github/screenshots/dashboard.png) | ![Reader tracking](.github/screenshots/dashboard-tracking.png) |

| Recipe editor | Recipe stats |
| --- | --- |
| ![Recipe editor](.github/screenshots/dashboard-recipe-editor.png) | ![Recipe stats](.github/screenshots/dashboard-recipe-stats.png) |

Markdown editor, side by side with the rendered preview:

![Markdown recipe editor in side-by-side mode](.github/screenshots/dashboard-markdown-editor.png)

<details>
<summary>Full recipe editor</summary>

![Full Banana Bread recipe editor](.github/screenshots/dashboard-recipe-editor-full.png)

</details>

| Recipes (dark theme) | Media library |
| --- | --- |
| ![Recipe management in dark theme](.github/screenshots/dashboard-recipes.png) | ![Media library](.github/screenshots/dashboard-media.png) |

| Categories | Navigation editor |
| --- | --- |
| ![Category management](.github/screenshots/dashboard-categories.png) | ![Navigation editor](.github/screenshots/dashboard-navigation.png) |

## Features

- 🔐 Authentication with NextAuth.js (email/password and Google), with email confirmation and password reset (resetting a password signs out every other session; sign-up never reveals whether an email is registered)
- 📱 Responsive design for all devices
- 🎨 Dark/Light theme support
- 🍲 Recipe pages with ratings, comments, bookmarks, sharing, a print view and tappable ingredients to tick off
- 👩‍🍳 Cook mode: one step at a time, servings scaling, step timers, and the screen kept awake
- 📶 Installable PWA with offline access to pages already visited
- 🕒 Recently viewed recipes and "People also viewed" suggestions
- 🗂️ Category, cuisine and article browsing with infinite scroll
- 🔍 Full-text recipe search across titles, descriptions and content, with a results page
- 🎯 SEO: schema.org `Recipe` JSON-LD, a generated sitemap and per-page metadata
- 🧩 Editable home page and article sections (recipe groups, callouts, YouTube videos)
- 🛠️ Editor dashboard:
  - Recipe and article management with Markdown editing, side-by-side preview and shareable draft preview links
  - Comment moderation and bulk actions
  - Media library with image uploads (UploadThing, compressed with sharp)
  - Category, cuisine and user management
  - Drag-and-drop navigation and homepage section editors
  - Reader analytics: views, engaged reads, prints, shares and copies; traffic sources; trending content; views by category and cuisine; top and zero-result searches
  - Per-recipe and per-article stats pages, and CSV export
  - Privacy-friendly tracking: no raw IPs or user agents stored (a visitor is a daily-salted hash of the IP), bots filtered, at most 30 events per visitor per minute. After 90 days, search and engaged-read events are deleted and the rest anonymized by `/api/cron/anonymize-events`, which Vercel Cron calls daily (`vercel.json`)

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components, React Compiler)
- **Language:** TypeScript
- **Database:** PostgreSQL with Drizzle ORM
- **Authentication:** NextAuth.js v4
- **Styling:** Tailwind CSS v4
- **State Management:** TanStack Query (React Query)
- **API:** tRPC
- **UI Components:** shadcn/ui (Radix)
- **Form Handling:** React Hook Form with Zod
- **File Uploads:** UploadThing
- **Email:** Nodemailer
- **Linting:** Biome, knip
- **Testing:** Vitest, Playwright

## Getting Started

### Prerequisites

- Node.js 26 (see `.nvmrc`)
- Bun package manager
- Docker with Compose, for the local PostgreSQL 16 database (production runs Postgres 16 too)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/j-maciejewski/easy-and-tasty.git
cd easy-and-tasty
```

2. Install dependencies:

```bash
bun install
```

3. Copy the example environment file:

```bash
cp .env.example .env
```

4. Update the environment variables in `.env`:

| Variable | Description |
| --- | --- |
| `APP_URL`, `NEXT_PUBLIC_APP_URL` | Public URL of the app, e.g. `http://localhost:3000` (`APP_URL` is required; `NEXT_PUBLIC_APP_URL` is optional and falls back to `APP_URL`) |
| `DATABASE_URL` | PostgreSQL connection string (defaults to the local Docker database) |
| `DATABASE_PREPARE` | Use prepared statements (optional, default `true`; set `false` behind a transaction-mode pooler such as PgBouncer or Supavisor on port 6543) |
| `UPLOADTHING_TOKEN` | UploadThing API token for image uploads |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | NextAuth.js settings (`NEXTAUTH_URL` is optional; the secret is required in production) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth credentials (optional; Google login is enabled only when both are set) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` | SMTP settings for confirmation and password reset emails (required in production) |
| `CRON_SECRET` | Bearer token Vercel Cron sends to `/api/cron/anonymize-events` (optional, but the endpoint rejects every request when unset, so set it on Production) |

In development you can leave `SMTP_HOST` empty and emails are printed to the console instead.

All variables are validated at startup and build time by `src/env.js`. On Vercel, every required variable must be set for both the Production and Preview targets, or Preview builds fail. Set `SKIP_ENV_VALIDATION=1` to bypass this (for example in Docker builds).

5. Start the local database and set it up:

```bash
bun db:up
bun db:setup
```

`bun db:setup` creates the schema, marks the existing migrations as applied so `bun db:migrate` behaves like it does in production, and seeds the recipes, categories, cuisines and articles from `drizzle/seed/data.ts`. It also creates three test users with the password `Test1234.`; `test1@mail.com` has the `editor` role. It is safe to run again.

6. Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:3000`

New accounts get the `viewer` role. The dashboard at `/dashboard` is only available to users with the `editor` role, which you can set in the `users` table (for example with `bun db:studio`).

### Local database

Development uses its own PostgreSQL in Docker (`docker-compose.yml`), so `bun dev` never reads or writes production data. The data lives in the `easy-and-tasty_db-data` volume and is shared by every checkout of the repo. The production `DATABASE_URL` belongs only in the Vercel project's environment variables; keep it out of `.env`. If an older `.env` still points at production, replace its `DATABASE_URL` with the local one from `.env.example`.

If port 5432 is already taken, set `LOCAL_DB_PORT` in `.env` and use the same port in `DATABASE_URL`.

On Linux, running `docker` without `sudo` needs your user in the `docker` group:

```bash
sudo usermod -aG docker $USER
```

Log out and back in (or run `newgrp docker`) for it to take effect.

The seed and setup scripts refuse to run unless `DATABASE_URL` points at `localhost`.

- `bun db:up` / `bun db:down` - Start or stop the database (`db:down` keeps the data)
- `bun db:reset` - Delete the database volume, recreate it and run `bun db:setup`
- `bun db:seed` - Insert the seed data again (existing rows are left alone)
- `bun db:pull-prod` - Replace the local recipes, categories, cuisines, articles, SEO and site config with production's. It only reads from production and never copies users, auth tables, comments, ratings, bookmarks or tracking events. Local comments, ratings and bookmarks are deleted, since they reference the replaced recipes. Pass the URL inline so it stays out of `.env`:

```bash
PROD_DATABASE_URL='postgres://…' bun db:pull-prod
```

Use the direct Neon connection string, not the pooled `-pooler` host. `pg_dump` runs inside the database container, so you don't need PostgreSQL client tools installed.

To change the schema, edit `src/server/db/schema.ts`, run `bun db:generate` to write a migration, and apply it locally with `bun db:migrate`.

Migrations are not applied on deploy. Before merging a pull request that adds one, apply it to production (then add the `migration-applied` label, which the `migration-guard` check requires) with the direct (non-pooled) connection string passed inline:

```bash
SKIP_ENV_VALIDATION=1 DATABASE_URL='postgres://…' bun db:migrate
```

### Build

Create a production build:

```bash
bun run build
```

Start the production server:

```bash
bun start
```

Every pull request runs Lighthouse on `/`, `/all-recipes`, `/articles` and a seeded recipe, and fails if a page misses the budgets in `lighthouserc.json` and `budget.json`. To run the same audit locally against a seeded database and a fresh build:

```bash
bunx @lhci/cli@0.17.0 autorun
bunx @lhci/cli@0.17.0 assert --no-lighthouserc --budgetsFile=budget.json
```

### Scripts

- `bun dev` - Start development server with Turbopack
- `bun run build` - Create production build (`bun build` would run Bun's bundler instead)
- `bun start` - Start production server
- `bun lint` - Run Biome checks without writing changes
- `bun lint:fix` - Run Biome checks and apply safe fixes
- `bun typecheck` - Generate Next.js route types and type-check with `tsc --noEmit` (needs a `.env`, or `SKIP_ENV_VALIDATION=1`)
- `bun tsc` - Run TypeScript compiler
- `bun run test` - Run the Vitest unit tests (`bun test` would run Bun's own runner instead)
- `bun test:e2e` / `bun test:e2e:basic` - Run the Playwright suite, or only the read-only smoke tests (needs a build and the local database)
- `bun knip` - Find unused files, exports and dependencies
- `bun analyze [route…]` - Report initial client JS per route
- `bun db:up` / `bun db:down` - Start or stop the local database
- `bun db:setup` - Create the local schema and seed it
- `bun db:reset` - Recreate the local database from scratch
- `bun db:seed` - Seed the local database
- `bun db:pull-prod` - Copy production content into the local database
- `bun db:generate` - Generate database migrations
- `bun db:push` - Push database changes (local database only)
- `bun db:migrate` - Apply database migrations
- `bun db:studio` - Open Drizzle Studio
