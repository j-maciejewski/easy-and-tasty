"use client";

import { useSearchParams } from "next/navigation";

import {
  type CommentType,
  type PublishStatus,
  parseCommentType,
  parseEmailStatus,
  parseEmailType,
  parseId,
  parseReportStatus,
  parseStatus,
  parseUserView,
  type UserView,
} from "./tableParams";
import { useReplaceSearchParams } from "./useReplaceSearchParams";

export type MediaFilter = "all" | "used" | "unused";

const useSearchParamFilter = <T extends string | undefined>(
  param: string,
  parse: (value: string | null) => T,
  defaultValue: T,
) => {
  const searchParams = useSearchParams();
  const replaceSearchParams = useReplaceSearchParams();

  const value = parse(searchParams.get(param));

  const setValue = (next: T) => {
    if (next === value) return;

    replaceSearchParams((params) => {
      params.delete("page");
      if (next === defaultValue || next === undefined) params.delete(param);
      else params.set(param, next);
    });
  };

  return [value, setValue, () => setValue(defaultValue)] as const;
};

export const matchesStatus = (
  publishedAt: Date | string | null | undefined,
  status: PublishStatus | undefined,
) => !status || (status === "published") === !!publishedAt;

export const useStatusFilter = () => {
  const [status, setStatus, clearStatus] = useSearchParamFilter(
    "status",
    parseStatus,
    undefined,
  );
  return { status, setStatus, clearStatus };
};

export const useCommentTypeFilter = () => {
  const [type, setType] = useSearchParamFilter<CommentType>(
    "type",
    parseCommentType,
    "recipe",
  );
  return { type, setType };
};

export const useUserViewFilter = () => {
  const [view, setView] = useSearchParamFilter<UserView>(
    "view",
    parseUserView,
    "all",
  );
  return { view, setView };
};

export const useEmailFilters = () => {
  const [emailType, setEmailType, clearEmailType] = useSearchParamFilter(
    "type",
    parseEmailType,
    undefined,
  );
  const [emailStatus, setEmailStatus, clearEmailStatus] = useSearchParamFilter(
    "status",
    parseEmailStatus,
    undefined,
  );
  return {
    emailType,
    setEmailType,
    clearEmailType,
    emailStatus,
    setEmailStatus,
    clearEmailStatus,
  };
};

export const useReportStatusFilter = () => {
  const [status, setStatus, clearStatus] = useSearchParamFilter(
    "status",
    parseReportStatus,
    undefined,
  );
  return { status, setStatus, clearStatus };
};

const parseMediaFilter = (value: string | null): MediaFilter =>
  value === "used" || value === "unused" ? value : "all";

export const useMediaFilter = () => {
  const [filter, setFilter, clearFilter] = useSearchParamFilter(
    "usage",
    parseMediaFilter,
    "all",
  );
  return { filter, setFilter, clearFilter };
};

const parseOptional = (value: string | null) => value || undefined;

export const useRecipeTaxonomyFilters = () => {
  const [category, setCategory, clearCategory] = useSearchParamFilter(
    "category",
    parseOptional,
    undefined,
  );
  const [cuisine, setCuisine, clearCuisine] = useSearchParamFilter(
    "cuisine",
    parseOptional,
    undefined,
  );
  return {
    categoryId: parseId(category),
    cuisineId: parseId(cuisine),
    setCategory,
    clearCategory,
    setCuisine,
    clearCuisine,
  };
};

export const useAuditFilters = () => {
  const [userId, setUserId, clearUserId] = useSearchParamFilter(
    "user",
    parseOptional,
    undefined,
  );
  const [entityType, setEntityType, clearEntityType] = useSearchParamFilter(
    "entity",
    parseOptional,
    undefined,
  );
  return {
    userId,
    setUserId,
    clearUserId,
    entityType,
    setEntityType,
    clearEntityType,
  };
};
