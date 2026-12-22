import { type NextRequest, NextResponse } from "next/server";

import { isCronAuthorized } from "@/server/cron";
import { sendDigest } from "@/server/newsletter/digest";

// Must be a literal; keep equal to SEND_MAX_DURATION_S
export const maxDuration = 300;

// Scheduled twice on the same day (vercel.json): the second run finishes a digest that was cut off,
// and does nothing after a complete one.
export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(await sendDigest());
}
