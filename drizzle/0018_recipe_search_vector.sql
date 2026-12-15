ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "search_vector" "tsvector" GENERATED ALWAYS AS (setweight(to_tsvector('english', "easy-and-tasty_recipe"."title"), 'A') || setweight(to_tsvector('english', "easy-and-tasty_recipe"."description"), 'B') || setweight(to_tsvector('english', "easy-and-tasty_recipe"."content"), 'C')) STORED,
  -- Keep the vector inline (compressed) instead of in TOAST. Set in the same
  -- statement so the table rewrite that fills the column already uses it.
  ALTER COLUMN "search_vector" SET STORAGE MAIN;--> statement-breakpoint
CREATE INDEX "recipe_search_vector_idx" ON "easy-and-tasty_recipe" USING gin ("search_vector");