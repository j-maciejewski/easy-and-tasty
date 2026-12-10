"use client";

import { useSearchParams } from "next/navigation";

import { type PublishStatus, parseStatus } from "./tableParams";
import { useReplaceSearchParams } from "./useReplaceSearchParams";

export type { PublishStatus };

const STATUS_PARAM = "status";

export const matchesStatus = (
  publishedAt: Date | string | null | undefined,
  status: PublishStatus | undefined,
) => !status || (status === "published") === !!publishedAt;

export const useStatusFilter = () => {
  const searchParams = useSearchParams();
  const replaceSearchParams = useReplaceSearchParams();

  const status = parseStatus(searchParams.get(STATUS_PARAM));

  const setStatus = (value: PublishStatus | undefined) => {
    if (value === status) return;

    replaceSearchParams((params) => {
      params.delete("page");
      if (value) params.set(STATUS_PARAM, value);
      else params.delete(STATUS_PARAM);
    });
  };

  const clearStatus = () => setStatus(undefined);

  return { status, setStatus, clearStatus };
};
