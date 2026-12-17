CREATE EXTENSION IF NOT EXISTS pg_trgm;--> statement-breakpoint
CREATE INDEX "article_comment_user_idx" ON "easy-and-tasty_article_comment" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "article_comment_text_trgm_idx" ON "easy-and-tasty_article_comment" USING gin ("text" gin_trgm_ops);--> statement-breakpoint
CREATE INDEX "comment_user_idx" ON "easy-and-tasty_comment" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "comment_text_trgm_idx" ON "easy-and-tasty_comment" USING gin ("text" gin_trgm_ops);