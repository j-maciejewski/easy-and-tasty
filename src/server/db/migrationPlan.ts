export type LocalMigration = {
  tag: string;
  hash: string;
  folderMillis: number;
};
export type AppliedMigration = { hash: string; created_at: string | number };

// drizzle's migrator only compares against the newest applied row, so a missing
// row below it is skipped silently and an empty table replays every migration.
// Both mean the table no longer matches production's schema: refuse instead.
export const planMigrations = <T extends LocalMigration>(
  local: T[],
  applied: AppliedMigration[],
): T[] => {
  if (applied.length === 0) {
    throw new Error(
      "drizzle.__drizzle_migrations is empty, so every migration would run again. Baseline it first (docs/ci-and-deploys.md).",
    );
  }
  const byMillis = new Map(applied.map((m) => [Number(m.created_at), m.hash]));
  const last = Math.max(...byMillis.keys());
  const problems: string[] = [];
  const pending: T[] = [];
  for (const m of local) {
    const hash = byMillis.get(m.folderMillis);
    if (hash === undefined) {
      if (m.folderMillis <= last)
        problems.push(
          `${m.tag} is not recorded but older than the last applied migration`,
        );
      else pending.push(m);
    } else if (hash !== m.hash) {
      problems.push(`${m.tag} was edited after it was applied`);
    }
  }
  if (problems.length > 0) {
    throw new Error(
      `drizzle.__drizzle_migrations does not match drizzle/ (see docs/ci-and-deploys.md):\n- ${problems.join("\n- ")}`,
    );
  }
  return pending;
};
