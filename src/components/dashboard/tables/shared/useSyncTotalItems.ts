import { use, useEffect } from "react";

import { PaginationContext } from "@/context";

/**
 * Also leaves a page that no longer has rows, e.g. after deleting the last ones. `trigger`
 * decides when to re-check.
 */
export const useSyncTotalItems = (
  total: number | undefined,
  { trigger = total, toFirstPage = false } = {} as {
    trigger?: unknown;
    toFirstPage?: boolean;
  },
) => {
  const { pagination, setTotalItemsCount, handleChangePage } =
    use(PaginationContext)!;

  // biome-ignore lint/correctness/useExhaustiveDependencies: only react to new result data
  useEffect(() => {
    if (total === undefined) return;

    setTotalItemsCount(total);

    if (
      pagination.currentPage > 1 &&
      (pagination.currentPage - 1) * pagination.itemsPerPage >= total
    )
      handleChangePage(
        toFirstPage
          ? 1
          : Math.max(1, Math.ceil(total / pagination.itemsPerPage)),
        true,
      );
  }, [trigger]);
};
