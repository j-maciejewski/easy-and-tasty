"use client";

import { ListFilter } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";

import { getFilteredPath } from "@/utils/recipeFilters";

import { EmptyState } from "./EmptyState";

export const NoFilteredRecipes = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <EmptyState
      icon={ListFilter}
      title="No recipes match these filters"
      description="Try fewer diet labels, more time or another difficulty."
      action={{
        label: "Clear all filters",
        href: getFilteredPath(pathname, searchParams, {}),
      }}
    />
  );
};
