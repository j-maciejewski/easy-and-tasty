ALTER TABLE "easy-and-tasty_article_comment_like" DROP CONSTRAINT "article_comment_like_article_comment_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_comment_like" DROP CONSTRAINT "comment_like_comment_id_fk";
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment" ADD COLUMN "parent_id" integer;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_comment" ADD COLUMN "parent_id" integer;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment_like" ADD CONSTRAINT "article_comment_like_article_comment_id_fk" FOREIGN KEY ("article_comment_id") REFERENCES "public"."easy-and-tasty_article_comment"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_article_comment" ADD CONSTRAINT "article_comment_parent_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."easy-and-tasty_article_comment"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_comment_like" ADD CONSTRAINT "comment_like_comment_id_fk" FOREIGN KEY ("comment_id") REFERENCES "public"."easy-and-tasty_comment"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_comment" ADD CONSTRAINT "comment_parent_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."easy-and-tasty_comment"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "article_comment_parent_idx" ON "easy-and-tasty_article_comment" USING btree ("parent_id","created_at");--> statement-breakpoint
CREATE INDEX "comment_parent_idx" ON "easy-and-tasty_comment" USING btree ("parent_id","created_at");