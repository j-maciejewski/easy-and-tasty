"use client";

import { use, useMemo } from "react";

import {
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  Pagination as PaginationRoot,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PaginationContext } from "@/context/PaginationProvider";
import { getPaginationTiles } from "@/utils/getPaginationTiles";

export const Pagination = () => {
  const {
    pagination: { currentPage, totalItemsCount, itemsPerPage },
    handleChangeLimit,
    handleChangePage,
  } = use(PaginationContext)!;

  const tiles = useMemo(
    () =>
      getPaginationTiles(
        currentPage,
        Math.ceil(totalItemsCount / itemsPerPage),
      ),
    [currentPage, totalItemsCount, itemsPerPage],
  );

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItemsCount);
  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);

  if (totalItemsCount <= 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
      <span className="text-muted-foreground text-sm text-nowrap">
        Showing <span className="font-semibold">{startItem}</span> to{" "}
        <span className="font-semibold">{endItem}</span> of{" "}
        <span className="font-semibold">{totalItemsCount}</span> results
      </span>
      <Select
        value={`${itemsPerPage}`}
        onValueChange={(value) => handleChangeLimit(Number(value))}
      >
        <SelectTrigger className="bg-card! ml-auto w-45 rounded-lg border">
          <SelectValue>Results shown: {itemsPerPage}</SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-card">
          <SelectItem value={"10"}>10</SelectItem>
          <SelectItem value={"20"}>20</SelectItem>
          <SelectItem value={"50"}>50</SelectItem>
        </SelectContent>
      </Select>
      {totalPages > 1 && (
        <PaginationRoot className="bg-card mx-0 h-9 w-fit rounded-lg border max-sm:ml-auto">
          <PaginationContent className="gap-0 [&>li:not(:first-child)]:border-l">
            <PaginationItem>
              <PaginationPrevious
                disabled={currentPage === 1}
                className="h-8.5 rounded-r-none"
                onClick={() => handleChangePage(currentPage - 1)}
              />
            </PaginationItem>
            {tiles.map((number, idx) => (
              <PaginationItem key={idx}>
                {number !== null ? (
                  <PaginationButton
                    className="size-8.5 rounded-none"
                    onClick={() => handleChangePage(number)}
                    isActive={currentPage === number}
                  >
                    {number}
                  </PaginationButton>
                ) : (
                  <PaginationEllipsis className="size-8.5" />
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                disabled={currentPage === totalPages}
                className="h-8.5 rounded-l-none"
                onClick={() => handleChangePage(currentPage + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </PaginationRoot>
      )}
    </div>
  );
};
