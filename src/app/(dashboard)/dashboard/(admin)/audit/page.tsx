import { AuditTable, PageHeader } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getAuditTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  await Promise.all([
    prefetch(
      trpc.authorized.audit.getEntries.queryOptions(getAuditTableInput(state)),
    ),
    prefetch(trpc.authorized.audit.getUsers.queryOptions()),
  ]);

  return (
    <HydrateClient>
      <PageHeader
        title="Audit log"
        description="Who changed what, newest first."
      />
      <AuditTable />
    </HydrateClient>
  );
}
