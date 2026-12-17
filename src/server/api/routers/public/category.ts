import { publicTaxonomyProcedures } from "@/server/api/routers/public/taxonomy";
import { createTRPCRouter } from "@/server/api/trpc";
import { categories } from "@/server/db/schema";

const category = publicTaxonomyProcedures(categories);

export const publicCategoryRouter = createTRPCRouter({
  getCategories: category.list,
  getCategoriesSlugs: category.slugs,
  getCategoryBySlug: category.bySlug,
});
