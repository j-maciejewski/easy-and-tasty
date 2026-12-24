# Local database

Development uses its own PostgreSQL in Docker (`docker-compose.yml`), so `bun dev` never reads or writes production data. The data lives in the `easy-and-tasty_db-data` volume and is shared by every checkout of the repo. The production `DATABASE_URL` belongs only in the Vercel project's environment variables; keep it out of `.env`. If an older `.env` still points at production, replace its `DATABASE_URL` with the local one from `.env.example`.

If port 5432 is already taken, set `LOCAL_DB_PORT` in `.env` and use the same port in `DATABASE_URL`.

On Linux, running `docker` without `sudo` needs your user in the `docker` group (log out and back in, or run `newgrp docker`, for it to take effect):

```bash
sudo usermod -aG docker $USER
```

## Setup and seed

`bun db:setup` creates the schema, marks the existing migrations as applied so `bun db:migrate` behaves like it does in production, and seeds the content in `drizzle/seed/`: recipes, categories, cuisines, articles, pages and set menus, plus the header navigation and home page. It also links each recipe to its ingredients. Its images live in `drizzle/seed/mock/` and are served from UploadThing, with their URLs in `drizzle/seed/images.json`. After adding one, run `bun db:upload-seed-images` (needs `UPLOADTHING_TOKEN`) to upload it and record its URL. It also creates four test users with the password `Test1234.`; `test1@mail.com` is the `owner`, `test4@mail.com` an `editor` and the others are viewers. It is safe to run again.

The seed and setup scripts refuse to run unless `DATABASE_URL` points at `localhost`.

- `bun db:up` / `bun db:down` - Start or stop the database (`db:down` keeps the data)
- `bun db:reset` - Delete the database volume, recreate it and run `bun db:setup`
- `bun db:seed` - Insert the seed data again (existing rows are left alone)

## Pulling production content

`bun db:pull-prod` replaces the local recipes (with their ingredient links), categories, cuisines, articles, menus, SEO and site config with production's. It only reads from production and never copies users, auth tables, comments, ratings, bookmarks, collections, reports or tracking events. Local comments, ratings, bookmarks and reports are deleted, since they reference the replaced recipes, and local collections end up empty. Pass the URL inline so it stays out of `.env`:

```bash
PROD_DATABASE_URL='postgres://…' bun db:pull-prod
```

Use the direct Neon connection string, not the pooled `-pooler` host. `pg_dump` runs inside the database container, so you don't need PostgreSQL client tools installed.

## Schema changes and migrations

Edit `src/server/db/schema.ts`, run `bun db:generate` to write a migration, and apply it locally with `bun db:migrate`.

Recipes are linked to their ingredients when they are saved, using the catalogue in `src/constants/ingredients.ts`. After changing that catalogue or a seed recipe's ingredients, run `bun db:generate --custom --name <name>` and redirect `bun db:ingredient-links` into the new file, so existing recipes get the new links. It adds and updates links but never removes old ones.

Production applies them on deploy: merge the PR and the production build runs them.

More in [CI and deploys](ci-and-deploys.md).
