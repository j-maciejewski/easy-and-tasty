import { getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../taxonomy";

export const generateMetadata = () =>
  getSeoMetadata("cuisines", "Cuisines", "/cuisines");

export default function () {
  return <TaxonomyIndexPage taxonomy="cuisines" />;
}
