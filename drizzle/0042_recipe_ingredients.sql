CREATE TABLE "easy-and-tasty_recipe_ingredient" (
	"recipe_id" integer NOT NULL,
	"ingredient" varchar(64) NOT NULL,
	"main" boolean NOT NULL,
	CONSTRAINT "recipe_ingredient_pk" PRIMARY KEY("recipe_id","ingredient")
);
--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe_ingredient" ADD CONSTRAINT "recipe_ingredient_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."easy-and-tasty_recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "recipe_ingredient_ingredient_idx" ON "easy-and-tasty_recipe_ingredient" USING btree ("ingredient");