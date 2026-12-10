import { ArticlesTable } from "@/components/dashboard/tables/ArticlesTable/ArticlesTable";
import { HydrateClient, trpc } from "@/trpc/server";
import {
  getArticlesTableInput,
  parseTableState,
  toURLSearchParams,
} from "@/utils/dashboard/tableParams";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = parseTableState(toURLSearchParams(await searchParams));
  void trpc.authorized.article.getArticles.prefetch(
    getArticlesTableInput(state),
  );

  return (
    <HydrateClient>
      <ArticlesTable />
    </HydrateClient>
  );
}
