import { TRPCError } from "@trpc/server";
import { and, eq, isNotNull, isNull } from "drizzle-orm";

import { commentSources, type Database } from "@/server/api/helpers";
import { tooManyAttemptsMessage } from "@/server/auth/authRateLimits";
import { consumeAll, type RateLimiter } from "@/server/auth/rateLimit";

type TargetType = keyof typeof commentSources;

const notFound = (message: string) =>
  new TRPCError({ code: "NOT_FOUND", message });

const WINDOW_MS = 10 * 60 * 1000;

export const engagementLimits = {
  // Comments go live without moderation, so cap how fast one account can post
  comments: {
    name: "commentByUser",
    limit: 10,
    windowMs: WINDOW_MS,
  },
  // Comment edits and deletes, profile changes and ratings expire cached pages
  commentEdits: {
    name: "commentEditByUser",
    limit: 30,
    windowMs: WINDOW_MS,
  },
  profileEdits: {
    name: "profileEditByUser",
    limit: 30,
    windowMs: WINDOW_MS,
  },
  ratings: {
    name: "ratingByUser",
    limit: 30,
    windowMs: WINDOW_MS,
  },
  // Sent without an account, so counted per visitor hash
  reports: {
    name: "reportByVisitor",
    limit: 10,
    windowMs: 60 * 60 * 1000,
  },
  // Bookmarks, collections and comment likes
  toggles: {
    name: "toggleByUser",
    limit: 100,
    windowMs: WINDOW_MS,
  },
};

export const enforceRateLimit = async (limiter: RateLimiter, key: string) => {
  const result = await consumeAll([[limiter, key]]);
  if (!result.allowed) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: tooManyAttemptsMessage(result.retryAfterMs),
    });
  }
};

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

/** Replies are one level deep and stay on their parent's recipe or article. */
export const assertReplyParent = async (
  db: Database,
  type: TargetType,
  parentId: number,
  targetId: number,
) => {
  const source = commentSources[type];
  const [parent] = await db
    .select({ id: source.comments.id })
    .from(source.comments)
    .where(
      and(
        eq(source.comments.id, parentId),
        eq(source.targetId, targetId),
        isNull(source.comments.parentId),
      ),
    )
    .limit(1);

  if (!parent) throw notFound("Comment not found");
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
