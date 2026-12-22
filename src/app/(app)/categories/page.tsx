import { getCategories, getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../TaxonomyIndexPage";

export const generateMetadata = () =>
  getSeoMetadata("categories", "Categories", "/categories");

export default function () {
  return (
    <TaxonomyIndexPage
      title="Categories"
      description="Pick a meal type or occasion to see every recipe that fits"
      path="/categories"
      items={getCategories()}
    />
  );
}
