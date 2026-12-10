import { UsersTable } from "@/components/dashboard/tables/UsersTable/UsersTable";
import { HydrateClient, trpc } from "@/trpc/server";
import {
  getUsersTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard/tableParams";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  void trpc.authorized.user.getUsers.prefetch(getUsersTableInput(state));

  return (
    <HydrateClient>
      <UsersTable />
    </HydrateClient>
  );
}
