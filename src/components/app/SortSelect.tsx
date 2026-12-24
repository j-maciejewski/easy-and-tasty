"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { RECIPE_SORT_LABELS, RECIPE_SORTS } from "@/constants/recipeSorts";
import { parseRecipeSort } from "@/utils/recipeFilters";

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
    <Select onValueChange={handleChange} value={sortBy}>
      <SelectTrigger
        aria-label="Sort recipes"
        className="bg-muted w-44 rounded-xl border-transparent px-4 data-[size=default]:h-10"
      >
        <span className="text-muted-foreground">Sort:</span>
        <SelectValue placeholder="Newest" />
      </SelectTrigger>
      <SelectContent>
        {RECIPE_SORTS.map((sort) => (
          <SelectItem key={sort} value={sort}>
            {RECIPE_SORT_LABELS[sort]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
