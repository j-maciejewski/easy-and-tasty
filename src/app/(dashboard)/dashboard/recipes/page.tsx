import { RecipesTable } from "@/components/dashboard/tables/RecipesTable/RecipesTable";
import { HydrateClient, trpc } from "@/trpc/server";
import {
  getRecipesTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard/tableParams";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  void trpc.authorized.recipe.getRecipes.prefetch(getRecipesTableInput(state));

  return (
    <HydrateClient>
      <RecipesTable />
    </HydrateClient>
  );
}
