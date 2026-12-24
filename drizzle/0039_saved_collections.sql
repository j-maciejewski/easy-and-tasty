CREATE TABLE "easy-and-tasty_collection_bookmark" (
	"collection_id" integer NOT NULL,
	"bookmark_id" integer NOT NULL,
	CONSTRAINT "collection_bookmark_pk" PRIMARY KEY("collection_id","bookmark_id")
);
--> statement-breakpoint
CREATE TABLE "easy-and-tasty_collection" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"name" varchar(64) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_collection_bookmark" ADD CONSTRAINT "collection_bookmark_collection_id_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."easy-and-tasty_collection"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_collection_bookmark" ADD CONSTRAINT "collection_bookmark_bookmark_id_fk" FOREIGN KEY ("bookmark_id") REFERENCES "public"."easy-and-tasty_recipe_bookmark"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_collection" ADD CONSTRAINT "easy-and-tasty_collection_user_id_easy-and-tasty_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."easy-and-tasty_user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "collection_bookmark_bookmark_idx" ON "easy-and-tasty_collection_bookmark" USING btree ("bookmark_id");--> statement-breakpoint
CREATE UNIQUE INDEX "collection_user_name_lower_idx" ON "easy-and-tasty_collection" USING btree ("user_id",lower("name"));