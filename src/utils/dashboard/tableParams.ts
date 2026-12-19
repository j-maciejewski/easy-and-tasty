export type PublishStatus = "published" | "draft";
export type CommentType = "recipe" | "article";
export type SortOrder = "asc" | "desc";
export type UserView = "all" | "verified" | "unverified";

type SearchParamsLike = Pick<URLSearchParams, "get">;

export const parseStatus = (value: string | null): PublishStatus | undefined =>
  value === "published" || value === "draft" ? value : undefined;

export const parseCommentType = (value: string | null): CommentType =>
  value === "article" ? "article" : "recipe";

// Matches the `limit` cap the dashboard list procedures validate against.
export const MAX_ITEMS_PER_PAGE = 100;

// Hand-edited URLs like `?page=abc` would otherwise reach the tRPC input as
// NaN and fail its validation, breaking the whole table.
const parsePositiveInt = (value: string | null, fallback: number) => {
  const number = Number(value);
  return value && Number.isInteger(number) && number > 0 ? number : fallback;
};

const parseSortOrder = (value: string | null): SortOrder =>
  value === "desc" ? "desc" : "asc";

export const parseTableParams = (searchParams: SearchParamsLike) => ({
  itemsPerPage: Math.min(
    parsePositiveInt(searchParams.get("limit"), 10),
    MAX_ITEMS_PER_PAGE,
  ),
  currentPage: parsePositiveInt(searchParams.get("page"), 1),
  sortKey: searchParams.get("sortKey") ?? null,
  sortOrder: parseSortOrder(searchParams.get("sortOrder")),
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

type StatusTableState = TableState & { status: PublishStatus | undefined };

// Newest first until a column is sorted.
const getBaseTableInput = ({ sort, pagination }: TableState) => ({
  orderBy: sort.key ?? "createdAt",
  orderDir: sort.key ? sort.order : ("desc" as SortOrder),
  page: pagination.currentPage,
  limit: pagination.itemsPerPage,
});

export const getRecipesTableInput = (state: StatusTableState) => ({
  ...getBaseTableInput(state),
  title: state.query,
  status: state.status,
});

export const getArticlesTableInput = (state: StatusTableState) => ({
  ...getBaseTableInput(state),
  query: state.query,
  status: state.status,
});

export const getCommentsTableInput = (
  state: TableState & { type: CommentType },
) => ({ ...getBaseTableInput(state), type: state.type, query: state.query });

export const parseUserView = (value: string | null): UserView =>
  value === "verified" || value === "unverified" ? value : "all";

export const getUsersTableInput = (state: TableState & { view: UserView }) => ({
  ...getBaseTableInput(state),
  query: state.query,
  verified: state.view === "all" ? undefined : state.view === "verified",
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
    view: parseUserView(searchParams.get("view")),
  };
};
