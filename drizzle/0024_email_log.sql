CREATE TYPE "public"."email_status" AS ENUM('sent', 'failed', 'skipped');--> statement-breakpoint
CREATE TYPE "public"."email_type" AS ENUM('verification', 'account-exists', 'password-reset', 'test', 'custom', 'newsletter', 'broadcast');--> statement-breakpoint
CREATE TABLE "easy-and-tasty_email_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"type" "email_type" NOT NULL,
	"recipient" varchar(256) NOT NULL,
	"subject" varchar(256) NOT NULL,
	"status" "email_status" NOT NULL,
	"error" text,
	"created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX "email_log_created_at_idx" ON "easy-and-tasty_email_log" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "email_log_recipient_lower_idx" ON "easy-and-tasty_email_log" USING btree (lower("recipient"));