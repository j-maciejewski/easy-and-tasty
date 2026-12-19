import "server-only";
import { timingSafeEqual } from "node:crypto";

import { env } from "@/env";

/** Vercel cron requests carry `Authorization: Bearer $CRON_SECRET` */
export const isCronAuthorized = (request: Request) => {
  if (!env.CRON_SECRET) return false;

  const expected = Buffer.from(`Bearer ${env.CRON_SECRET}`);
  const received = Buffer.from(request.headers.get("authorization") ?? "");

  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
};
