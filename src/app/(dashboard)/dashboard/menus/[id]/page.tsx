import { notFound } from "next/navigation";

import { MenuForm, ResetOnVisit } from "@/components/dashboard";
import { parseId } from "@/lib/utils";
import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";

export default async function ({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const menu = await getQueryClient().query(
    trpc.authorized.menu.getMenuById.queryOptions(id),
  );
  if (!menu) notFound();

  return (
    <HydrateClient>
      <ResetOnVisit>
        <MenuForm menuId={id} />
      </ResetOnVisit>
    </HydrateClient>
  );
}
