import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { Path } from "@/config/paths";
import { authOptions } from "@/lib/auth";

// Not in the proxy: its cookie can hold a role from before a promotion
export default async function ({ children }: React.PropsWithChildren) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "admin") redirect(Path.DASHBOARD);

  return children;
}
