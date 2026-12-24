import "server-only";

import { cache } from "react";

import { api } from "@/trpc/server";
import {
  MIN_SEARCH_LENGTH,
  normalizeSearchQuery,
  parseRecipeFilters,
  type RecipeFilters,
} from "@/utils";

export const SEARCH_PAGE_SIZE = 12;

type SearchParams = Record<string, string | string[] | undefined>;

const readParam = (value: string | string[] | undefined) =>
  [value ?? []].flat();

// Shared by generateMetadata and the page, so a request queries once; `cache`
// compares arguments by identity, hence the string. Not wrapped in `use cache`:
// every distinct query would be its own entry.
const getFirstSearchPage = cache((query: string, filters: string) =>
  query.length < MIN_SEARCH_LENGTH
    ? null
    : api.public.recipe.searchRecipes({
        ...(JSON.parse(filters) as RecipeFilters),
        query,
        limit: SEARCH_PAGE_SIZE,
      }),
);

export const getSearch = async (searchParams: Promise<SearchParams>) => {
  const params = await searchParams;
  const query = normalizeSearchQuery(readParam(params.q)[0] ?? "");
  const filters = parseRecipeFilters((name) => readParam(params[name]));

  return {
    query,
    filters,
    results: await getFirstSearchPage(query, JSON.stringify(filters)),
  };
};
