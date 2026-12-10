"use client";

import { createContext, ReactNode, use, useMemo, useState } from "react";

import { api } from "@/trpc/react";
import { useBroadcastChannel } from "@/utils/dashboard/useBroadcast";

interface ICuisinesContext {
  initialCuisines: Promise<CuisineWithCount[]>;
  refreshedCuisines: CuisineWithCount[] | null;
  cuisinesLoading: boolean;
  refreshCuisines: () => Promise<void>;
}

const CuisinesContext = createContext<ICuisinesContext | null>(null);

const CuisinesProvider = ({
  cuisines: initialCuisines,
  children,
}: {
  children: ReactNode;
  cuisines: Promise<CuisineWithCount[]>;
}) => {
  const [refreshedCuisines, setRefreshedCuisines] = useState<
    CuisineWithCount[] | null
  >(null);
  const { isFetching, refetch } = api.authorized.cuisine.getCuisines.useQuery(
    undefined,
    {
      enabled: false,
    },
  );

  const broadcast = useBroadcastChannel<CuisineWithCount>(
    "cuisines-sync",
    setRefreshedCuisines,
  );

  const refreshCuisines = async () => {
    const result = await refetch();

    if (result.data) {
      setRefreshedCuisines(result.data);
      broadcast(result.data);
    }
  };

  return (
    <CuisinesContext
      value={{
        initialCuisines,
        refreshedCuisines,
        cuisinesLoading: isFetching,
        refreshCuisines,
      }}
    >
      {children}
    </CuisinesContext>
  );
};

const useCuisines = () => {
  const { initialCuisines, refreshedCuisines, cuisinesLoading } =
    use(CuisinesContext)!;
  const list = refreshedCuisines ?? use(initialCuisines);
  const cuisines = useMemo(
    () => new Map(list.map((cuisine) => [cuisine.id, cuisine])),
    [list],
  );

  return { cuisines, cuisinesLoading };
};

export { CuisinesContext, CuisinesProvider, useCuisines };
