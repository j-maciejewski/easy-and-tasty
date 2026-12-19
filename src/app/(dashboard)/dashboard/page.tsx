import { PageHeader, SummaryStats } from "@/components/dashboard";
import { HydrateClient, trpc } from "@/trpc/server";
import { toURLSearchParams } from "@/utils/dashboard";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const tab = toURLSearchParams(await searchParams).get("tab");

  if (tab === "articles")
    await trpc.authorized.article.getSummaryStats.prefetch();
  else await trpc.authorized.recipe.getSummaryStats.prefetch();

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
