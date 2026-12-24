CREATE TYPE "public"."course" AS ENUM('starter', 'main', 'side', 'dessert', 'drink');--> statement-breakpoint
ALTER TYPE "public"."staticPageType" ADD VALUE 'menus';--> statement-breakpoint
CREATE TABLE "easy-and-tasty_menu_recipe" (
	"menu_id" integer NOT NULL,
	"recipe_id" integer NOT NULL,
	"course" "course" NOT NULL,
	"position" smallint NOT NULL,
	CONSTRAINT "menu_recipe_pk" PRIMARY KEY("menu_id","recipe_id")
);
--> statement-breakpoint
CREATE TABLE "easy-and-tasty_menu" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(256) NOT NULL,
	"slug" varchar(256) NOT NULL,
	"description" varchar(1024) NOT NULL,
	"image" varchar(1024) NOT NULL,
	"created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updatedAt" timestamp with time zone,
	"publishedAt" timestamp with time zone,
	CONSTRAINT "easy-and-tasty_menu_title_unique" UNIQUE("title"),
	CONSTRAINT "easy-and-tasty_menu_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_menu_recipe" ADD CONSTRAINT "menu_recipe_menu_id_fk" FOREIGN KEY ("menu_id") REFERENCES "public"."easy-and-tasty_menu"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_menu_recipe" ADD CONSTRAINT "menu_recipe_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."easy-and-tasty_recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "menu_recipe_recipe_idx" ON "easy-and-tasty_menu_recipe" USING btree ("recipe_id");