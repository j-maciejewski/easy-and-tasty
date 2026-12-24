<div align="center">

# Easy and Tasty

A recipe site with a dashboard for editors and admins, built with Next.js 16, React 19 and TypeScript.

![Easy and Tasty: the home page, the dashboard and a recipe on a phone](.github/hero.jpg)

</div>

## Highlights

- 👩‍🍳 Cook mode with step timers, servings that scale every amount, a metric/US switch, and ingredient amounts inside the steps
- 🔍 Full-text search, and filters by diet, time and difficulty; browse by category, cuisine or ingredient, and hide recipes with ingredients you can't eat
- 🍽️ Set menus by course, kitchen conversions and a baking tin converter
- 🔖 Private collections of saved recipes, ratings, comments with replies, and a "Report a mistake" link
- 👤 An account page for your name, emoji avatar, weekly email and hidden ingredients
- 📶 Installable PWA with offline access to visited pages, in light and dark
- 🛠️ Dashboard for editors, admins and one owner: Markdown editing with live preview, menus, media library, reader reports, a list of broken content, and protection against losing edits
- 📬 Weekly new-recipes email with one-click unsubscribe, an email log and an audit log
- 📊 Privacy-friendly reader analytics: no raw IPs stored, bots filtered, events anonymized after 90 days

Full list: [Features](docs/features.md). More screens: [Screenshots](docs/screenshots.md).

## Quick start

Needs Node.js 26 (`.nvmrc`), Bun and Docker.

```bash
git clone https://github.com/j-maciejewski/easy-and-tasty.git
cd easy-and-tasty
bun install
cp .env.example .env   # then set UPLOADTHING_TOKEN; any text works until you upload images
bun db:up && bun db:setup
bun dev
```

Open `http://localhost:3000` and sign in as `test1@mail.com` / `Test1234.` (the owner) to reach `/dashboard`.

## Documentation

- [Getting started](docs/getting-started.md): installation, environment variables, production build
- [Local database](docs/local-database.md): Docker Postgres, seeding, pulling production content, migrations
- [Scripts](docs/scripts.md): every `bun` script
- [CI and deploys](docs/ci-and-deploys.md): required checks, e2e tiers, Lighthouse, production migrations
- [Features](docs/features.md) and [Screenshots](docs/screenshots.md)

## Tech stack

Next.js 16 (App Router, Cache Components, React Compiler) · TypeScript · PostgreSQL + Drizzle ORM · NextAuth.js v4 · tRPC + TanStack Query · Tailwind CSS v4 + shadcn/ui (Radix) · React Hook Form + Zod · UploadThing · Nodemailer · Biome, knip · Vitest, Playwright
