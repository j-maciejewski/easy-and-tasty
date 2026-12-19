import { CuisinesTable, PageHeader } from "@/components/dashboard";

export default function () {
  return (
    <>
      <PageHeader
        title="Cuisines"
        description="Group recipes by where they come from."
      />
      <CuisinesTable />
    </>
  );
}
