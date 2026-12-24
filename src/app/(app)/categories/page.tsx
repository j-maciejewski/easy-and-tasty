import { getCategories, getSeoMetadata } from "@/lib/data";

import { TaxonomyIndexPage } from "../TaxonomyIndexPage";

const description =
  "Pick a meal type or occasion to see every recipe that fits";

export const generateMetadata = () =>
  getSeoMetadata("categories", "Categories", "/categories", description);

export default function () {
  return (
    <TaxonomyIndexPage
      title="Categories"
      description={description}
      path="/categories"
      items={getCategories()}
    />
  );
}
