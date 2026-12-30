CREATE EXTENSION IF NOT EXISTS unaccent;--> statement-breakpoint
CREATE TEXT SEARCH CONFIGURATION english_unaccent (COPY = english);--> statement-breakpoint
ALTER TEXT SEARCH CONFIGURATION english_unaccent ALTER MAPPING FOR hword, hword_part, word WITH unaccent, english_stem;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" drop column "search_vector";--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "search_vector" "tsvector" GENERATED ALWAYS AS (setweight(to_tsvector('english_unaccent', "easy-and-tasty_recipe"."title"), 'A') || setweight(to_tsvector('english_unaccent', "easy-and-tasty_recipe"."description"), 'B') || setweight(to_tsvector('english_unaccent', "easy-and-tasty_recipe"."content"), 'C')) STORED,
  -- Lost with the old column, like its index: see migration 0018
  ALTER COLUMN "search_vector" SET STORAGE MAIN;--> statement-breakpoint
CREATE INDEX "recipe_search_vector_idx" ON "easy-and-tasty_recipe" USING gin ("search_vector");
