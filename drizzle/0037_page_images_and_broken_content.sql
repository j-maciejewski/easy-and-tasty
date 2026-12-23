UPDATE "easy-and-tasty_article" AS a SET "image" = v.image, "updatedAt" = now()
FROM (VALUES
  ('quick-and-easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA3WPq0zvrGeZTapY15yEQvNzo6jJFxIUKiHwn'),
  ('vegetarian', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAR4OAZhzckjWz09XmZnfrFS6DvwhHT7qKt13s'),
  ('baking', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGApgMjE2HdH2bt4yJrGSDFxjvMgkAsZRIiqcn9'),
  ('around-the-world', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAJHsKpkqWEGKUIT1CnexfLsVlh79JwDXrcQq0'),
  ('start-here', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAuJO7TviLFnEQ5m8WlN9OXHKoTAp0gPuGweBr'),
  ('kitchen-conversions', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGASoNyAOb0isdEjMFnJtAQXUBY5cVyqZme8gGL'),
  ('about', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAyfF2yUMnd2NI8fRBwpsYu1HgMzh5KoTZ4Lan')
) AS v(slug, image)
WHERE a."slug" = v.slug AND a."image" IS NULL;
--> statement-breakpoint
INSERT INTO "easy-and-tasty_recipe_cuisine" ("cuisine_id", "recipe_id")
SELECT c."id", r."id" FROM "easy-and-tasty_cuisine" c, "easy-and-tasty_recipe" r
WHERE c."slug" = 'german' AND r."slug" = 'pork-schnitzel'
ON CONFLICT DO NOTHING;
--> statement-breakpoint
-- Dated by its creation so the newsletter digest doesn't announce it as new
UPDATE "easy-and-tasty_recipe" SET "publishedAt" = "created_at", "updatedAt" = now()
WHERE "slug" = 'hummus' AND "publishedAt" IS NULL;
