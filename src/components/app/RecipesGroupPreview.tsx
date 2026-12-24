import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { RecipeCard } from "@/components/app/RecipeCards";
import { getRecipesByCategory, getRecipesByCuisine } from "@/lib/data";

import { cardGridClassName } from "./cardGrid";
import { SectionHeading } from "./SectionHeading";

interface RecipesGroupPreviewProps {
  taxonomy: "categories" | "cuisines";
  group: { name: string; slug: string; description?: string };
}

export const RecipesGroupPreview = async ({
  taxonomy,
  group: { name, slug, description },
}: RecipesGroupPreviewProps) => {
  const recipes = await (taxonomy === "cuisines"
    ? getRecipesByCuisine(slug)
    : getRecipesByCategory(slug));

  if (!recipes.length) return null;

  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-6">
        <SectionHeading
          heading={name}
          subheading={description}
          className="mb-0!"
        />
        <Link
          href={`/${taxonomy}/${slug}`}
          className="group hover:text-primary flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-colors"
        >
          View all
          <span className="sr-only"> {name} recipes</span>
          <ArrowRight className="size-4 stroke-[2px] transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <div className={cardGridClassName}>
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
};
