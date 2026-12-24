import { notFound } from "next/navigation";

import { RecipeForm, ResetOnVisit } from "@/components/dashboard";
import { parseId } from "@/lib/utils";
import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";

export default async function ({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const recipe = await getQueryClient().query(
    trpc.authorized.recipe.getRecipe.queryOptions(id),
  );
  if (!recipe) notFound();

  return (
    <HydrateClient>
      <ResetOnVisit>
        <RecipeForm recipeId={id} />
      </ResetOnVisit>
    </HydrateClient>
  );
}
