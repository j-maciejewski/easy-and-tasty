import type { z } from "zod";

import { DIETS, type Diet } from "@/constants/diets";
import type { recipeDifficultyEnum } from "@/constants/homeSections";
import { RECIPE_SORTS, type RecipeSort } from "@/constants/recipeSorts";

type Difficulty = z.infer<typeof recipeDifficultyEnum>;

export type RecipeFilters = {
  /** A recipe must match all of them */
  diets?: Diet[];
  /** Total minutes */
  maxTime?: number;
  difficulty?: Difficulty;
};

export const DIFFICULTIES: readonly Difficulty[] = ["easy", "medium", "hard"];
export const MAX_TIMES: readonly number[] = [15, 30, 45, 60, 120];

/** Reads filters from the URL, ignoring values the filter bar doesn't offer */
export const parseRecipeFilters = (
  getAll: (name: string) => string[],
): RecipeFilters => {
  const requested = getAll("diet");
  const diets = DIETS.filter((diet) => requested.includes(diet));
  const maxTime = MAX_TIMES.find((time) => `${time}` === getAll("maxTime")[0]);
  const difficulty = DIFFICULTIES.find(
    (value) => value === getAll("difficulty")[0],
  );

  return {
    ...(diets.length > 0 && { diets }),
    ...(maxTime && { maxTime }),
    ...(difficulty && { difficulty }),
  };
};

/** The order a `sortBy` param asks for, or the default for anything unknown */
export const parseRecipeSort = (value: string | null): RecipeSort =>
  RECIPE_SORTS.find((sort) => sort === value) ?? "createdAt";

export const getRecipeFilterParams = ({
  diets = [],
  maxTime,
  difficulty,
}: RecipeFilters): [name: string, value: string][] => [
  ...diets.map((diet): [string, string] => ["diet", diet]),
  ...(maxTime ? [["maxTime", `${maxTime}`] as [string, string]] : []),
  ...(difficulty ? [["difficulty", difficulty] as [string, string]] : []),
];

export const hasRecipeFilters = (filters: RecipeFilters) =>
  getRecipeFilterParams(filters).length > 0;

/** The same page with its filters replaced; other params, like the sort order, stay */
export const getFilteredPath = (
  pathname: string,
  searchParams: URLSearchParams,
  filters: RecipeFilters,
) => {
  const params = new URLSearchParams(searchParams);
  for (const name of ["diet", "maxTime", "difficulty"]) params.delete(name);
  for (const [name, value] of getRecipeFilterParams(filters)) {
    params.append(name, value);
  }

  return params.size ? `${pathname}?${params}` : pathname;
};
