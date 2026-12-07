import { Metadata } from "next";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { PageHeading } from "@/components/app/PageHeading";
import { TaxonomyGrid } from "@/components/app/TaxonomyGrid";
import { APP_DESCRIPTION } from "@/consts";
import { getCategories, getSeo } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeo("categories");

  if (!seo) return parseMetadata("Categories", APP_DESCRIPTION, "/categories");

  return parseMetadata(
    seo.title ?? "Categories",
    seo.description,
    "/categories",
    seo.image,
  );
}

export default async function () {
  const categories = await getCategories();

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "Categories", href: "/categories", active: true }]}
      />
      <PageHeading
        title="Categories"
        description="Pick a meal type or occasion to see every recipe that fits."
      />
      <TaxonomyGrid items={categories} basePath="/categories" />
    </div>
  );
}
