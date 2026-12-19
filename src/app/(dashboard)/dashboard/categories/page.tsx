import { CategoriesTable, PageHeader } from "@/components/dashboard";

export default function () {
  return (
    <>
      <PageHeader
        title="Categories"
        description="Group recipes by course or main ingredient."
      />
      <CategoriesTable />
    </>
  );
}
