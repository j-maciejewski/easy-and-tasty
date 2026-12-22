"use client";

import { use } from "react";

import {
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  Pagination as PaginationRoot,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { PaginationContext } from "@/context";
import { getPaginationTiles } from "@/utils";

export const Pagination = () => {
  const {
    pagination: { currentPage, totalItemsCount, itemsPerPage },
    handleChangeLimit,
    handleChangePage,
  } = use(PaginationContext)!;

  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);
  const tiles = getPaginationTiles(currentPage, totalPages);

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItemsCount);

  if (totalItemsCount <= 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
      <span className="text-muted-foreground text-sm text-nowrap">
        <span className="text-foreground tabular-nums">
          {startItem}–{endItem}
        </span>{" "}
        of{" "}
        <span className="text-foreground tabular-nums">{totalItemsCount}</span>
      </span>
      <Select
        value={`${itemsPerPage}`}
        onValueChange={(value) => handleChangeLimit(Number(value))}
      >
        <SelectTrigger
          aria-label="Items per page"
          className="bg-card! ml-auto w-36 rounded-lg border"
        >
          <SelectValue>{itemsPerPage} per page</SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-card">
          {["10", "20", "50"].map((value) => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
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
                    aria-label={`Go to page ${number}`}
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
