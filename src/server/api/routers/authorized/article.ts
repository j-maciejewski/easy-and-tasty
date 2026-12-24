import { and, desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";

import { pageFormSchema, stringifyPageSections } from "@/constants";
import { articleCacheTags } from "@/lib/cacheTags";
import {
  createSummaryStats,
  idInput,
  isUnchangedSince,
  keepPublishedAt,
  type Transaction,
  withUniqueConflict,
} from "@/server/api/helpers";
import {
  contentAdminProcedures,
  listProcedure,
  previewLinkProcedure,
} from "@/server/api/routers/authorized/contentAdmin";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  article_comment_likes,
  article_comments,
  articles,
  events,
  users,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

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

const toArticleValues = (input: z.infer<typeof pageFormSchema>) => ({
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

  getArticles: listProcedure(articles),

  getPreviewLink: previewLinkProcedure("article", articles),

  getArticleById: authorizedProcedure
    .input(idInput)
    .query(({ ctx, input: articleId }) => {
      return ctx.db.query.articles.findFirst({
        where: eq(articles.id, articleId),
      });
    }),

  addArticle: authorizedProcedure
    .input(pageFormSchema)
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
    .input(
      pageFormSchema.extend({ id: idInput, updatedAt: z.date().nullable() }),
    )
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
