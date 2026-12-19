import { type NextRequest, NextResponse } from "next/server";

import { isCronAuthorized } from "@/server/cron";
import { sendDigest } from "@/server/newsletter/digest";

export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(await sendDigest());
}
