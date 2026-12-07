import { TRPCError } from "@trpc/server";
import { and, eq, isNotNull } from "drizzle-orm";

import type { db as Db } from "@/server/db";
import {
  article_comments,
  articles,
  comments,
  recipes,
} from "@/server/db/schema";

type Database = typeof Db;

const notFound = (message: string) =>
  new TRPCError({ code: "NOT_FOUND", message });

// Engagement (comments, likes, bookmarks, ratings) is only allowed on
// published content. Missing and draft targets both read as "not found",
// so drafts aren't revealed and bad ids don't surface as FK errors.

export const assertPublishedRecipe = async (db: Database, recipeId: number) => {
  const [recipe] = await db
    .select({ id: recipes.id })
    .from(recipes)
    .where(and(eq(recipes.id, recipeId), isNotNull(recipes.publishedAt)))
    .limit(1);

  if (!recipe) throw notFound("Recipe not found");
};

export const assertPublishedArticle = async (
  db: Database,
  articleId: number,
) => {
  const [article] = await db
    .select({ id: articles.id })
    .from(articles)
    .where(and(eq(articles.id, articleId), isNotNull(articles.publishedAt)))
    .limit(1);

  if (!article) throw notFound("Article not found");
};

export const assertCommentOnPublishedRecipe = async (
  db: Database,
  commentId: number,
) => {
  const [comment] = await db
    .select({ id: comments.id })
    .from(comments)
    .innerJoin(recipes, eq(comments.recipeId, recipes.id))
    .where(and(eq(comments.id, commentId), isNotNull(recipes.publishedAt)))
    .limit(1);

  if (!comment) throw notFound("Comment not found");
};

export const assertCommentOnPublishedArticle = async (
  db: Database,
  commentId: number,
) => {
  const [comment] = await db
    .select({ id: article_comments.id })
    .from(article_comments)
    .innerJoin(articles, eq(article_comments.articleId, articles.id))
    .where(
      and(eq(article_comments.id, commentId), isNotNull(articles.publishedAt)),
    )
    .limit(1);

  if (!comment) throw notFound("Comment not found");
};
