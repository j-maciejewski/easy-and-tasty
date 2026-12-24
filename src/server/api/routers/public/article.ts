import { and, desc, eq, inArray, isNotNull, ne, notInArray } from "drizzle-orm";
import { z } from "zod";

import { LANDING_PAGE_SLUGS } from "@/constants";
import { env } from "@/env";
import { verifyPreviewToken } from "@/lib/preview";
import { getMentionedRecipes } from "@/server/api/contentLinks";
import { cursorPage, cursorSchema, getNextCursor } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { articles } from "@/server/db/schema";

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

      if (input.mode === "specific" && !input.articleIds.length) {
        return [];
      }

      return ctx.db.query.articles.findMany({
        columns,
        where: and(
          isNotNull(articles.publishedAt),
          input.mode === "specific"
            ? inArray(articles.id, input.articleIds)
            : undefined,
        ),
        orderBy: [desc(articles.createdAt)],
        limit: input.limit,
      });
    }),

  getRecipeMentions: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        id: articles.id,
        slug: articles.slug,
        title: articles.title,
        image: articles.image,
        createdAt: articles.createdAt,
        content: articles.content,
      })
      .from(articles)
      .where(
        and(
          isNotNull(articles.publishedAt),
          notInArray(articles.slug, LANDING_PAGE_SLUGS),
        ),
      )
      .orderBy(desc(articles.createdAt));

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
      const page = cursorPage(articles, input.sortBy, input.cursor);

      const results = await ctx.db
        .select({
          id: articles.id,
          title: articles.title,
          description: articles.description,
          image: articles.image,
          slug: articles.slug,
          createdAt: articles.createdAt,
          publishedAt: articles.publishedAt,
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
