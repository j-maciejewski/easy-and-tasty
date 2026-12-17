import { publicTaxonomyProcedures } from "@/server/api/routers/public/taxonomy";
import { createTRPCRouter } from "@/server/api/trpc";
import { cuisines } from "@/server/db/schema";

const cuisine = publicTaxonomyProcedures(cuisines);

export const publicCuisineRouter = createTRPCRouter({
  getCuisines: cuisine.list,
  getCuisinesSlugs: cuisine.slugs,
  getCuisineBySlug: cuisine.bySlug,
});
