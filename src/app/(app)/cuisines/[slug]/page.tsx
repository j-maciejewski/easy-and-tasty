import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { getTaxonomyItemMetadata, TaxonomyRecipesPage } from "../../taxonomy";

// Unknown slugs wait for their static render instead of getting the App Shell
// first, so notFound() still answers 404.
export const ensureStatic = "navigation";

export const generateMetadata = ({ params }: PageProps<"/cuisines/[slug]">) =>
  getTaxonomyItemMetadata("cuisines", params);

export const generateStaticParams = async () =>
  withPlaceholderParam(await api.public.cuisine.getCuisinesSlugs(), {
    slug: "_",
  });

export default function ({ params }: PageProps<"/cuisines/[slug]">) {
  return <TaxonomyRecipesPage taxonomy="cuisines" params={params} />;
}
