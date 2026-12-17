import { TRPCError } from "@trpc/server";
import { and, eq, isNotNull } from "drizzle-orm";

import { commentSources, type Database } from "@/server/api/helpers";

type TargetType = keyof typeof commentSources;

const notFound = (message: string) =>
  new TRPCError({ code: "NOT_FOUND", message });

// Engagement (comments, likes, bookmarks, ratings) is only allowed on
// published content. Missing and draft targets both read as "not found",
// so drafts aren't revealed and bad ids don't surface as FK errors.

export const assertPublished = async (
  db: Database,
  type: TargetType,
  id: number,
) => {
  const { target } = commentSources[type];
  const [found] = await db
    .select({ id: target.id })
    .from(target)
    .where(and(eq(target.id, id), isNotNull(target.publishedAt)))
    .limit(1);

  if (!found) {
    throw notFound(`${type === "recipe" ? "Recipe" : "Article"} not found`);
  }
};

export const assertCommentOnPublished = async (
  db: Database,
  type: TargetType,
  commentId: number,
) => {
  const source = commentSources[type];
  const [comment] = await db
    .select({ id: source.comments.id })
    .from(source.comments)
    .innerJoin(source.target, eq(source.targetId, source.target.id))
    .where(
      and(
        eq(source.comments.id, commentId),
        isNotNull(source.target.publishedAt),
      ),
    )
    .limit(1);

  if (!comment) throw notFound("Comment not found");
};
