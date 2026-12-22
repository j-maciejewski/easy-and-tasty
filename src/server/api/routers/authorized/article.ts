import { and, asc, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { z } from "zod";

import { pageFormSchema, stringifyPageSections } from "@/constants";
import { articleCacheTags } from "@/lib/cacheTags";
import {
  countAll,
  createSummaryStats,
  idInput,
  isUnchangedSince,
  keepPublishedAt,
  orderInput,
  statusFilter,
  statusInput,
  type Transaction,
  toPagination,
  withUniqueConflict,
} from "@/server/api/helpers";
import { contentAdminProcedures } from "@/server/api/routers/authorized/contentAdmin";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  article_comment_likes,
  article_comments,
  articles,
  events,
  users,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

const sortableColumns = {
  title: sql`lower(${articles.title})`,
  slug: articles.slug,
  description: sql`lower(${articles.description})`,
  createdAt: articles.createdAt,
  updatedAt: articles.updatedAt,
  publishedAt: articles.publishedAt,
};

const deleteArticlesWithRelations = async (tx: Transaction, ids: number[]) => {
  await tx
    .delete(article_comment_likes)
    .where(
      inArray(
        article_comment_likes.articleCommentId,
        tx
          .select({ id: article_comments.id })
          .from(article_comments)
          .where(inArray(article_comments.articleId, ids)),
      ),
    );
  await tx
    .delete(article_comments)
    .where(inArray(article_comments.articleId, ids));
  await tx
    .delete(events)
    .where(
      and(eq(events.entityType, "article"), inArray(events.entityId, ids)),
    );
  await tx.delete(articles).where(inArray(articles.id, ids));
};

const content = contentAdminProcedures({
  type: "article",
  table: articles,
  cacheTags: articleCacheTags,
  deleteWithRelations: deleteArticlesWithRelations,
});

const articleInput = pageFormSchema;

const toArticleValues = (input: z.infer<typeof articleInput>) => ({
  title: input.title,
  image: input.image,
  slug: input.slug,
  description: input.description,
  content: stringifyPageSections(input.sections),
});

export const authorizedArticleRouter = createTRPCRouter({
  getSummaryStats: authorizedProcedure.query(async ({ ctx }) => {
    const stats = createSummaryStats(ctx.db);

    const [content, views, comments, topViewed, recentComments] =
      await Promise.all([
        stats.contentTotals(articles),
        stats.viewActivity("article"),
        stats.activity(article_comments, article_comments.createdAt),
        stats.topViewed(articles, "article"),
        ctx.db
          .select({
            id: article_comments.id,
            text: article_comments.text,
            createdAt: article_comments.createdAt,
            article: {
              id: articles.id,
              title: articles.title,
              slug: articles.slug,
            },
            user: { name: users.name },
          })
          .from(article_comments)
          .innerJoin(articles, eq(article_comments.articleId, articles.id))
          .leftJoin(users, eq(article_comments.userId, users.id))
          .orderBy(desc(article_comments.createdAt))
          .limit(6),
      ]);

    return {
      content,
      totals: { views: views.totals, comments: comments.totals },
      trend: stats.trend({ views: views.byDay, comments: comments.byDay }),
      topViewed,
      recentComments,
    };
  }),

  getArticles: authorizedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        ...orderInput,
        page: z.number().int().min(1).optional().default(1),
        limit: z.number().int().min(1).max(100).optional().default(10),
        status: statusInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const pattern = `%${input.query ?? ""}%`;
      const where = and(
        input.query
          ? or(
              ilike(articles.title, pattern),
              ilike(articles.slug, pattern),
              ilike(articles.description, pattern),
            )
          : undefined,
        statusFilter(articles.publishedAt, input.status),
      );

      const sortColumn =
        sortableColumns[input.orderBy as keyof typeof sortableColumns] ??
        articles.createdAt;

      const [results, totalResults] = await Promise.all([
        ctx.db
          .select({
            id: articles.id,
            title: articles.title,
            slug: articles.slug,
            description: articles.description,
            createdAt: articles.createdAt,
            updatedAt: articles.updatedAt,
            publishedAt: articles.publishedAt,
          })
          .from(articles)
          .where(where)
          .orderBy(
            // Unset dates (e.g. drafts' publishedAt) sort last in both directions.
            input.orderDir === "desc"
              ? sql`${sortColumn} DESC NULLS LAST`
              : sql`${sortColumn} ASC NULLS LAST`,
            asc(articles.id),
          )
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.select({ total: countAll }).from(articles).where(where),
      ]);

      return {
        results,
        pagination: toPagination(
          totalResults[0]?.total ?? 0,
          input.page,
          input.limit,
        ),
      };
    }),

  getPreviewLink: content.getPreviewLink,

  getArticle: authorizedProcedure
    .input(z.string())
    .query(({ ctx, input: articleSlug }) => {
      return ctx.db.query.articles.findFirst({
        orderBy: (articles, { desc }) => [desc(articles.createdAt)],
        where: eq(articles.slug, articleSlug.toLowerCase()),
      });
    }),

  getArticleById: authorizedProcedure
    .input(idInput)
    .query(({ ctx, input: articleId }) => {
      return ctx.db.query.articles.findFirst({
        where: eq(articles.id, articleId),
      });
    }),

  addArticle: authorizedProcedure
    .input(articleInput)
    .mutation(async ({ ctx, input }) => {
      const [inserted] = await withUniqueConflict(() =>
        ctx.db
          .insert(articles)
          .values({
            ...toArticleValues(input),
            publishedAt: input.published ? new Date() : null,
          })
          .returning({ id: articles.id }),
      );

      revalidateContent(...articleCacheTags([input.slug]));

      return { id: inserted?.id };
    }),

  editArticle: authorizedProcedure
    .input(articleInput.extend({ id: idInput, updatedAt: z.date().nullable() }))
    .mutation(async ({ ctx, input }) => {
      // Read before updating: the slug can change.
      const previousSlugs = await content.getSlugs(ctx.db, [input.id]);

      const updatedAt = new Date();

      const [updated] = await withUniqueConflict(() =>
        ctx.db
          .update(articles)
          .set({
            ...toArticleValues(input),
            publishedAt: input.published
              ? keepPublishedAt(articles.publishedAt)
              : null,
            updatedAt,
          })
          .where(
            and(
              eq(articles.id, input.id),
              isUnchangedSince(articles.updatedAt, input.updatedAt),
            ),
          )
          .returning({ id: articles.id }),
      );

      if (!updated) throw await content.getEditError(ctx.db, input.id);

      revalidateContent(...articleCacheTags([...previousSlugs, input.slug]));

      return { updatedAt };
    }),

  publishArticle: content.publish,
  unpublishArticle: content.unpublish,
  deleteArticle: content.delete,
  bulkSetPublished: content.bulkSetPublished,
  bulkDelete: content.bulkDelete,
});
