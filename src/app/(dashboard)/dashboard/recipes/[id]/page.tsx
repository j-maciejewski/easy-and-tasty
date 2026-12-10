import { notFound } from "next/navigation";

import { RecipeForm } from "@/components/dashboard/forms/RecipeForm";
import { parseId } from "@/lib/utils";
import { api, getQueryClient, getQueryKey, HydrateClient } from "@/trpc/server";

export default async function ({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const recipe = await getQueryClient().fetchQuery({
    queryKey: getQueryKey("authorized.recipe.getRecipe", id),
    queryFn: () => api.authorized.recipe.getRecipe(id),
  });
  if (!recipe) notFound();

  return (
    <HydrateClient>
      <RecipeForm recipeId={id} />
    </HydrateClient>
  );
}
