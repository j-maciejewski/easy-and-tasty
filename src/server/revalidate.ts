import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/cacheTags";

/**
 * Expire cached data for the given tags and the statically generated public pages after a content
 * mutation.
 *
 * Mutations run inside the tRPC route handler, where `updateTag` is unavailable, so tags are expired
 * with `{ expire: 0 }`: the next request renders fresh data instead of one more stale response.
 *
 * Many public pages are prerendered and also read uncached data (home/article sections, article
 * lists, taxonomy previews), so the whole `(app)` route tree is revalidated as well. Pages are
 * regenerated lazily on their next visit.
 */
export function revalidateContent(...tags: string[]) {
  for (const tag of new Set(tags)) {
    revalidateTag(tag, { expire: 0 });
  }

  revalidatePath("/", "layout");
}

/**
 * Refresh a single recipe's cached detail after a user rates it, so its rating summary updates.
 * Uses stale-while-revalidate, since ratings are frequent and a slightly stale average is harmless.
 * Listings that show ratings catch up within `REVALIDATE_TIME`.
 */
export function revalidateRecipeRating(slug: string) {
  revalidateTag(CACHE_TAGS.recipe(slug), "max");
}
