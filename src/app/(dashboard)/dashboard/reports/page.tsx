import { PageHeader, ReportsTable } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getReportsTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  await prefetch(
    trpc.authorized.report.getReports.queryOptions(getReportsTableInput(state)),
  );

  return (
    <HydrateClient>
      <PageHeader
        title="Reports"
        description="Mistakes readers found in recipes."
      />
      <ReportsTable />
    </HydrateClient>
  );
}
