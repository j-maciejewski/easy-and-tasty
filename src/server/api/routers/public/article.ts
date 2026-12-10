import {
  and,
  asc,
  count,
  desc,
  eq,
  inArray,
  isNotNull,
  ne,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import { verifyPreviewToken } from "@/lib/preview";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { articles } from "@/server/db/schema";

// Cursor pagination needs a unique sort key, so articles sharing a createdAt
// or title are tie-broken by id. createdAt is passed around as Postgres text
// to keep its microsecond precision.
const articleCursorSchema = z.object({
  value: z.string(),
  id: z.number(),
});

export const publicArticleRouter = createTRPCRouter({
  getArticle: publicProcedure
    .input(z.string())
    .query(({ ctx, input: articleSlug }) => {
      return ctx.db.query.articles.findFirst({
        orderBy: (articles, { desc }) => [desc(articles.createdAt)],
        where: and(
          eq(articles.slug, articleSlug.toLowerCase()),
          isNotNull(articles.publishedAt),
        ),
      });
    }),

  getArticlePreview: publicProcedure
    .input(z.string())
    .query(async ({ ctx, input: token }) => {
      const preview = verifyPreviewToken(token);

      if (preview?.type !== "article") return null;

      return (
        (await ctx.db.query.articles.findFirst({
          where: eq(articles.id, preview.id),
        })) ?? null
      );
    }),

  getArticles: publicProcedure.query(({ ctx }) => {
    return ctx.db.query.articles.findMany({
      orderBy: (articles, { desc }) => [desc(articles.createdAt)],
      where: isNotNull(articles.publishedAt),
    });
  }),

  getLatestArticles: publicProcedure
    .input(
      z.object({
        limit: z.number().int().min(1).max(24).default(6),
        excludeSlug: z.string().optional(),
      }),
    )
    .query(({ ctx, input }) => {
      return ctx.db
        .select({
          id: articles.id,
          slug: articles.slug,
          title: articles.title,
          image: articles.image,
          createdAt: articles.createdAt,
        })
        .from(articles)
        .where(
          and(
            isNotNull(articles.publishedAt),
            input.excludeSlug !== undefined
              ? ne(articles.slug, input.excludeSlug)
              : undefined,
          ),
        )
        .orderBy(desc(articles.createdAt))
        .limit(input.limit);
    }),

  getArticlesSlugs: publicProcedure.query(({ ctx }) => {
    return ctx.db.query.articles.findMany({
      columns: {
        slug: true,
        updatedAt: true,
        publishedAt: true,
      },
      where: isNotNull(articles.publishedAt),
    });
  }),

  getArticlesForSection: publicProcedure
    .input(
      z.object({
        mode: z.enum(["most_recent", "specific"]).default("most_recent"),
        articleIds: z.array(z.number().int().positive()).max(24).default([]),
        limit: z.number().int().min(1).max(24).default(6),
      }),
    )
    .query(({ ctx, input }) => {
      const columns = {
        id: true,
        slug: true,
        title: true,
        image: true,
        createdAt: true,
      } as const;

      if (input.mode === "specific") {
        if (!input.articleIds.length) {
          return [];
        }

        return ctx.db.query.articles.findMany({
          columns,
          where: and(
            isNotNull(articles.publishedAt),
            inArray(articles.id, input.articleIds),
          ),
          orderBy: [desc(articles.createdAt)],
          limit: input.limit,
        });
      }

      return ctx.db.query.articles.findMany({
        columns,
        where: isNotNull(articles.publishedAt),
        orderBy: [desc(articles.createdAt)],
        limit: input.limit,
      });
    }),

  getTotalArticlesCount: publicProcedure.query(async ({ ctx }) => {
    return (
      (
        await ctx.db
          .select({
            count: count(),
          })
          .from(articles)
          .where(isNotNull(articles.publishedAt))
      )[0]?.count ?? 0
    );
  }),

  getInfiniteArticles: publicProcedure
    .input(
      z.object({
        limit: z.number().int().min(1).max(48).default(12),
        cursor: articleCursorSchema.optional(),
        sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { cursor, sortBy } = input;

      const results = await ctx.db
        .select({
          id: articles.id,
          title: articles.title,
          description: articles.description,
          image: articles.image,
          slug: articles.slug,
          createdAt: articles.createdAt,
          publishedAt: articles.publishedAt,
          createdAtCursor: sql<string>`${articles.createdAt}::text`,
        })
        .from(articles)
        .where(
          and(
            isNotNull(articles.publishedAt),
            cursor
              ? sortBy === "createdAt"
                ? sql`(${articles.createdAt}, ${articles.id}) < (${cursor.value}::timestamptz, ${cursor.id})`
                : sql`(${articles.title}, ${articles.id}) > (${cursor.value}, ${cursor.id})`
              : undefined,
          ),
        )
        .orderBy(
          ...(sortBy === "createdAt"
            ? [desc(articles.createdAt), desc(articles.id)]
            : [asc(articles.title), asc(articles.id)]),
        )
        .limit(input.limit);

      const lastResult = results[results.length - 1];

      const nextCursor =
        lastResult && results.length >= input.limit
          ? {
              value:
                sortBy === "createdAt"
                  ? lastResult.createdAtCursor
                  : lastResult.title,
              id: lastResult.id,
            }
          : null;

      return {
        articles: results,
        nextCursor,
      };
    }),
});
