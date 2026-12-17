import { taxonomyAdminProcedures } from "@/server/api/routers/authorized/taxonomy";
import { createTRPCRouter } from "@/server/api/trpc";

const category = taxonomyAdminProcedures("category");

export const authorizedCategoryRouter = createTRPCRouter({
  getCategory: category.get,
  getCategories: category.list,
  addCategory: category.add,
  editCategory: category.edit,
  publishCategory: category.publish,
  unpublishCategory: category.unpublish,
  deleteCategory: category.delete,
  bulkSetPublished: category.bulkSetPublished,
  bulkDelete: category.bulkDelete,
});
