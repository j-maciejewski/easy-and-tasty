import { taxonomyAdminProcedures } from "@/server/api/routers/authorized/taxonomy";
import { createTRPCRouter } from "@/server/api/trpc";

const cuisine = taxonomyAdminProcedures("cuisine");

export const authorizedCuisineRouter = createTRPCRouter({
  getCuisine: cuisine.get,
  getCuisines: cuisine.list,
  addCuisine: cuisine.add,
  editCuisine: cuisine.edit,
  publishCuisine: cuisine.publish,
  unpublishCuisine: cuisine.unpublish,
  deleteCuisine: cuisine.delete,
  bulkSetPublished: cuisine.bulkSetPublished,
  bulkDelete: cuisine.bulkDelete,
});
