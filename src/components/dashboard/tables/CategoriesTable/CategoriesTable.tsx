"use client";

import { CategoryForm } from "@/components/dashboard/forms";
import { useCategories } from "@/context";
import { useCategoriesActions } from "@/utils/dashboard";

import { TaxonomyTable } from "../shared";

export const CategoriesTable = () => {
  const { categories, categoriesLoading } = useCategories();
  const actions = useCategoriesActions();

  return (
    <TaxonomyTable
      noun="category"
      plural="categories"
      items={categories}
      isLoading={categoriesLoading}
      actions={actions}
      renderForm={(categoryId, onSubmit) => (
        <CategoryForm categoryId={categoryId} onSubmit={onSubmit} />
      )}
    />
  );
};
