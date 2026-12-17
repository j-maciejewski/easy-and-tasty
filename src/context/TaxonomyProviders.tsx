"use client";

import { type Context, createContext, type ReactNode, use } from "react";

import { api } from "@/trpc/react";

import { useListById, useSyncedList } from "./useSyncedList";

type ListContextValue<T> = {
  initial: Promise<T[]>;
  refreshed: T[] | null;
  isLoading: boolean;
  refresh: () => Promise<void>;
};

const CategoriesContext =
  createContext<ListContextValue<CategoryWithCount> | null>(null);
const CuisinesContext =
  createContext<ListContextValue<CuisineWithCount> | null>(null);

function ListProvider<T extends { id: number }>({
  context: ListContext,
  channelName,
  query: { isFetching, refetch },
  initial,
  children,
}: {
  context: Context<ListContextValue<T> | null>;
  channelName: string;
  query: { isFetching: boolean; refetch: () => Promise<{ data?: T[] }> };
  initial: Promise<T[]>;
  children: ReactNode;
}) {
  const { refreshed, refresh } = useSyncedList(channelName, refetch);

  return (
    <ListContext value={{ initial, refreshed, isLoading: isFetching, refresh }}>
      {children}
    </ListContext>
  );
}

function useList<T extends { id: number }>(
  context: Context<ListContextValue<T> | null>,
) {
  const { initial, refreshed, isLoading } = use(context)!;
  return { items: useListById(initial, refreshed), isLoading };
}

export const CategoriesProvider = ({
  categories,
  children,
}: {
  categories: Promise<CategoryWithCount[]>;
  children: ReactNode;
}) => (
  <ListProvider
    context={CategoriesContext}
    channelName="categories-sync"
    query={api.authorized.category.getCategories.useQuery(undefined, {
      enabled: false,
    })}
    initial={categories}
  >
    {children}
  </ListProvider>
);

export const CuisinesProvider = ({
  cuisines,
  children,
}: {
  cuisines: Promise<CuisineWithCount[]>;
  children: ReactNode;
}) => (
  <ListProvider
    context={CuisinesContext}
    channelName="cuisines-sync"
    query={api.authorized.cuisine.getCuisines.useQuery(undefined, {
      enabled: false,
    })}
    initial={cuisines}
  >
    {children}
  </ListProvider>
);

export const useCategories = () => {
  const { items, isLoading } = useList(CategoriesContext);
  return { categories: items, categoriesLoading: isLoading };
};

export const useCuisines = () => {
  const { items, isLoading } = useList(CuisinesContext);
  return { cuisines: items, cuisinesLoading: isLoading };
};

export const useRefreshCategories = () => use(CategoriesContext)!.refresh;
export const useRefreshCuisines = () => use(CuisinesContext)!.refresh;
