export const DIETS = [
  "vegetarian",
  "vegan",
  "gluten-free",
  "dairy-free",
] as const;

export type Diet = (typeof DIETS)[number];

export const DIET_LABELS: Record<Diet, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "Gluten-free",
  "dairy-free": "Dairy-free",
};

export const VEGAN_IMPLIES: readonly Diet[] = ["vegetarian", "dairy-free"];

/** Unique labels in a fixed order, with the ones vegan implies added */
export const normalizeDiets = (diets: readonly Diet[]) =>
  DIETS.filter(
    (diet) =>
      diets.includes(diet) ||
      (diets.includes("vegan") && VEGAN_IMPLIES.includes(diet)),
  );
