import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { getTaxonomyItemMetadata, TaxonomyRecipesPage } from "../../taxonomy";

export const generateMetadata = ({ params }: PageProps<"/categories/[slug]">) =>
  getTaxonomyItemMetadata("categories", params);

export const generateStaticParams = async () =>
  withPlaceholderParam(await api.public.category.getCategoriesSlugs(), {
    slug: "_",
  });

export default function ({ params }: PageProps<"/categories/[slug]">) {
  return <TaxonomyRecipesPage taxonomy="categories" params={params} />;
}
