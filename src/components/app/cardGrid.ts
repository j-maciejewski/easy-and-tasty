export const recipeListGridClassName =
  "grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-x-6 gap-y-10";

/** The grid of 1, 2 or 3 columns by screen width */
export const cardGridClassName =
  "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

/** `sizes` for cards in the listing grid: 4 columns, then 3, 2 and 1 */
export const recipeListGridSizes =
  "(min-width: 1064px) 294px, (min-width: 800px) 33vw, (min-width: 536px) 50vw, calc(100vw - 2rem)";

/** Roughly the first row on desktop, where the images are the LCP candidates */
export const PRIORITY_CARDS = 3;
