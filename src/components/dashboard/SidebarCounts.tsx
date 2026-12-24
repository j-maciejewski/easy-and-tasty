"use client";

import {
  type QueryFilters,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";

import { useTRPC } from "@/trpc/react";

// The sidebar never remounts, and almost any dashboard edit can change its counts
const useRefreshAfterEdits = (filter: QueryFilters) => {
  const queryClient = useQueryClient();

  useEffect(
    () =>
      queryClient.getMutationCache().subscribe((event) => {
        if (event.type === "updated" && event.action.type === "success")
          void queryClient.invalidateQueries(filter);
      }),
    [filter, queryClient],
  );
};

const Count = ({ count }: { count: number | undefined }) =>
  count ? (
    <span className="text-xs font-medium tabular-nums group-data-[collapsible=icon]:hidden">
      {count}
    </span>
  ) : null;

export const BrokenContentCount = () => {
  const api = useTRPC();
  const { data } = useQuery(
    api.authorized.brokenContent.getBrokenContent.queryOptions(undefined, {
      select: (items) => items.length,
    }),
  );
  useRefreshAfterEdits(
    api.authorized.brokenContent.getBrokenContent.pathFilter(),
  );

  return <Count count={data} />;
};

export const OpenReportsCount = () => {
  const api = useTRPC();
  const { data } = useQuery(api.authorized.report.getOpenCount.queryOptions());
  useRefreshAfterEdits(api.authorized.report.getOpenCount.pathFilter());

  return <Count count={data} />;
};
