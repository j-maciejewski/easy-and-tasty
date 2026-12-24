"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { RECIPE_SORT_LABELS, RECIPE_SORTS } from "@/constants/recipeSorts";
import { parseRecipeSort } from "@/utils/recipeFilters";

import { FilterSelect } from "./FilterSelect";

export const SortSelect = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sortBy = parseRecipeSort(searchParams.get("sortBy"));

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sortBy", value);

    router.push(pathname + "?" + params.toString());
  };

  return (
    <FilterSelect
      label="Sort recipes"
      prefix="Sort:"
      value={sortBy}
      text={RECIPE_SORT_LABELS[sortBy]}
      options={RECIPE_SORTS.map((sort) => ({
        value: sort,
        label: RECIPE_SORT_LABELS[sort],
      }))}
      onChange={handleChange}
      className="w-44"
    />
  );
};
