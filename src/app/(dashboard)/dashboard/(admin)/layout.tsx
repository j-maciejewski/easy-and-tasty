import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { Path } from "@/config/paths";
import { authOptions } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";

// Not in the proxy: its cookie can hold a role from before a promotion
export default async function ({ children }: React.PropsWithChildren) {
  const session = await getServerSession(authOptions);

  if (!isAdmin(session?.user.role)) redirect(Path.DASHBOARD);

  return children;
}
