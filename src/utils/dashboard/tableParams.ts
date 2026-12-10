export type PublishStatus = "published" | "draft";
export type CommentType = "recipe" | "article";
export type SortOrder = "asc" | "desc";

type SearchParamsLike = Pick<URLSearchParams, "get">;

export const parseStatus = (value: string | null): PublishStatus | undefined =>
  value === "published" || value === "draft" ? value : undefined;

export const parseCommentType = (value: string | null): CommentType =>
  value === "article" ? "article" : "recipe";

export const parseTableParams = (searchParams: SearchParamsLike) => ({
  itemsPerPage: searchParams.get("limit")
    ? Number(searchParams.get("limit"))
    : 10,
  currentPage: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
  sortKey: searchParams.get("sortKey") ?? null,
  sortOrder: (searchParams.get("sortOrder") as SortOrder) ?? "asc",
  query: searchParams.get("q") ?? "",
});

export const toURLSearchParams = (
  searchParams: Record<string, string | string[] | undefined>,
) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    for (const item of [value ?? []].flat()) params.append(key, item);
  }
  return params;
};

interface TableState {
  query: string;
  sort: { key: string | null; order: SortOrder };
  pagination: { currentPage: number; itemsPerPage: number };
}

export const getRecipesTableInput = ({
  query,
  sort,
  pagination,
  status,
}: TableState & { status: PublishStatus | undefined }) => ({
  title: query,
  orderBy: sort.key ?? "createdAt",
  orderDir: sort.order,
  page: pagination.currentPage,
  limit: pagination.itemsPerPage,
  status,
});

export const getArticlesTableInput = ({
  query,
  sort,
  pagination,
  status,
}: TableState & { status: PublishStatus | undefined }) => ({
  query,
  orderBy: sort.key ?? "createdAt",
  orderDir: sort.key ? sort.order : ("desc" as const),
  page: pagination.currentPage,
  limit: pagination.itemsPerPage,
  status,
});

export const getCommentsTableInput = ({
  query,
  sort,
  pagination,
  type,
}: TableState & { type: CommentType }) => ({
  type,
  query,
  orderBy: sort.key ?? "createdAt",
  orderDir: sort.key ? sort.order : ("desc" as const),
  page: pagination.currentPage,
  limit: pagination.itemsPerPage,
});

export const getUsersTableInput = ({
  query,
  sort,
  pagination,
}: TableState) => ({
  query,
  orderBy: sort.key ?? "createdAt",
  orderDir: sort.key ? sort.order : ("desc" as const),
  page: pagination.currentPage,
  limit: pagination.itemsPerPage,
});

export const parseTableState = (searchParams: SearchParamsLike) => {
  const { itemsPerPage, currentPage, sortKey, sortOrder, query } =
    parseTableParams(searchParams);
  return {
    query,
    sort: { key: sortKey, order: sortOrder },
    pagination: { currentPage, itemsPerPage },
    status: parseStatus(searchParams.get("status")),
    type: parseCommentType(searchParams.get("type")),
  };
};
