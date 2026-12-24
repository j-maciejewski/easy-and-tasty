import { MIN_INGREDIENT_RECIPES } from "@/constants/ingredients";
import { getIngredientRecipesCount, getListedIngredients } from "@/lib/data";
import { withPlaceholderParam } from "@/lib/utils";

import { getTaxonomyItemMetadata, TaxonomyRecipesPage } from "../../taxonomy";

// Unknown slugs wait for their static render instead of getting the App Shell
// first, so notFound() still answers 404.
export const ensureStatic = "navigation";

export const generateMetadata = async ({
  params,
}: PageProps<"/ingredients/[slug]">) => {
  const recipesCount = await getIngredientRecipesCount((await params).slug);

  return {
    ...(await getTaxonomyItemMetadata("ingredients", params)),
    ...(recipesCount < MIN_INGREDIENT_RECIPES && {
      robots: { index: false, follow: true },
    }),
  };
};

export const generateStaticParams = async () =>
  withPlaceholderParam(
    (await getListedIngredients()).map(({ slug }) => ({ slug })),
    { slug: "_" },
  );

export default function ({ params }: PageProps<"/ingredients/[slug]">) {
  return <TaxonomyRecipesPage taxonomy="ingredients" params={params} />;
}
