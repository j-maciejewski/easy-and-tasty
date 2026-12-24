import { notFound } from "next/navigation";

import { PageForm, ResetOnVisit } from "@/components/dashboard";
import { parseId } from "@/lib/utils";
import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";

export default async function ({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const article = await getQueryClient().query(
    trpc.authorized.article.getArticleById.queryOptions(id),
  );
  if (!article) notFound();

  return (
    <HydrateClient>
      <ResetOnVisit>
        <PageForm pageId={id} />
      </ResetOnVisit>
    </HydrateClient>
  );
}
