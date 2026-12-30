import { and, desc, eq, inArray, isNotNull, ne, notInArray } from "drizzle-orm";
import { z } from "zod";

import { LANDING_PAGE_SLUGS } from "@/constants";
import { env } from "@/env";
import { verifyPreviewToken } from "@/lib/preview";
import { getMentionedRecipes } from "@/server/api/contentLinks";
import {
  cursorPage,
  cursorSchema,
  getNextCursor,
  idInput,
  inPickedOrder,
  slugInput,
} from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { articles } from "@/server/db/schema";

const cardColumns = {
  id: articles.id,
  slug: articles.slug,
  title: articles.title,
  image: articles.image,
  createdAt: articles.createdAt,
  publishedAt: articles.publishedAt,
};

export const publicArticleRouter = createTRPCRouter({
  getArticle: publicProcedure
    .input(slugInput)
    .query(({ ctx, input: articleSlug }) => {
      return ctx.db.query.articles.findFirst({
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

  getLatestArticles: publicProcedure
    .input(
      z.object({
        limit: z.number().int().min(1).max(24).default(6),
        excludeSlug: slugInput.optional(),
      }),
    )
    .query(({ ctx, input }) => {
      return ctx.db
        .select(cardColumns)
        .from(articles)
        .where(
          and(
            isNotNull(articles.publishedAt),
            input.excludeSlug !== undefined
              ? ne(articles.slug, input.excludeSlug)
              : undefined,
          ),
        )
        .orderBy(desc(articles.publishedAt))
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
        articleIds: z.array(idInput).max(24).default([]),
        limit: z.number().int().min(1).max(24).default(6),
      }),
    )
    .query(({ ctx, input }) => {
      if (input.mode === "specific" && !input.articleIds.length) {
        return [];
      }

      const baseQuery = ctx.db
        .select(cardColumns)
        .from(articles)
        .where(
          and(
            isNotNull(articles.publishedAt),
            input.mode === "specific"
              ? inArray(articles.id, input.articleIds)
              : undefined,
          ),
        );

      return input.mode === "specific"
        ? baseQuery.orderBy(inPickedOrder(articles.id, input.articleIds))
        : baseQuery.orderBy(desc(articles.publishedAt)).limit(input.limit);
    }),

  getRecipeMentions: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({ ...cardColumns, content: articles.content })
      .from(articles)
      .where(
        and(
          isNotNull(articles.publishedAt),
          notInArray(articles.slug, LANDING_PAGE_SLUGS),
        ),
      )
      .orderBy(desc(articles.publishedAt));

    return rows.map(({ content, ...article }) => ({
      ...article,
      ...getMentionedRecipes(
        { slug: article.slug, content },
        env.NEXT_PUBLIC_APP_URL,
      ),
    }));
  }),

  getTotalArticlesCount: publicProcedure.query(({ ctx }) =>
    ctx.db.$count(articles, isNotNull(articles.publishedAt)),
  ),

  getInfiniteArticles: publicProcedure
    .input(
      z.object({
        limit: z.number().int().min(1).max(48).default(12),
        cursor: cursorSchema,
        sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const page = cursorPage(
        {
          id: articles.id,
          title: articles.title,
          createdAt: articles.publishedAt,
        },
        input.sortBy,
        input.cursor,
      );

      const results = await ctx.db
        .select({
          ...cardColumns,
          description: articles.description,
          cursorValue: page.cursorValue,
        })
        .from(articles)
        .where(and(isNotNull(articles.publishedAt), page.where))
        .orderBy(...page.orderBy)
        .limit(input.limit);

      return {
        articles: results,
        nextCursor: getNextCursor(results, input.limit),
      };
    }),
});
