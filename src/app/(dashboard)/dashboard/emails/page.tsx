import { EmailsTable, PageHeader } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getEmailsTableInput,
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
    trpc.authorized.email.getEmails.queryOptions(getEmailsTableInput(state)),
  );

  return (
    <HydrateClient>
      <PageHeader
        title="Emails"
        description="Every email the site sent, with recipients masked."
      />
      <EmailsTable />
    </HydrateClient>
  );
}
