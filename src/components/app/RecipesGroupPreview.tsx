import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { RecipeCard } from "@/components/app/RecipeCards";
import { getRecipesByCategory, getRecipesByCuisine } from "@/lib/data";

import { SectionHeading } from "./SectionHeading";

interface Group {
  name: string;
  slug: string;
  description?: string;
}

type RecipesGroupPreviewProps = { category: Group } | { cuisine: Group };

export const RecipesGroupPreview = async (props: RecipesGroupPreviewProps) => {
  const isCuisine = "cuisine" in props;
  const { name, description, slug } = isCuisine
    ? props.cuisine
    : props.category;
  const href = `/${isCuisine ? "cuisines" : "categories"}/${slug}`;
  const recipes = await (isCuisine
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
          href={href}
          className="group hover:text-primary flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-colors"
        >
          View all
          <span className="sr-only"> {name} recipes</span>
          <ArrowRight className="size-4 stroke-[2px] transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
};
