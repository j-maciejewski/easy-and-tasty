// "createdAt" sorts by publish date; the name stays because it is in shared URLs
export const RECIPE_SORTS = ["createdAt", "title", "rating", "time"] as const;

export type RecipeSort = (typeof RECIPE_SORTS)[number];

export const RECIPE_SORT_LABELS: Record<RecipeSort, string> = {
  createdAt: "Newest",
  title: "Alphabetical",
  rating: "Top rated",
  time: "Quickest",
};
