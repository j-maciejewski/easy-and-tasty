"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import { useTRPC } from "@/trpc/react";
import { hasRecipeFilters, parseRecipeFilters } from "@/utils/recipeFilters";

export const RecipesCount = ({ count }: { count?: number }) => (
  <p className="text-muted-foreground mb-6 min-h-5 text-sm" aria-live="polite">
    {count !== undefined && `${count} ${count === 1 ? "recipe" : "recipes"}`}
  </p>
);

export const FilteredRecipesCount = ({ total }: { total: number }) => {
  const api = useTRPC();
  const searchParams = useSearchParams();
  const filters = parseRecipeFilters((name) => searchParams.getAll(name));
  const isFiltered = hasRecipeFilters(filters);
  const { data } = useQuery(
    api.public.recipe.getTotalRecipesCount.queryOptions(filters, {
      enabled: isFiltered,
      placeholderData: keepPreviousData,
    }),
  );

  return <RecipesCount count={isFiltered ? data : total} />;
};
