import { Metadata } from "next";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { PageHeading } from "@/components/app/PageHeading";
import { TaxonomyGrid } from "@/components/app/TaxonomyGrid";
import { APP_DESCRIPTION } from "@/consts";
import { getCuisines, getSeo } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeo("cuisines");

  if (!seo) return parseMetadata("Cuisines", APP_DESCRIPTION, "/cuisines");

  return parseMetadata(
    seo.title ?? "Cuisines",
    seo.description,
    "/cuisines",
    seo.image,
  );
}

export default async function () {
  const cuisines = await getCuisines();

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "Cuisines", href: "/cuisines", active: true }]}
      />
      <PageHeading
        title="Cuisines"
        description="Cook your way around the world, one cuisine at a time."
      />
      <TaxonomyGrid items={cuisines} basePath="/cuisines" />
    </div>
  );
}
