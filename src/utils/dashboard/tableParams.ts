export type PublishStatus = "published" | "draft";
export type CommentType = "recipe" | "article";
export type SortOrder = "asc" | "desc";
export type UserView = "all" | "verified" | "unverified";

// Mirror emailTypeEnum / emailStatusEnum in the db schema (kept out of client bundles).
export const EMAIL_TYPES = [
  "verification",
  "account-exists",
  "password-reset",
  "test",
  "custom",
  "newsletter",
  "broadcast",
] as const;
export const EMAIL_STATUSES = ["sent", "failed", "skipped"] as const;
export const REPORT_STATUSES = ["open", "resolved"] as const;
type EmailType = (typeof EMAIL_TYPES)[number];
type EmailStatus = (typeof EMAIL_STATUSES)[number];
type ReportStatus = (typeof REPORT_STATUSES)[number];

type SearchParamsLike = Pick<URLSearchParams, "get">;

export const parseStatus = (value: string | null): PublishStatus | undefined =>
  value === "published" || value === "draft" ? value : undefined;

const parseOneOf =
  <T extends string>(values: readonly T[]) =>
  (value: string | null): T | undefined =>
    values.find((item) => item === value);

export const parseEmailType = parseOneOf(EMAIL_TYPES);
export const parseEmailStatus = parseOneOf(EMAIL_STATUSES);
export const parseReportStatus = parseOneOf(REPORT_STATUSES);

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

// Taxonomy ids from the URL; anything but a positive integer means "no filter".
export const parseId = (value: string | null | undefined) => {
  const id = Number(value);
  return value && Number.isInteger(id) && id > 0 ? id : undefined;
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

export const getRecipesTableInput = (
  state: StatusTableState & { categoryId?: number; cuisineId?: number },
) => ({
  ...getBaseTableInput(state),
  title: state.query,
  status: state.status,
  categoryId: state.categoryId,
  cuisineId: state.cuisineId,
});

export const getArticlesTableInput = (state: StatusTableState) => ({
  ...getBaseTableInput(state),
  query: state.query,
  status: state.status,
});

export const getCommentsTableInput = (
  state: TableState & { type: CommentType },
) => ({ ...getBaseTableInput(state), type: state.type, query: state.query });

export const getReportsTableInput = (
  state: TableState & { reportStatus: ReportStatus | undefined },
) => ({
  ...getBaseTableInput(state),
  query: state.query,
  status: state.reportStatus,
});

export const parseUserView = (value: string | null): UserView =>
  value === "verified" || value === "unverified" ? value : "all";

export const getUsersTableInput = (state: TableState & { view: UserView }) => ({
  ...getBaseTableInput(state),
  query: state.query,
  verified: state.view === "all" ? undefined : state.view === "verified",
});

export const getEmailsTableInput = (
  state: TableState & {
    emailType: EmailType | undefined;
    emailStatus: EmailStatus | undefined;
  },
) => ({
  ...getBaseTableInput(state),
  email: state.query || undefined,
  type: state.emailType,
  status: state.emailStatus,
});

export const getAuditTableInput = (
  state: TableState & { userId?: string; entityType?: string },
) => ({
  page: state.pagination.currentPage,
  limit: state.pagination.itemsPerPage,
  query: state.query,
  userId: state.userId,
  entityType: state.entityType,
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
    emailType: parseEmailType(searchParams.get("type")),
    emailStatus: parseEmailStatus(searchParams.get("status")),
    reportStatus: parseReportStatus(searchParams.get("status")),
    userId: searchParams.get("user") || undefined,
    entityType: searchParams.get("entity") || undefined,
    categoryId: parseId(searchParams.get("category")),
    cuisineId: parseId(searchParams.get("cuisine")),
  };
};
