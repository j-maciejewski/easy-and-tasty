CREATE INDEX IF NOT EXISTS "article_comment_like_comment_idx" ON "easy-and-tasty_article_comment_like" USING btree ("article_comment_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "article_comment_article_idx" ON "easy-and-tasty_article_comment" USING btree ("article_id","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "article_published_created_at_idx" ON "easy-and-tasty_article" USING btree ("created_at") WHERE "publishedAt" IS NOT NULL;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "comment_like_comment_idx" ON "easy-and-tasty_comment_like" USING btree ("comment_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "comment_recipe_idx" ON "easy-and-tasty_comment" USING btree ("recipe_id","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "event_visitor_idx" ON "easy-and-tasty_event" USING btree ("visitor_hash","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_bookmark_recipe_idx" ON "easy-and-tasty_recipe_bookmark" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_category_category_recipe_idx" ON "easy-and-tasty_recipe_category" USING btree ("category_id","recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_category_recipe_idx" ON "easy-and-tasty_recipe_category" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_cuisine_cuisine_recipe_idx" ON "easy-and-tasty_recipe_cuisine" USING btree ("cuisine_id","recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_cuisine_recipe_idx" ON "easy-and-tasty_recipe_cuisine" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_rating_recipe_idx" ON "easy-and-tasty_recipe_rating" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "recipe_published_created_at_idx" ON "easy-and-tasty_recipe" USING btree ("created_at") WHERE "publishedAt" IS NOT NULL;