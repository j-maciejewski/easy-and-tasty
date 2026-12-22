"use client";

import { CategoryForm } from "@/components/dashboard/forms";
import { useCategories } from "@/context";
import { useCategoriesActions } from "@/utils/dashboard";

import { TaxonomyTable } from "../shared";

export const CategoriesTable = () => {
  const { categories, categoriesFetching } = useCategories();
  const actions = useCategoriesActions();

  return (
    <TaxonomyTable
      noun="category"
      plural="categories"
      items={categories}
      isFetching={categoriesFetching}
      actions={actions}
      renderForm={(categoryId, onSubmit) => (
        <CategoryForm categoryId={categoryId} onSubmit={onSubmit} />
      )}
    />
  );
};
