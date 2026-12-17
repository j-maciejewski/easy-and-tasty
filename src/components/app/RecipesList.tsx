import clsx from "clsx";

import {
  type RecipeCardProps,
  RecipeListItem,
} from "@/components/app/RecipeCards";

import { SectionHeading } from "./SectionHeading";

interface RecipesListProps {
  recipes: RecipeCardProps["recipe"][];
  heading: string;
  subheading?: string;
  className?: string;
}

export const RecipesList = ({
  recipes,
  className,
  heading,
  subheading,
}: RecipesListProps) => {
  return (
    <div className={clsx("@container", className)}>
      {recipes.length > 0 && (
        <>
          <SectionHeading heading={heading} subheading={subheading} />
          <div className="-mx-2 gap-1 @max-lg:flex @max-lg:flex-col @lg:grid @lg:grid-cols-2">
            {recipes.map((recipe) => (
              <RecipeListItem key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
