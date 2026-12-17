import { TRPCError } from "@trpc/server";
import {
  and,
  type Column,
  desc,
  eq,
  gte,
  inArray,
  isNotNull,
  type SQL,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import {
  commentSources,
  countAll,
  type Database,
  daysAgo,
  toDay,
  ts,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  categories,
  cuisines,
  events,
  recipe_bookmarks,
  recipe_categories,
  recipe_cuisines,
  recipe_ratings,
} from "@/server/db/schema";

const entityTypeSchema = z.enum(["recipe", "article"]);

type EntityType = z.infer<typeof entityTypeSchema>;

const countType = (type: (typeof events.type.enumValues)[number]) =>
  sql<number>`CAST(COUNT(*) FILTER (WHERE ${events.type} = ${type}) as int)`;

const eventTotals = {
  views: countType("view"),
  engaged: countType("engaged"),
  prints: countType("print"),
  shares: countType("share"),
  copies: countType("copy"),
};

const csvColumns = Object.keys(eventTotals) as (keyof typeof eventTotals)[];

const emptyEventTotals = Object.fromEntries(
  csvColumns.map((column) => [column, 0]),
) as Record<(typeof csvColumns)[number], number>;

const sourceLabel = sql<string>`COALESCE(${events.source}, 'Direct')`;

const getEntityTitles = async (
  db: Database,
  entityType: EntityType,
  ids: number[],
) => {
  if (!ids.length) return new Map<number, { title: string; slug: string }>();

  const { target: table } = commentSources[entityType];
  const rows = await db
    .select({ id: table.id, title: table.title, slug: table.slug })
    .from(table)
    .where(inArray(table.id, ids));

  return new Map(rows.map(({ id, ...rest }) => [id, rest]));
};

const getEntityPath = (entityType: EntityType, slug: string) =>
  entityType === "recipe" ? `/recipe/${slug}` : `/${slug}`;

// Strings starting with these are evaluated as formulas by Excel/Sheets.
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

const csvCell = (value: string | number) => {
  const text =
    typeof value === "string" && FORMULA_PREFIX.test(value)
      ? `'${value}`
      : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const authorizedAnalyticsRouter = createTRPCRouter({
  getInsights: authorizedProcedure
    .input(z.object({ entityType: entityTypeSchema }))
    .query(async ({ ctx, input }) => {
      const { entityType } = input;
      const last7d = daysAgo(7);
      const last14d = daysAgo(14);
      const last30d = daysAgo(30);
      const isEntity = eq(events.entityType, entityType);
      const isRecent = gte(events.createdAt, last30d);
      const isView = and(eq(events.type, "view"), isEntity);
      const lastWeekViews = sql<number>`CAST(COUNT(*) FILTER (WHERE ${events.createdAt} >= ${ts(last7d)}) as int)`;
      const prevWeekViews = sql<number>`CAST(COUNT(*) FILTER (WHERE ${events.createdAt} < ${ts(last7d)}) as int)`;
      const source = commentSources[entityType];
      const isRecipe = entityType === "recipe";

      const taxonomyViews = (
        link: typeof recipe_categories | typeof recipe_cuisines,
        linkColumn: Column,
        table: typeof categories | typeof cuisines,
      ) =>
        isRecipe
          ? ctx.db
              .select({ name: table.name, views: countAll })
              .from(events)
              .innerJoin(link, eq(link.recipeId, events.entityId))
              .innerJoin(table, eq(table.id, linkColumn))
              .where(and(isView, isRecent))
              .groupBy(table.id)
              .orderBy(desc(countAll))
              .limit(8)
          : Promise.resolve([]);

      const searchTerm = sql<string>`${events.meta}->>'term'`;
      const searchTerms = (filter?: SQL) =>
        isRecipe
          ? ctx.db
              .select({ term: searchTerm, count: countAll })
              .from(events)
              .where(and(eq(events.type, "search"), isRecent, filter))
              .groupBy(searchTerm)
              .orderBy(desc(countAll))
              .limit(8)
          : Promise.resolve([]);

      const [
        [totals],
        sources,
        trendingRows,
        [commentTotals],
        [bookmarkTotals],
        categoryViews,
        cuisineViews,
        topSearches,
        zeroResultSearches,
      ] = await Promise.all([
        ctx.db.select(eventTotals).from(events).where(and(isEntity, isRecent)),
        ctx.db
          .select({ source: sourceLabel, views: countAll })
          .from(events)
          .where(and(isView, isRecent))
          .groupBy(sourceLabel)
          .orderBy(desc(countAll))
          .limit(8),
        ctx.db
          .select({
            id: sql<number>`${events.entityId}`,
            views: lastWeekViews,
            previous: prevWeekViews,
          })
          .from(events)
          .where(and(isView, gte(events.createdAt, last14d)))
          .groupBy(events.entityId)
          .having(sql`${lastWeekViews} > ${prevWeekViews}`)
          .orderBy(desc(sql`${lastWeekViews} - ${prevWeekViews}`))
          .limit(5),
        ctx.db
          .select({ count: countAll })
          .from(source.comments)
          .where(gte(source.comments.createdAt, last30d)),
        isRecipe
          ? ctx.db
              .select({ count: countAll })
              .from(recipe_bookmarks)
              .where(gte(recipe_bookmarks.createdAt, last30d))
          : Promise.resolve([{ count: 0 }]),
        taxonomyViews(
          recipe_categories,
          recipe_categories.categoryId,
          categories,
        ),
        taxonomyViews(recipe_cuisines, recipe_cuisines.cuisineId, cuisines),
        searchTerms(),
        searchTerms(sql`(${events.meta}->>'resultCount')::int = 0`),
      ]);

      const titles = await getEntityTitles(
        ctx.db,
        entityType,
        trendingRows.map((row) => row.id),
      );

      return {
        funnel: totals ?? emptyEventTotals,
        conversions: {
          comments: commentTotals?.count ?? 0,
          bookmarks: bookmarkTotals?.count ?? 0,
        },
        sources,
        trending: trendingRows.flatMap((row) => {
          const entity = titles.get(row.id);
          return entity
            ? [
                {
                  ...row,
                  title: entity.title,
                  href: getEntityPath(entityType, entity.slug),
                },
              ]
            : [];
        }),
        categoryViews,
        cuisineViews,
        topSearches,
        zeroResultSearches,
      };
    }),

  getEntityStats: authorizedProcedure
    .input(
      z.object({
        entityType: entityTypeSchema,
        id: z.number().int().positive(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { entityType, id } = input;
      const entity = (await getEntityTitles(ctx.db, entityType, [id])).get(id);

      if (!entity) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Not found" });
      }

      const last30d = daysAgo(30);
      const isThisEntity = and(
        eq(events.entityType, entityType),
        eq(events.entityId, id),
      );
      const isRecent = gte(events.createdAt, last30d);
      const day = toDay(events.createdAt);
      const shareChannel = sql<string>`${events.meta}->>'channel'`;

      const [
        [allTime],
        [recent],
        byDay,
        sources,
        shareChannels,
        [bookmarkTotals],
        [ratingTotals],
        [commentTotals],
      ] = await Promise.all([
        ctx.db.select(eventTotals).from(events).where(isThisEntity),
        ctx.db
          .select(eventTotals)
          .from(events)
          .where(and(isThisEntity, isRecent)),
        ctx.db
          .select({
            day,
            views: countType("view"),
            engaged: countType("engaged"),
          })
          .from(events)
          .where(and(isThisEntity, isRecent))
          .groupBy(day),
        ctx.db
          .select({ source: sourceLabel, views: countAll })
          .from(events)
          .where(and(isThisEntity, isRecent, eq(events.type, "view")))
          .groupBy(sourceLabel)
          .orderBy(desc(countAll))
          .limit(8),
        ctx.db
          .select({ channel: shareChannel, count: countAll })
          .from(events)
          .where(and(isThisEntity, isRecent, eq(events.type, "share")))
          .groupBy(shareChannel)
          .orderBy(desc(countAll)),
        entityType === "recipe"
          ? ctx.db
              .select({ count: countAll })
              .from(recipe_bookmarks)
              .where(eq(recipe_bookmarks.recipeId, id))
          : Promise.resolve([{ count: 0 }]),
        entityType === "recipe"
          ? ctx.db
              .select({
                count: countAll,
                average: sql<number>`CAST(COALESCE(ROUND(AVG(${recipe_ratings.score}), 2), 0) as float)`,
              })
              .from(recipe_ratings)
              .where(eq(recipe_ratings.recipeId, id))
          : Promise.resolve([{ count: 0, average: 0 }]),
        ctx.db
          .select({ count: countAll })
          .from(commentSources[entityType].comments)
          .where(eq(commentSources[entityType].targetId, id)),
      ]);

      const dayMap = new Map(byDay.map((row) => [row.day, row]));
      const trend = Array.from({ length: 30 }, (_, idx) => {
        const date = daysAgo(29 - idx);
        const key = date.toISOString().slice(0, 10);
        return {
          day: key,
          views: dayMap.get(key)?.views ?? 0,
          engaged: dayMap.get(key)?.engaged ?? 0,
        };
      });

      return {
        title: entity.title,
        href: getEntityPath(entityType, entity.slug),
        allTime: allTime ?? emptyEventTotals,
        recent: recent ?? emptyEventTotals,
        trend,
        sources,
        shareChannels,
        comments: commentTotals?.count ?? 0,
        bookmarks: bookmarkTotals?.count ?? 0,
        ratings: {
          count: ratingTotals?.count ?? 0,
          average: ratingTotals?.average ?? 0,
        },
      };
    }),

  exportCsv: authorizedProcedure
    .input(
      z.object({
        entityType: entityTypeSchema,
        days: z.union([z.literal(7), z.literal(30), z.literal(90)]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const rows = await ctx.db
        .select({ id: sql<number>`${events.entityId}`, ...eventTotals })
        .from(events)
        .where(
          and(
            eq(events.entityType, input.entityType),
            isNotNull(events.entityId),
            gte(events.createdAt, daysAgo(input.days)),
          ),
        )
        .groupBy(events.entityId)
        .orderBy(desc(eventTotals.views));

      const titles = await getEntityTitles(
        ctx.db,
        input.entityType,
        rows.map((row) => row.id),
      );

      const header = ["id", "title", "path", ...csvColumns];
      const lines = rows.flatMap((row) => {
        const entity = titles.get(row.id);
        if (!entity) return [];

        return [
          [
            row.id,
            entity.title,
            getEntityPath(input.entityType, entity.slug),
            ...csvColumns.map((column) => row[column]),
          ]
            .map(csvCell)
            .join(","),
        ];
      });

      // UTF-8 BOM so Excel detects the encoding of non-ASCII titles.
      return `\uFEFF${[header.join(","), ...lines].join("\n")}`;
    }),
});
