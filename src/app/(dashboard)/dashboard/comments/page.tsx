import { CommentsTable } from "@/components/dashboard/tables/CommentsTable/CommentsTable";
import { HydrateClient, trpc } from "@/trpc/server";
import {
  getCommentsTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard/tableParams";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  void trpc.authorized.comment.getComments.prefetch(
    getCommentsTableInput(state),
  );

  return (
    <HydrateClient>
      <CommentsTable />
    </HydrateClient>
  );
}
