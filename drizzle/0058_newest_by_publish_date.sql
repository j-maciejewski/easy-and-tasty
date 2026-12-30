DROP INDEX "article_published_created_at_idx";--> statement-breakpoint
DROP INDEX "recipe_published_created_at_id_idx";--> statement-breakpoint
CREATE INDEX "article_published_at_idx" ON "easy-and-tasty_article" USING btree ("publishedAt") WHERE "publishedAt" IS NOT NULL;--> statement-breakpoint
CREATE INDEX "recipe_published_at_id_idx" ON "easy-and-tasty_recipe" USING btree ("publishedAt" DESC NULLS FIRST,"id" DESC NULLS FIRST) WHERE "publishedAt" IS NOT NULL;