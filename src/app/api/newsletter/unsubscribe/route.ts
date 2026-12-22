import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { digestPreference } from "@/server/newsletter/digest";
import { verifyUnsubscribeToken } from "@/server/newsletter/token";

const page = (content: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Unsubscribe</title></head><body style="font-family: sans-serif; max-width: 480px; margin: 48px auto; padding: 0 16px;"><h1>Easy and Tasty</h1>${content}<p><a href="/">Back to recipes</a></p></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

const getUserId = (request: NextRequest) =>
  verifyUnsubscribeToken(request.nextUrl.searchParams.get("token"));

const invalidLink = () =>
  page(
    "<p>This unsubscribe link is invalid or has expired. You can turn the weekly email off from your account menu.</p>",
    400,
  );

// The link in the email. Only asks for confirmation, because mail scanners open links too.
// The form has no action, so it posts back to this URL with its token.
export const GET = (request: NextRequest) =>
  getUserId(request)
    ? page(
        '<p>Stop getting the weekly recipe email?</p><form method="post"><button type="submit" style="padding: 10px 20px; font: inherit; cursor: pointer;">Unsubscribe</button></form>',
      )
    : invalidLink();

// The form above, and the RFC 8058 one-click request mail clients send.
export const POST = async (request: NextRequest) => {
  const userId = getUserId(request);
  if (!userId) return invalidLink();

  await db
    .update(users)
    .set({ preferences: digestPreference(false) })
    .where(eq(users.id, userId));

  return page("<p>You won't get the weekly recipe email any more.</p>");
};
