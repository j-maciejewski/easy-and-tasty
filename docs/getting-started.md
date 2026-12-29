# Getting started

## Prerequisites

- Node.js 26 (see `.nvmrc`)
- Bun
- Docker with Compose, for the local PostgreSQL 16 database (production runs Postgres 16 too)

## Installation

```bash
git clone https://github.com/j-maciejewski/easy-and-tasty.git
cd easy-and-tasty
bun install
cp .env.example .env
```

Then set `UPLOADTHING_TOKEN` in `.env` (any text works until you upload images; see [Environment variables](#environment-variables)), start the database and seed it, and run the dev server:

```bash
bun db:up
bun db:setup
bun dev
```

The app runs at `http://localhost:3000`. `bun db:setup` creates four test users with the password `Test1234.`; `test1@mail.com` is the `owner`, `test4@mail.com` an `editor` and the others are viewers. See [Local database](local-database.md) for what it does.

New accounts get the `viewer` role. The dashboard at `/dashboard` needs the `editor` (content only), `admin` or `owner` role. Admins switch people between viewer and editor on the Users page; only the owner adds or removes admins. The app never grants `owner`: set it in the `users` table (for example with `bun db:studio`).

## Environment variables

| Variable | Description |
| --- | --- |
| `APP_URL`, `NEXT_PUBLIC_APP_URL` | Public URL of the app, e.g. `http://localhost:3000` (`APP_URL` is required; `NEXT_PUBLIC_APP_URL` is optional and falls back to `APP_URL`) |
| `DATABASE_URL` | PostgreSQL connection string (`.env.example` points at the local Docker database) |
| `DATABASE_PREPARE` | Use prepared statements (optional, default `true`; set `false` behind a transaction-mode pooler such as PgBouncer or Supavisor on port 6543) |
| `UPLOADTHING_TOKEN` | UploadThing API token for image uploads and the media library (required) |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | NextAuth.js settings (`NEXTAUTH_URL` is optional; the secret is required in production) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth credentials (optional; Google login is enabled only when both are set) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` | SMTP settings for every email the site sends (required in production, except `SMTP_PORT`, which defaults to 465) |
| `CRON_SECRET` | Bearer token Vercel Cron sends to the [scheduled jobs](ci-and-deploys.md#scheduled-jobs) (required in production) |

In development you can leave `SMTP_HOST` empty and emails are printed to the console instead.

All variables are validated at startup and build time by `src/env.js`. On Vercel, every required variable must be set for both the Production and Preview targets, or Preview builds fail. Set `SKIP_ENV_VALIDATION=1` to bypass this (for example in Docker builds).

## Production build

With the variables marked "required in production" set:

```bash
bun run build
bun start
```

To try a build on your own machine without SMTP, set only `NEXTAUTH_SECRET` in `.env` and put `SKIP_ENV_VALIDATION=1` before both commands.

Pull requests that can affect the public pages run Lighthouse on `/`, `/all-recipes`, `/articles` and a seeded recipe, and fail if a page misses the budgets in `lighthouserc.json` and `budget.json`. To run the same audit locally against a seeded database and a fresh build:

```bash
bunx @lhci/cli@0.17.0 autorun
bunx @lhci/cli@0.17.0 assert --no-lighthouserc --budgetsFile=budget.json
bunx @lhci/cli@0.17.0 autorun --config=lighthouserc.mobile.json --collect.url=http://localhost:3000/articles
```
