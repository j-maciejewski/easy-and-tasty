"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import { useAvoidInput } from "@/context/avoided";
import { useTRPC } from "@/trpc/react";
import { countNoun } from "@/utils/countNoun";
import { hasRecipeFilters, parseRecipeFilters } from "@/utils/recipeFilters";

export const RecipesCount = ({ count }: { count?: number }) => (
  <p className="text-muted-foreground mb-6 min-h-5 text-sm" aria-live="polite">
    {count !== undefined && countNoun(count, "recipe")}
  </p>
);

interface FilteredRecipesCountProps {
  total: number;
  /** The category, cuisine or ingredient counted; without one, all recipes with the URL's filters */
  list?: { type: "category" | "cuisine" | "ingredient"; slug: string };
}

export const FilteredRecipesCount = ({
  total,
  list,
}: FilteredRecipesCountProps) => {
  const api = useTRPC();
  const searchParams = useSearchParams();
  const avoidInput = useAvoidInput();
  const filters = list
    ? {}
    : parseRecipeFilters((name) => searchParams.getAll(name));
  const isFiltered = hasRecipeFilters(filters) || !!avoidInput.avoid;
  const { data } = useQuery(
    api.public.recipe.getTotalRecipesCount.queryOptions(
      { ...filters, ...avoidInput, list },
      { enabled: isFiltered, placeholderData: keepPreviousData },
    ),
  );

  return (
    <div className={avoidInput.avoid ? undefined : "in-data-avoided:invisible"}>
      <RecipesCount count={isFiltered ? data : total} />
    </div>
  );
};
