// Long enough to last a cooking session, short enough that cooking the recipe
// again another day starts with a blank list
export const SAVED_CHECKS_TTL_MS = 12 * 60 * 60 * 1000;

type SavedChecks = { version: string; at: number; checked: number[] };

export const serializeChecks = (
  version: string,
  checked: number[],
  now = Date.now(),
) => JSON.stringify({ version, at: now, checked } satisfies SavedChecks);

/**
 * Indices of the ticked ingredients, or null when nothing usable is saved:
 * missing, unreadable, expired, or saved for a different ingredient list
 * (the indices would point at the wrong lines).
 */
export function parseChecks(
  raw: string | null,
  version: string,
  now = Date.now(),
): number[] | null {
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw) as Partial<SavedChecks>;
    if (
      saved.version !== version ||
      typeof saved.at !== "number" ||
      now - saved.at > SAVED_CHECKS_TTL_MS ||
      !Array.isArray(saved.checked)
    ) {
      return null;
    }
    return saved.checked.filter((index) => Number.isInteger(index));
  } catch {
    return null;
  }
}
