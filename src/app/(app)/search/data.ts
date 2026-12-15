import "server-only";

import { cache } from "react";

import { api } from "@/trpc/server";
import { MIN_SEARCH_LENGTH, normalizeSearchQuery } from "@/utils/searchQuery";

export const SEARCH_PAGE_SIZE = 12;

export const readSearchParam = (value: string | string[] | undefined) =>
  normalizeSearchQuery(Array.isArray(value) ? (value[0] ?? "") : (value ?? ""));

// Shared by generateMetadata and the page, so a request queries once. Not
// wrapped in unstable_cache: every distinct query would be its own entry.
export const getFirstSearchPage = cache(async (query: string) =>
  query.length < MIN_SEARCH_LENGTH
    ? null
    : api.public.recipe.searchRecipes({ query, limit: SEARCH_PAGE_SIZE }),
);
