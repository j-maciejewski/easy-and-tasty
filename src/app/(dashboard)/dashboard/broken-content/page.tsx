import { BrokenContentTable, PageHeader } from "@/components/dashboard";

export default function () {
  return (
    <>
      <PageHeader
        title="Broken content"
        description="Recipes, articles and home page sections that need fixing."
      />
      <BrokenContentTable />
    </>
  );
}
