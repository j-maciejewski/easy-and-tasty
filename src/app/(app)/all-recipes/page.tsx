import {
  getFirstAllRecipesPage,
  getSeoMetadata,
  getTotalRecipesCount,
} from "@/lib/data";

import { RecipeListing } from "../taxonomy";

const description =
  "Every recipe on the site, newest first. Sort them however suits you.";

export const generateMetadata = () =>
  getSeoMetadata("recipes", "All recipes", "/all-recipes", description);

export default async function () {
  const [recipesCount, initialPage] = await Promise.all([
    getTotalRecipesCount(),
    getFirstAllRecipesPage(),
  ]);

  return (
    <RecipeListing
      breadcrumbs={[{ label: "All recipes", href: "/all-recipes" }]}
      title="All recipes"
      description={description}
      recipesCount={recipesCount}
      list={{
        type: "all",
        initialPage,
      }}
    />
  );
}
