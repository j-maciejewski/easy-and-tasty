import { getCuisines, getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../TaxonomyIndexPage";

export const generateMetadata = () =>
  getSeoMetadata("cuisines", "Cuisines", "/cuisines");

export default function () {
  return (
    <TaxonomyIndexPage
      title="Cuisines"
      description="Cook your way around the world, one cuisine at a time"
      path="/cuisines"
      items={getCuisines()}
    />
  );
}
