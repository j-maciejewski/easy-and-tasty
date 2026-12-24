import { PageHeader, RecipesTable } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getRecipesTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard";

export default async function ({
  searchParams,
}: PageProps<"/dashboard/recipes">) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  await prefetch(
    trpc.authorized.recipe.getRecipes.queryOptions(getRecipesTableInput(state)),
  );

  return (
    <HydrateClient>
      <PageHeader
        title="Recipes"
        description="Create, edit and publish recipes."
      />
      <RecipesTable />
    </HydrateClient>
  );
}
