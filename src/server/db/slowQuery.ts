export const SLOW_QUERY_MS = 500;
const MAX_QUERY_CHARS = 300;

/** The fields of postgres.js's `postgres:query` tracing context this reads. */
export type QueryTrace = {
  query: string | null;
  queued: number;
  complete: number | null;
};

/** Never includes parameter values: they can hold user data. */
export const slowQueryMessage = ({ query, queued, complete }: QueryTrace) => {
  if (complete === null) return null;
  // From queued, not sent: time spent waiting for a pooled connection is slowness too
  const ms = Math.round(complete - queued);
  if (ms < SLOW_QUERY_MS) return null;
  const text = (query ?? "").replace(/\s+/g, " ").trim();
  const shown =
    text.length > MAX_QUERY_CHARS ? `${text.slice(0, MAX_QUERY_CHARS)}…` : text;
  return `[db] slow query ${ms}ms: ${shown}`;
};
