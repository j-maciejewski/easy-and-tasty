CREATE TYPE "public"."report_reason" AS ENUM('amount', 'step', 'typo', 'other');--> statement-breakpoint
CREATE TABLE "easy-and-tasty_recipe_report" (
	"id" serial PRIMARY KEY NOT NULL,
	"recipe_id" integer NOT NULL,
	"reason" "report_reason",
	"message" varchar(500) NOT NULL,
	"created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"resolved_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_report" ADD CONSTRAINT "recipe_report_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."easy-and-tasty_recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "recipe_report_recipe_idx" ON "easy-and-tasty_recipe_report" USING btree ("recipe_id");