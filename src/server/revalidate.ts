import "server-only";
import { revalidateTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/cacheTags";

/**
 * `updateTag` is unavailable in the tRPC route handler, so tags expire with `{ expire: 0 }`: the
 * next request renders fresh data instead of one more stale response. Prerendered pages carry the
 * tags of the loaders they read (`@/lib/data`), so exactly the pages showing that data regenerate.
 */
export function revalidateContent(...tags: string[]) {
  // Content can reference uploaded files, so the media library's usage index may change too.
  for (const tag of new Set([...tags, CACHE_TAGS.media])) {
    revalidateTag(tag, { expire: 0 });
  }
}

/**
 * Expired at once rather than stale-while-revalidate, because the rater refreshes right away and
 * expects their rating in the average. Listings catch up within the `content` revalidate time.
 */
export function revalidateRecipeRating(slug: string) {
  revalidateTag(CACHE_TAGS.recipe(slug), { expire: 0 });
}

export function revalidateComments() {
  revalidateTag(CACHE_TAGS.comments, { expire: 0 });
}

export function revalidateMedia() {
  revalidateTag(CACHE_TAGS.media, { expire: 0 });
}

/** Mark the most viewed, trending and "also viewed" lists stale after the daily view stats refresh. */
export function revalidateViewStats() {
  revalidateTag(CACHE_TAGS.viewStats, "max");
}
