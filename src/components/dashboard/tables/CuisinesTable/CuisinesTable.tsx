"use client";

import { CuisineForm } from "@/components/dashboard/forms";
import { useCuisines } from "@/context";
import { useCuisinesActions } from "@/utils/dashboard";

import { TaxonomyTable } from "../shared";

export const CuisinesTable = () => {
  const { cuisines, cuisinesLoading } = useCuisines();
  const actions = useCuisinesActions();

  return (
    <TaxonomyTable
      noun="cuisine"
      plural="cuisines"
      items={cuisines}
      isLoading={cuisinesLoading}
      actions={actions}
      renderForm={(cuisineId, onSubmit) => (
        <CuisineForm cuisineId={cuisineId} onSubmit={onSubmit} />
      )}
    />
  );
};
