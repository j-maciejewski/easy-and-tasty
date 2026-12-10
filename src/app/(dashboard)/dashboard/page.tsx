import { SummaryStats } from "@/components/dashboard/SummaryStats";
import { HydrateClient, trpc } from "@/trpc/server";
import { toURLSearchParams } from "@/utils/dashboard/tableParams";

export default async function ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const tab = toURLSearchParams(await searchParams).get("tab");

  if (tab === "articles")
    void trpc.authorized.article.getSummaryStats.prefetch();
  else void trpc.authorized.recipe.getSummaryStats.prefetch();

  return (
    <HydrateClient>
      <SummaryStats />
    </HydrateClient>
  );
}
