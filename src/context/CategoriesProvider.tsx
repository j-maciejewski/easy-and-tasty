"use client";

import { createContext, ReactNode, use, useMemo, useState } from "react";

import { api } from "@/trpc/react";
import { useBroadcastChannel } from "@/utils/dashboard/useBroadcast";

interface ICategoriesContext {
  initialCategories: Promise<CategoryWithCount[]>;
  refreshedCategories: CategoryWithCount[] | null;
  categoriesLoading: boolean;
  refreshCategories: () => Promise<void>;
}

const CategoriesContext = createContext<ICategoriesContext | null>(null);

const CategoriesProvider = ({
  categories: initialCategories,
  children,
}: {
  children: ReactNode;
  categories: Promise<CategoryWithCount[]>;
}) => {
  const [refreshedCategories, setRefreshedCategories] = useState<
    CategoryWithCount[] | null
  >(null);
  const { isFetching, refetch } =
    api.authorized.category.getCategories.useQuery(undefined, {
      enabled: false,
    });

  const broadcast = useBroadcastChannel<CategoryWithCount>(
    "categories-sync",
    setRefreshedCategories,
  );

  const refreshCategories = async () => {
    const result = await refetch();

    if (result.data) {
      setRefreshedCategories(result.data);
      broadcast(result.data);
    }
  };

  return (
    <CategoriesContext
      value={{
        initialCategories,
        refreshedCategories,
        categoriesLoading: isFetching,
        refreshCategories,
      }}
    >
      {children}
    </CategoriesContext>
  );
};

const useCategories = () => {
  const { initialCategories, refreshedCategories, categoriesLoading } =
    use(CategoriesContext)!;
  const list = refreshedCategories ?? use(initialCategories);
  const categories = useMemo(
    () => new Map(list.map((category) => [category.id, category])),
    [list],
  );

  return { categories, categoriesLoading };
};

export { CategoriesContext, CategoriesProvider, useCategories };
