import { ArticlesTable, PageHeader } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import {
  getArticlesTableInput,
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
    trpc.authorized.article.getArticles.queryOptions(
      getArticlesTableInput(state),
    ),
  );

  return (
    <HydrateClient>
      <PageHeader title="Articles" description="Pages and long-form content." />
      <ArticlesTable />
    </HydrateClient>
  );
}
