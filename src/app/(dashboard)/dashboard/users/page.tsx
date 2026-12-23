import { PageHeader, UsersTable } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getUsersTableInput,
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
    trpc.authorized.user.getUsers.queryOptions(getUsersTableInput(state)),
  );

  return (
    <HydrateClient>
      <PageHeader title="Users" description="Accounts and roles." />
      <UsersTable />
    </HydrateClient>
  );
}
