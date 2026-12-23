import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { Path } from "@/config/paths";
import { authOptions } from "@/lib/auth";
import { isStaff } from "@/lib/roles";

export default async function () {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(Path.LOGIN);
  }

  redirect(isStaff(session.user.role) ? Path.DASHBOARD : Path.HOME);
}
