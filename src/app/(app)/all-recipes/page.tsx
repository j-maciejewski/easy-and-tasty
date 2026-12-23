import {
  getFirstAllRecipesPage,
  getSeoMetadata,
  getTotalRecipesCount,
} from "@/lib/data";

import { RecipeListing } from "../taxonomy";

export const generateMetadata = () =>
  getSeoMetadata("recipes", "All recipes", "/all-recipes");

export default async function () {
  const [recipesCount, initialPage] = await Promise.all([
    getTotalRecipesCount(),
    getFirstAllRecipesPage(),
  ]);

  return (
    <RecipeListing
      breadcrumbs={[
        { label: "All recipes", href: "/all-recipes", active: true },
      ]}
      title="All recipes"
      description="Every recipe on the site, newest first. Sort them however suits you."
      recipesCount={recipesCount}
      list={{
        type: "all",
        initialPage,
      }}
    />
  );
}
