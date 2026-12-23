"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { createContext, ReactNode, useState } from "react";

import { parseTableParams } from "@/utils/dashboard";

interface IPaginationContext {
  pagination: {
    itemsPerPage: number;
    currentPage: number;
    totalItemsCount: number;
  };
  sort: {
    key: string | null;
    order: "asc" | "desc";
  };
  /** `replace` for corrections the user didn't ask for, so Back doesn't land on them again. */
  handleChangePage: (page: number, replace?: boolean) => void;
  handleChangeLimit: (limit: number) => void;
  handleChangeSort: (key: string) => void;
  setTotalItemsCount: (count: number) => void;
}

const PaginationContext = createContext<IPaginationContext | null>(null);

const PaginationProvider = ({ children }: { children: ReactNode }) => {
  const [totalItemsCount, setTotalItemsCount] = useState(0);
  const router = useRouter();
  const searchParams = useSearchParams();

  const { itemsPerPage, currentPage, sortKey, sortOrder } =
    parseTableParams(searchParams);

  const pushParams = (
    update: (params: URLSearchParams) => void,
    replace = false,
  ) => {
    const newParams = new URLSearchParams(searchParams);
    update(newParams);
    router[replace ? "replace" : "push"](`?${newParams.toString()}`);
  };

  const handleChangePage = (page: number, replace = false) => {
    if (page === currentPage) return;

    pushParams((params) => {
      if (page === 1) params.delete("page");
      else params.set("page", page.toString());
    }, replace);
  };

  const handleChangeLimit = (limit: number) =>
    pushParams((params) => {
      params.delete("page");
      if (limit === 10) params.delete("limit");
      else params.set("limit", limit.toString());
    });

  const handleChangeSort = (key: string) =>
    pushParams((params) => {
      params.delete("page");

      if (sortKey !== key) {
        params.set("sortKey", key);
        params.delete("sortOrder");
      } else if (sortOrder === "asc") {
        params.set("sortOrder", "desc");
      } else {
        params.delete("sortKey");
        params.delete("sortOrder");
      }
    });

  const context: IPaginationContext = {
    pagination: { itemsPerPage, currentPage, totalItemsCount },
    sort: { key: sortKey, order: sortOrder },
    handleChangePage,
    handleChangeLimit,
    handleChangeSort,
    setTotalItemsCount,
  };

  return <PaginationContext value={context}>{children}</PaginationContext>;
};

export { PaginationContext, PaginationProvider };
