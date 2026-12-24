CREATE TYPE "public"."budget" AS ENUM('cheap', 'medium', 'pricey');--> statement-breakpoint
CREATE TYPE "public"."diet" AS ENUM('vegetarian', 'vegan', 'gluten-free', 'dairy-free');--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "diets" "diet"[] DEFAULT '{}' NOT NULL;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "budget" "budget";--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "prep_time" integer;--> statement-breakpoint
ALTER TABLE "easy-and-tasty_recipe" ADD COLUMN "cook_time" integer;