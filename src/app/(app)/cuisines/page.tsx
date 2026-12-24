import { getCuisines, getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../TaxonomyIndexPage";

const description = "Cook your way around the world, one cuisine at a time";

export const generateMetadata = () =>
  getSeoMetadata("cuisines", "Cuisines", "/cuisines", description);

export default function () {
  return (
    <TaxonomyIndexPage
      title="Cuisines"
      description={description}
      path="/cuisines"
      items={getCuisines()}
    />
  );
}
