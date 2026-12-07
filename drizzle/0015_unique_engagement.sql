-- Remove duplicate engagement rows before adding the unique indexes.
-- Likes and bookmarks: keep the earliest row (lowest id) per user and target.
DELETE FROM "easy-and-tasty_comment_like" a USING "easy-and-tasty_comment_like" b
WHERE a."user_id" = b."user_id" AND a."comment_id" = b."comment_id" AND a."id" > b."id";--> statement-breakpoint
DELETE FROM "easy-and-tasty_article_comment_like" a USING "easy-and-tasty_article_comment_like" b
WHERE a."user_id" = b."user_id" AND a."article_comment_id" = b."article_comment_id" AND a."id" > b."id";--> statement-breakpoint
DELETE FROM "easy-and-tasty_recipe_bookmark" a USING "easy-and-tasty_recipe_bookmark" b
WHERE a."user_id" = b."user_id" AND a."recipe_id" = b."recipe_id" AND a."id" > b."id";--> statement-breakpoint
-- Ratings: keep the most recent row (highest id), i.e. the user's latest score.
DELETE FROM "easy-and-tasty_recipe_rating" a USING "easy-and-tasty_recipe_rating" b
WHERE a."user_id" = b."user_id" AND a."recipe_id" = b."recipe_id" AND a."id" < b."id";--> statement-breakpoint
CREATE UNIQUE INDEX "article_comment_like_user_comment_idx" ON "easy-and-tasty_article_comment_like" USING btree ("user_id","article_comment_id");--> statement-breakpoint
CREATE UNIQUE INDEX "comment_like_user_comment_idx" ON "easy-and-tasty_comment_like" USING btree ("user_id","comment_id");--> statement-breakpoint
CREATE UNIQUE INDEX "recipe_bookmark_user_recipe_idx" ON "easy-and-tasty_recipe_bookmark" USING btree ("user_id","recipe_id");--> statement-breakpoint
CREATE UNIQUE INDEX "recipe_rating_user_recipe_idx" ON "easy-and-tasty_recipe_rating" USING btree ("user_id","recipe_id");