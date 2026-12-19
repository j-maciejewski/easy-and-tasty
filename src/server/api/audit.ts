import type { AuditSummary } from "@/server/db/schema";

// Mutations that change nothing worth auditing.
const SKIPPED_ACTIONS = new Set([
  "user.updateUserPreferences",
  "analytics.exportCsv",
]);

// Defaults to the router name.
const ENTITY_TYPE_OVERRIDES: Record<string, string> = {
  "comment.deleteCommentsByUser": "user",
};

// Allowlist, so passwords, tokens and content bodies never reach the log.
const SUMMARY_KEYS = ["name", "title", "slug", "role", "type", "pageType"];
const MAX_STRING_LENGTH = 120;
const MAX_IDS = 100;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const toId = (value: unknown) =>
  typeof value === "string" || typeof value === "number"
    ? String(value).slice(0, MAX_STRING_LENGTH)
    : null;

export const getEntityId = (
  input: unknown,
  output?: unknown,
): string | null => {
  const direct = toId(input);
  if (direct) return direct;
  if (isRecord(input)) {
    const id = toId(input.id) ?? toId(input.userId);
    if (id) return id;
  }
  if (isRecord(output) && toId(output.id)) return toId(output.id);
  return isRecord(input) ? toId(input.slug) : null;
};

export const getSummary = (input: unknown): AuditSummary | null => {
  if (!isRecord(input)) return null;

  const summary: AuditSummary = {};
  for (const key of SUMMARY_KEYS) {
    const value = input[key];
    if (typeof value === "string")
      summary[key] = value.slice(0, MAX_STRING_LENGTH);
  }
  if (typeof input.published === "boolean")
    summary.status = input.published ? "published" : "draft";
  if (Array.isArray(input.ids))
    summary.ids = input.ids
      .filter((id): id is number => typeof id === "number")
      .slice(0, MAX_IDS);
  if (Array.isArray(input.keys)) summary.count = input.keys.length;

  return Object.keys(summary).length ? summary : null;
};

export const toAuditEntry = (path: string, input: unknown, output: unknown) => {
  const action = path.replace(/^authorized\./, "");
  if (SKIPPED_ACTIONS.has(action)) return null;

  return {
    action,
    entityType: ENTITY_TYPE_OVERRIDES[action] ?? action.split(".")[0] ?? action,
    entityId: getEntityId(input, output),
    summary: getSummary(input),
  };
};
