CREATE UNIQUE INDEX "recipe_view_stats_recipe_idx" ON "easy-and-tasty_recipe_view_stats" ("recipe_id");--> statement-breakpoint
CREATE UNIQUE INDEX "recipe_co_views_pair_idx" ON "easy-and-tasty_recipe_co_views" ("recipe_id", "other_recipe_id");
