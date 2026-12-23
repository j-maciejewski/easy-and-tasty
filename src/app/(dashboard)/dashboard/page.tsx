import { PageHeader, SummaryStats } from "@/components/dashboard";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import { toURLSearchParams } from "@/utils/dashboard";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const tab = toURLSearchParams(await searchParams).get("tab");

  if (tab === "articles")
    await prefetch(trpc.authorized.article.getSummaryStats.queryOptions());
  else await prefetch(trpc.authorized.recipe.getSummaryStats.queryOptions());

  return (
    <HydrateClient>
      <PageHeader
        title="Summary"
        description="How recipes and articles are doing."
      />
      <SummaryStats />
    </HydrateClient>
  );
}
