import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { getTaxonomyItemMetadata, TaxonomyRecipesPage } from "../../taxonomy";

export const generateMetadata = ({ params }: PageProps<"/cuisines/[slug]">) =>
  getTaxonomyItemMetadata("cuisines", params);

export const generateStaticParams = async () =>
  withPlaceholderParam(await api.public.cuisine.getCuisinesSlugs(), {
    slug: "_",
  });

export default function ({ params }: PageProps<"/cuisines/[slug]">) {
  return <TaxonomyRecipesPage taxonomy="cuisines" params={params} />;
}
