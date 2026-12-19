CREATE TABLE "easy-and-tasty_audit_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text,
	"action" varchar(128) NOT NULL,
	"entity_type" varchar(32) NOT NULL,
	"entity_id" varchar(128),
	"summary" jsonb,
	"created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_audit_log" ADD CONSTRAINT "easy-and-tasty_audit_log_user_id_easy-and-tasty_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."easy-and-tasty_user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "audit_log_created_at_idx" ON "easy-and-tasty_audit_log" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "audit_log_user_idx" ON "easy-and-tasty_audit_log" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "audit_log_entity_idx" ON "easy-and-tasty_audit_log" USING btree ("entity_type","created_at");