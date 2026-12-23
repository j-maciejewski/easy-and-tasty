import "server-only";
import { revalidateTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/cacheTags";

/**
 * Expire cached data for the given tags after a content mutation.
 *
 * Mutations run inside the tRPC route handler, where `updateTag` is unavailable, so tags are expired
 * with `{ expire: 0 }`: the next request renders fresh data instead of one more stale response.
 *
 * Every public page reads through the tagged loaders in `@/lib/data`, and their tags are attached to
 * the prerendered pages too, so expiring a tag regenerates exactly the pages that show that data.
 */
export function revalidateContent(...tags: string[]) {
  // Content can reference uploaded files, so the media library's usage index may change too.
  for (const tag of new Set([...tags, CACHE_TAGS.media])) {
    revalidateTag(tag, { expire: 0 });
  }
}

/**
 * Expire a single recipe's cached detail after a user rates it. Expired immediately rather than
 * stale-while-revalidate, because the rater refreshes the page right away and expects their rating
 * reflected in the average. Listings that show ratings catch up within the `content` cacheLife profile's revalidate time.
 */
export function revalidateRecipeRating(slug: string) {
  revalidateTag(CACHE_TAGS.recipe(slug), { expire: 0 });
}

/** Expire the recent-comments section, so edited and deleted comments update right away. */
export function revalidateComments() {
  revalidateTag(CACHE_TAGS.comments, { expire: 0 });
}

/** Expire the media library listing after files are uploaded, deleted or renamed. */
export function revalidateMedia() {
  revalidateTag(CACHE_TAGS.media, { expire: 0 });
}

/** Mark the most viewed, trending and "also viewed" lists stale after the daily view stats refresh. */
export function revalidateViewStats() {
  revalidateTag(CACHE_TAGS.viewStats, "max");
}
