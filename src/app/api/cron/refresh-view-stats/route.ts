import { type NextRequest, NextResponse } from "next/server";

import { isCronAuthorized } from "@/server/cron";
import { db } from "@/server/db";
import { recipeCoViews, recipeViewStats } from "@/server/db/schema";
import { revalidateViewStats } from "@/server/revalidate";

// Refreshing takes longer as views grow; Hobby allows up to 300 with `fluid` in vercel.json
export const maxDuration = 300;

export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await db.refreshMaterializedView(recipeViewStats).concurrently();
  await db.refreshMaterializedView(recipeCoViews).concurrently();
  revalidateViewStats();

  return NextResponse.json({ refreshed: true });
}
