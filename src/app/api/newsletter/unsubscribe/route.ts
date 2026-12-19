import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { digestPreference } from "@/server/newsletter/digest";
import { verifyUnsubscribeToken } from "@/server/newsletter/token";

const page = (message: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Unsubscribe</title></head><body style="font-family: sans-serif; max-width: 480px; margin: 48px auto; padding: 0 16px;"><h1>Easy and Tasty</h1><p>${message}</p><p><a href="/">Back to recipes</a></p></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

const unsubscribe = async (request: NextRequest) => {
  const userId = verifyUnsubscribeToken(
    request.nextUrl.searchParams.get("token"),
  );
  if (!userId) {
    return page(
      "This unsubscribe link is invalid or has expired. You can turn the weekly email off from your account menu.",
      400,
    );
  }

  await db
    .update(users)
    .set({ preferences: digestPreference(false) })
    .where(eq(users.id, userId));

  return page("You won't get the weekly recipe email any more.");
};

// GET is the link in the email; POST is the RFC 8058 one-click request mail clients send.
export const GET = unsubscribe;
export const POST = unsubscribe;
