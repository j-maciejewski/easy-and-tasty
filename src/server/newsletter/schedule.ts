// A weekly cron that runs a little late, or a manual send, must not send twice in one week.
export const DIGEST_MIN_INTERVAL_MS = 6 * 24 * 60 * 60 * 1000;
export const DIGEST_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

// How long a request that sends newsletters may run; every such route (cron, /api/trpc-send) sets it as `maxDuration`.
// Hobby accepts up to 300, but only with `fluid` in vercel.json: otherwise more than 60 fails the deployment.
export const SEND_MAX_DURATION_S = 60;

// Room for the email in flight when the time runs out.
const SEND_BUDGET_MS = (SEND_MAX_DURATION_S - 10) * 1000;

/** Whether a run started at `startedAt` can begin another email before its function is killed. */
export const hasTimeToSend = (startedAt: number, now = Date.now()) =>
  now - startedAt < SEND_BUDGET_MS;

/** Kept with a send until it finishes: when it last moved, and the last subscriber it got to. */
export type SendProgress = {
  at: string;
  after: { createdAt: string; id: string } | null;
};

type Cursor = NonNullable<SendProgress["after"]>;

const SUBSCRIBER_PAGE_SIZE = 500;

/** Yields rows after `after` in keyset order, fetching `pageSize` at a time and only when needed. */
export async function* keysetPages<T extends Cursor>(
  fetchPage: (after: Cursor | null, limit: number) => Promise<T[]>,
  after: Cursor | null,
  pageSize = SUBSCRIBER_PAGE_SIZE,
): AsyncGenerator<T> {
  let cursor = after;
  while (true) {
    const page = await fetchPage(cursor, pageSize);
    yield* page;
    const last = page.at(-1);
    if (!last || page.length < pageSize) return;
    cursor = { createdAt: last.createdAt, id: last.id };
  }
}

/** Whether a send was cut off (its function was killed) recently enough to finish it. */
export const isResumable = (
  startedAt: string,
  progress: SendProgress | undefined,
  now: number,
) =>
  progress !== undefined &&
  now - Date.parse(progress.at) >= SEND_MAX_DURATION_S * 1000 &&
  now - Date.parse(startedAt) < DIGEST_MIN_INTERVAL_MS;

export type DigestDecision =
  | { send: true }
  | { send: false; reason: "recently-sent" | "no-recipes" | "no-subscribers" };

export const shouldSendDigest = ({
  lastSentAt,
  recipeCount,
  subscriberCount,
  now = Date.now(),
}: {
  lastSentAt: Date | null;
  recipeCount: number;
  subscriberCount: number;
  now?: number;
}): DigestDecision => {
  if (lastSentAt && now - lastSentAt.getTime() < DIGEST_MIN_INTERVAL_MS) {
    return { send: false, reason: "recently-sent" };
  }
  if (recipeCount === 0) return { send: false, reason: "no-recipes" };
  if (subscriberCount === 0) return { send: false, reason: "no-subscribers" };

  return { send: true };
};
