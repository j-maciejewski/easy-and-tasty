import { TRPCError } from "@trpc/server";
import {
  and,
  asc,
  type Column,
  desc,
  eq,
  gte,
  inArray,
  isNotNull,
  isNull,
  type SQL,
  sql,
} from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { z } from "zod";

import {
  defaultHomeSections,
  homeSectionsSchema,
  INT32_MAX,
} from "@/constants";
import type { db } from "@/server/db";
import {
  article_comment_likes,
  article_comments,
  articles,
  comment_likes,
  comments,
  config,
  events,
  recipe_ratings,
  recipes,
} from "@/server/db/schema";

import { uniqueViolationField } from "./uniqueViolation";

export type Database = typeof db;
export type Transaction = Parameters<Parameters<Database["transaction"]>[0]>[0];

export const daysAgo = (days: number, from = Date.now()) =>
  new Date(from - days * 24 * 60 * 60 * 1000);

export const ts = (value: Date) => sql`${value.toISOString()}::timestamptz`;

export const countAll = sql<number>`CAST(COUNT(*) as int)`;

export const toDay = (column: Column) =>
  sql<string>`TO_CHAR(${column}, 'YYYY-MM-DD')`;

export const orderInput = {
  orderBy: z.string().optional().default("createdAt"),
  orderDir: z.enum(["desc", "asc"]).optional().default("desc"),
};

export const pageInput = {
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(10),
};

export const statusInput = z.enum(["published", "draft"]).optional();

export const idInput = z.number().int().positive().max(INT32_MAX);

/** Postgres rejects NUL characters, so they're swapped for one that no slug contains */
export const slugInput = z
  .string()
  .transform((slug) => slug.replaceAll("\0", "\uFFFD"));

export const idsInput = idInput.array().min(1).max(1000);

export const inPickedOrder = (column: Column, ids: number[]) =>
  sql`array_position(ARRAY[${sql.join(
    ids.map((id) => sql`${id}`),
    sql`, `,
  )}]::int[], ${column})`;

/** An `ilike` pattern matching `query` anywhere, with its wildcards taken literally */
export const containsPattern = (query: string) =>
  `%${query.replace(/[\\%_]/g, "\\$&")}%`;

export const direction = (column: Column | SQL, dir: "asc" | "desc") =>
  dir === "desc" ? desc(column) : asc(column);

/** `orderBy` comes from the dashboard URL, so unknown keys fall back to `createdAt`. */
export const getSortColumn = (
  columns: Record<string, Column | SQL> & { createdAt: Column },
  orderBy: string,
) => (Object.hasOwn(columns, orderBy) && columns[orderBy]) || columns.createdAt;

export const toPagination = (total: number, page: number, limit: number) => ({
  hitsCount: total,
  currentPage: page,
  pagesCount: Math.ceil(total / limit),
});

export const statusFilter = (
  publishedAt: Column,
  status: z.infer<typeof statusInput>,
) =>
  status === "published"
    ? isNotNull(publishedAt)
    : status === "draft"
      ? isNull(publishedAt)
      : undefined;

/** Publishing keeps the original publish date when the item was already live. */
export const keepPublishedAt = (publishedAt: Column) =>
  sql`COALESCE(${publishedAt}, now())`;

/** Matches a row nobody has written since it was loaded with this `updatedAt`. */
export const isUnchangedSince = (updatedAt: Column, loaded: Date | null) =>
  loaded
    ? // JS dates drop the microseconds Postgres may have stored.
      sql`date_trunc('milliseconds', ${updatedAt}) = ${ts(loaded)}`
    : isNull(updatedAt);

/** Only drafts get a new publish date; unpublishing clears every selected one. */
export const bulkPublishWhere = (
  table: { id: Column; publishedAt: Column },
  ids: number[],
  published: boolean,
) =>
  and(
    inArray(table.id, ids),
    published ? isNull(table.publishedAt) : undefined,
  );

/** Turns a unique violation into a CONFLICT naming the field instead of a 500. */
export const withUniqueConflict = async <T>(write: () => Promise<T>) => {
  try {
    return await write();
  } catch (error) {
    const field = uniqueViolationField(error);

    if (!field) throw error;

    throw new TRPCError({
      code: "CONFLICT",
      message: `Another item with this ${field} already exists.`,
      cause: error,
    });
  }
};

export const recipeCardColumns = {
  id: recipes.id,
  title: recipes.title,
  description: recipes.description,
  image: recipes.image,
  difficulty: recipes.difficulty,
  servings: recipes.servings,
  slug: recipes.slug,
  time: recipes.time,
};

export const recipeDetailColumns = {
  ...recipeCardColumns,
  diets: recipes.diets,
  prepTime: recipes.prepTime,
  cookTime: recipes.cookTime,
  content: recipes.content,
  budget: recipes.budget,
  createdAt: recipes.createdAt,
  updatedAt: recipes.updatedAt,
  publishedAt: recipes.publishedAt,
};

// Spelled out because drizzle drops the table name from columns in single-table
// selects, and a bare "id" inside a subquery is the rating's own id.
const outerRecipeId = sql`${recipes}.${sql.identifier(recipes.id.name)}`;

// Correlated subqueries, which Postgres runs only for the rows left after a
// limit; joining and grouping reads every rating of every matching recipe.
export const subqueryRatings = {
  avgRating: sql<number>`CAST((SELECT ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) FROM ${recipe_ratings} WHERE ${recipe_ratings.recipeId} = ${outerRecipeId}) as float)`,
  ratingsCount: sql<number>`CAST((SELECT COUNT(*) FROM ${recipe_ratings} WHERE ${recipe_ratings.recipeId} = ${outerRecipeId}) as int)`,
};

const emptyWindowCounts = {
  last24h: 0,
  last7d: 0,
  last30d: 0,
  prev30d: 0,
};

/**
 * Queries shared by the dashboard summary stats. All windows are measured from
 * one `now` so the counts line up with each other.
 */
export const createSummaryStats = (db: Database) => {
  const now = new Date();
  const ago = (days: number) => daysAgo(days, now.getTime());
  const [last24h, last7d, last30d, last60d] = [1, 7, 30, 60].map(ago) as [
    Date,
    Date,
    Date,
    Date,
  ];
  const countSince = (column: Column, since: Date) =>
    sql<number>`CAST(COUNT(*) FILTER (WHERE ${column} >= ${ts(since)}) as int)`;
  const activity = async (table: PgTable, column: Column, where?: SQL) => {
    const [[totals], byDay] = await Promise.all([
      db
        .select({
          last24h: countSince(column, last24h),
          last7d: countSince(column, last7d),
          last30d: countSince(column, last30d),
          prev30d: sql<number>`CAST(COUNT(*) FILTER (WHERE ${column} >= ${ts(last60d)} AND ${column} < ${ts(last30d)}) as int)`,
        })
        .from(table)
        .where(and(where, gte(column, last60d))),
      db
        .select({ day: toDay(column), count: countAll })
        .from(table)
        .where(and(where, gte(column, last30d)))
        .groupBy(toDay(column)),
    ]);

    return { totals: totals ?? emptyWindowCounts, byDay };
  };
  const isView = (entityType: "recipe" | "article") =>
    and(eq(events.type, "view"), eq(events.entityType, entityType));

  return {
    last30d,

    /** Rolling-window totals over 60 days and per-day counts over 30. */
    activity,

    viewActivity: (entityType: "recipe" | "article") =>
      activity(events, events.createdAt, isView(entityType)),

    topViewed: (
      table: typeof recipes | typeof articles,
      entityType: "recipe" | "article",
    ) =>
      db
        .select({
          id: table.id,
          title: table.title,
          slug: table.slug,
          views: countAll,
        })
        .from(events)
        .innerJoin(table, eq(events.entityId, table.id))
        .where(and(isView(entityType), gte(events.createdAt, last30d)))
        .groupBy(table.id)
        .orderBy(desc(countAll))
        .limit(5),

    contentTotals: async (table: typeof recipes | typeof articles) => {
      const [row] = await db
        .select({
          total: countAll,
          published: sql<number>`CAST(COUNT(*) FILTER (WHERE ${table.publishedAt} IS NOT NULL) as int)`,
        })
        .from(table);
      const total = row?.total ?? 0;
      const published = row?.published ?? 0;

      return { total, published, drafts: total - published };
    },

    /** One row per local day of the last 30, filled with 0 where a series has no count. */
    trend: <K extends string>(
      series: Record<K, { day: string; count: number }[]>,
    ) => {
      const maps = Object.entries<{ day: string; count: number }[]>(series).map(
        ([key, rows]) =>
          [key, new Map(rows.map((r) => [r.day, r.count]))] as const,
      );

      return Array.from({ length: 30 }, (_, idx) => {
        const date = new Date(now);
        date.setDate(now.getDate() - (29 - idx));
        const day = [
          date.getFullYear(),
          `${date.getMonth() + 1}`.padStart(2, "0"),
          `${date.getDate()}`.padStart(2, "0"),
        ].join("-");

        return {
          day,
          ...Object.fromEntries(
            maps.map(([key, map]) => [key, map.get(day) ?? 0]),
          ),
        } as { day: string } & Record<K, number>;
      });
    },
  };
};

/** Null and undefined both mean the first page: TanStack Query sends null when refetching it */
export const cursorSchema = z
  .object({ value: z.string(), id: z.int32() })
  .nullish();

const PG_TIMESTAMP =
  /^([1-9]\d{3}-\d\d-\d\d) (\d\d:\d\d:\d\d(?:\.\d{1,6})?)([+-](?:0\d|1[0-4]))(:\d\d)?$/;

/** Whether the value is a timestamptz as Postgres prints it, e.g. `2026-01-31 09:30:00.123456+00` */
const isPgTimestamp = (value: string) => {
  const [, date, time, hours, minutes = ":00"] = PG_TIMESTAMP.exec(value) ?? [];
  return z.iso
    .datetime({ offset: true })
    .safeParse(`${date}T${time}${hours}${minutes}`).success;
};

const cursorSorts = {
  title: {
    descending: false,
    type: sql`text`,
    isValid: (value: string) => !value.includes("\0"),
  },
  createdAt: {
    descending: true,
    type: sql`timestamptz`,
    isValid: isPgTimestamp,
  },
  rating: {
    descending: true,
    type: sql`float8`,
    isValid: (value: string) => /^\d(\.\d{1,20})?$/.test(value),
  },
  time: {
    descending: false,
    type: sql`int`,
    isValid: (value: string) =>
      /^\d{1,10}$/.test(value) && Number(value) <= INT32_MAX,
  },
};

type CursorSortBy = keyof typeof cursorSorts;

// Cursor pagination needs a unique sort key, so rows sharing a createdAt or
// title (e.g. seeded in one insert) are tie-broken by id. The key is passed
// around as Postgres text to keep its exact value (microseconds, float digits).
export const cursorPage = <SortBy extends CursorSortBy>(
  columns: Record<SortBy, Column | SQL> & { id: Column },
  sortBy: SortBy,
  cursor: z.infer<typeof cursorSchema>,
) => {
  const { descending, type, isValid } = cursorSorts[sortBy];
  const column: Column | SQL = columns[sortBy];

  if (cursor && !isValid(cursor.value)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid cursor" });
  }

  const direction = descending ? desc : asc;

  return {
    where: cursor
      ? sql`(${column}, ${columns.id}) ${descending ? sql`<` : sql`>`} (${cursor.value}::${type}, ${cursor.id})`
      : undefined,
    orderBy: [direction(column), direction(columns.id)],
    cursorValue: sql<string>`${column}::text`,
  };
};

export const getNextCursor = (
  results: { id: number; cursorValue: string }[],
  limit: number,
) => {
  const last = results[results.length - 1];

  return last && results.length >= limit
    ? { value: last.cursorValue, id: last.id }
    : null;
};

export const commentSources = {
  recipe: {
    comments,
    likes: comment_likes,
    likeCommentId: comment_likes.commentId,
    target: recipes,
    targetId: comments.recipeId,
  },
  article: {
    comments: article_comments,
    likes: article_comment_likes,
    likeCommentId: article_comment_likes.articleCommentId,
    target: articles,
    targetId: article_comments.articleId,
  },
};

/** A subquery, so only the comments left after a limit have their likes read. */
export const commentLikesCount = ({
  comments,
  likes,
  likeCommentId,
}: (typeof commentSources)[keyof typeof commentSources]) =>
  sql<number>`CAST((SELECT COUNT(*) FROM ${likes} WHERE ${likeCommentId} = ${comments.id}) as int)`;

export type ConfigType = (typeof config.configType.enumValues)[number];

export const getConfigData = async (db: Database, configType: ConfigType) =>
  (
    await db.query.config.findFirst({
      columns: { data: true },
      where: eq(config.configType, configType),
    })
  )?.data;

export const setConfigData = (
  db: Database,
  configType: ConfigType,
  data: unknown,
) =>
  db
    .insert(config)
    .values({ configType, data })
    .onConflictDoUpdate({ target: config.configType, set: { data } });

export const getHomeSections = async (db: Database) => {
  const parsed = homeSectionsSchema.safeParse(
    await getConfigData(db, "home_page"),
  );

  return parsed.success ? parsed.data : defaultHomeSections;
};
