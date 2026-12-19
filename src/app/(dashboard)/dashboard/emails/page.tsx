import { EmailsTable } from "@/components/dashboard";
import { HydrateClient, trpc } from "@/trpc/server";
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
  await trpc.authorized.email.getEmails.prefetch(getEmailsTableInput(state));

  return (
    <HydrateClient>
      <EmailsTable />
    </HydrateClient>
  );
}
