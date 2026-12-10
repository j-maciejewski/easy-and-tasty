import { notFound } from "next/navigation";

import { PageForm } from "@/components/dashboard/forms/PageForm";
import { parseId } from "@/lib/utils";
import { api, getQueryClient, getQueryKey, HydrateClient } from "@/trpc/server";

export default async function ({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const article = await getQueryClient().fetchQuery({
    queryKey: getQueryKey("authorized.article.getArticleById", id),
    queryFn: () => api.authorized.article.getArticleById(id),
  });
  if (!article) notFound();

  return (
    <HydrateClient>
      <PageForm pageId={id} />
    </HydrateClient>
  );
}
