export const DIFFICULTIES = ["easy", "medium", "hard"] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

export const BUDGETS = ["cheap", "medium", "pricey"] as const;
