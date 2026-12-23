import { CommentsTable, PageHeader } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getCommentsTableInput,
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
    trpc.authorized.comment.getComments.queryOptions(
      getCommentsTableInput(state),
    ),
  );

  return (
    <HydrateClient>
      <PageHeader
        title="Comments"
        description="Moderate what readers write under recipes."
      />
      <CommentsTable />
    </HydrateClient>
  );
}
