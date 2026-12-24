"use client";

import { useQuery } from "@tanstack/react-query";
import {
  type Context,
  createContext,
  type ReactNode,
  use,
  useState,
} from "react";

import { useTRPC } from "@/trpc/react";
import { useBroadcastChannel } from "@/utils/dashboard";

type ListContextValue<T> = {
  initial: Promise<T[]>;
  refreshed: T[] | null;
  isFetching: boolean;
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
  const [refreshed, setRefreshed] = useState<T[] | null>(null);
  const broadcast = useBroadcastChannel<T>(channelName, setRefreshed);

  const refresh = async () => {
    const { data } = await refetch();
    if (!data) return;
    setRefreshed(data);
    broadcast(data);
  };

  return (
    <ListContext value={{ initial, refreshed, isFetching, refresh }}>
      {children}
    </ListContext>
  );
}

function useList<T extends { id: number }>(
  context: Context<ListContextValue<T> | null>,
) {
  const { initial, refreshed, isFetching } = use(context)!;
  const list = refreshed ?? use(initial);
  return { items: new Map(list.map((item) => [item.id, item])), isFetching };
}

export const CategoriesProvider = ({
  categories,
  children,
}: {
  categories: Promise<CategoryWithCount[]>;
  children: ReactNode;
}) => {
  const api = useTRPC();

  return (
    <ListProvider
      context={CategoriesContext}
      channelName="categories-sync"
      query={useQuery(
        api.authorized.category.getCategories.queryOptions(undefined, {
          enabled: false,
        }),
      )}
      initial={categories}
    >
      {children}
    </ListProvider>
  );
};

export const CuisinesProvider = ({
  cuisines,
  children,
}: {
  cuisines: Promise<CuisineWithCount[]>;
  children: ReactNode;
}) => {
  const api = useTRPC();

  return (
    <ListProvider
      context={CuisinesContext}
      channelName="cuisines-sync"
      query={useQuery(
        api.authorized.cuisine.getCuisines.queryOptions(undefined, {
          enabled: false,
        }),
      )}
      initial={cuisines}
    >
      {children}
    </ListProvider>
  );
};

export const useCategories = () => {
  const { items, isFetching } = useList(CategoriesContext);
  return { categories: items, categoriesFetching: isFetching };
};

export const useCuisines = () => {
  const { items, isFetching } = useList(CuisinesContext);
  return { cuisines: items, cuisinesFetching: isFetching };
};

export const useRefreshCategories = () => use(CategoriesContext)!.refresh;
export const useRefreshCuisines = () => use(CuisinesContext)!.refresh;
