"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import { useTRPC } from "@/trpc/react";

export const BrokenContentCount = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { data: count } = useQuery(
    api.authorized.brokenContent.getBrokenContent.queryOptions(undefined, {
      select: (items) => items.length,
    }),
  );

  // The sidebar never remounts, and almost any dashboard edit can change the count
  useEffect(
    () =>
      queryClient.getMutationCache().subscribe((event) => {
        if (event.type === "updated" && event.action.type === "success")
          void queryClient.invalidateQueries(
            api.authorized.brokenContent.getBrokenContent.pathFilter(),
          );
      }),
    [api, queryClient],
  );

  return count ? (
    <span className="text-xs font-medium tabular-nums group-data-[collapsible=icon]:hidden">
      {count}
    </span>
  ) : null;
};
