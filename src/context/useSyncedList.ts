"use client";

import { use, useMemo, useState } from "react";

import { useBroadcastChannel } from "@/utils/dashboard";

export function useSyncedList<T>(
  channelName: string,
  refetch: () => Promise<{ data?: T[] }>,
) {
  const [refreshed, setRefreshed] = useState<T[] | null>(null);
  const broadcast = useBroadcastChannel<T>(channelName, setRefreshed);

  const refresh = async () => {
    const result = await refetch();

    if (result.data) {
      setRefreshed(result.data);
      broadcast(result.data);
    }
  };

  return { refreshed, refresh };
}

export function useListById<T extends { id: number }>(
  initial: Promise<T[]>,
  refreshed: T[] | null,
) {
  const list = refreshed ?? use(initial);
  return useMemo(() => new Map(list.map((item) => [item.id, item])), [list]);
}
