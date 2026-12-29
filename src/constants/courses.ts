/** In the order a meal is served */
export const COURSES = ["starter", "main", "side", "dessert", "drink"] as const;

export type Course = (typeof COURSES)[number];

export const COURSE_LABELS: Record<Course, string> = {
  starter: "Starters",
  main: "Mains",
  side: "Sides",
  dessert: "Desserts",
  drink: "Drinks",
};

export const groupByCourse = <T extends { course: Course }>(recipes: T[]) =>
  COURSES.map((course) => ({
    course,
    recipes: recipes.filter((recipe) => recipe.course === course),
  })).filter((group) => group.recipes.length > 0);
