import type { ComponentProps } from "react";

import { Breadcrumbs, PageHeading, TaxonomyGrid } from "@/components/app";

type TaxonomyIndexPageProps = {
  title: string;
  description: string;
  path: ComponentProps<typeof TaxonomyGrid>["basePath"];
  items: Promise<ComponentProps<typeof TaxonomyGrid>["items"]>;
};

// Kept out of taxonomy.tsx: the recipe lists there would add tRPC to this page's JS
export const TaxonomyIndexPage = async ({
  title,
  description,
  path,
  items,
}: TaxonomyIndexPageProps) => (
  <div className="w-full">
    <Breadcrumbs paths={[{ label: title, href: path, active: true }]} />
    <PageHeading title={title} description={description} />
    <TaxonomyGrid items={await items} basePath={path} />
  </div>
);
