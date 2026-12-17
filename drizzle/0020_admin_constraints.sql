ALTER TABLE "easy-and-tasty_seo" DROP CONSTRAINT "easy-and-tasty_seo_title_unique";--> statement-breakpoint
DROP INDEX "recipe_category_category_recipe_idx";--> statement-breakpoint
DROP INDEX "recipe_cuisine_cuisine_recipe_idx";--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article" ALTER COLUMN "content" SET DATA TYPE text;--> statement-breakpoint
DELETE FROM "easy-and-tasty_recipe_category" a USING "easy-and-tasty_recipe_category" b WHERE a.category_id = b.category_id AND a.recipe_id = b.recipe_id AND a.id > b.id;--> statement-breakpoint
DELETE FROM "easy-and-tasty_recipe_cuisine" a USING "easy-and-tasty_recipe_cuisine" b WHERE a.cuisine_id = b.cuisine_id AND a.recipe_id = b.recipe_id AND a.id > b.id;--> statement-breakpoint
CREATE UNIQUE INDEX "recipe_category_category_recipe_idx" ON "easy-and-tasty_recipe_category" USING btree ("category_id","recipe_id");--> statement-breakpoint
CREATE UNIQUE INDEX "recipe_cuisine_cuisine_recipe_idx" ON "easy-and-tasty_recipe_cuisine" USING btree ("cuisine_id","recipe_id");