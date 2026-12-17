import { api } from "@/trpc/server";

import { getTaxonomyItemMetadata, TaxonomyRecipesPage } from "../../taxonomy";

export const generateMetadata = ({ params }: PageProps<"/cuisines/[slug]">) =>
  getTaxonomyItemMetadata("cuisines", params);

export const generateStaticParams = () => api.public.cuisine.getCuisinesSlugs();

export default function ({ params }: PageProps<"/cuisines/[slug]">) {
  return <TaxonomyRecipesPage taxonomy="cuisines" params={params} />;
}
