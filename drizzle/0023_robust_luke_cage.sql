-- The old names are the generated ones cut to Postgres's 63-character limit
ALTER TABLE "easy-and-tasty_article_comment_like" RENAME CONSTRAINT "easy-and-tasty_article_comment_like_user_id_easy-and-tasty_user" TO "article_comment_like_user_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment_like" RENAME CONSTRAINT "easy-and-tasty_article_comment_like_article_comment_id_easy-and" TO "article_comment_like_article_comment_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment" RENAME CONSTRAINT "easy-and-tasty_article_comment_user_id_easy-and-tasty_user_id_f" TO "article_comment_user_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment" RENAME CONSTRAINT "easy-and-tasty_article_comment_article_id_easy-and-tasty_articl" TO "article_comment_article_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_comment_like" RENAME CONSTRAINT "easy-and-tasty_comment_like_comment_id_easy-and-tasty_comment_i" TO "comment_like_comment_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_bookmark" RENAME CONSTRAINT "easy-and-tasty_recipe_bookmark_user_id_easy-and-tasty_user_id_f" TO "recipe_bookmark_user_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_bookmark" RENAME CONSTRAINT "easy-and-tasty_recipe_bookmark_recipe_id_easy-and-tasty_recipe_" TO "recipe_bookmark_recipe_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_category" RENAME CONSTRAINT "easy-and-tasty_recipe_category_category_id_easy-and-tasty_categ" TO "recipe_category_category_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_category" RENAME CONSTRAINT "easy-and-tasty_recipe_category_recipe_id_easy-and-tasty_recipe_" TO "recipe_category_recipe_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_cuisine" RENAME CONSTRAINT "easy-and-tasty_recipe_cuisine_cuisine_id_easy-and-tasty_cuisine" TO "recipe_cuisine_cuisine_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_cuisine" RENAME CONSTRAINT "easy-and-tasty_recipe_cuisine_recipe_id_easy-and-tasty_recipe_i" TO "recipe_cuisine_recipe_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_rating" RENAME CONSTRAINT "easy-and-tasty_recipe_rating_recipe_id_easy-and-tasty_recipe_id" TO "recipe_rating_recipe_id_fk";
