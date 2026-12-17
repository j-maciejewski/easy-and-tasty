import { getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../taxonomy";

export const generateMetadata = () =>
  getSeoMetadata("categories", "Categories", "/categories");

export default function () {
  return <TaxonomyIndexPage taxonomy="categories" />;
}
