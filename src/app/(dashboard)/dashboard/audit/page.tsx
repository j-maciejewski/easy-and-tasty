import { AuditTable, PageHeader } from "@/components/dashboard";
import { HydrateClient, trpc } from "@/trpc/server";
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
    trpc.authorized.audit.getEntries.prefetch(getAuditTableInput(state)),
    trpc.authorized.audit.getUsers.prefetch(),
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
