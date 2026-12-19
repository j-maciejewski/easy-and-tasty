import { redirect } from "next/navigation";

import { Path } from "@/config/paths";

export default function () {
  redirect(Path.DASHBOARD_EMAIL_TEMPLATES);
}
