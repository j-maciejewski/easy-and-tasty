/** Runs each job (given a row limit, returns the rows it changed) until it changes fewer, or time runs out. */
export const runInBatches = async <K extends string>(
  jobs: Record<K, (limit: number) => Promise<number>>,
  { size, hasTime }: { size: number; hasTime: () => boolean },
) => {
  const counts = {} as Record<K, number>;
  for (const [name, job] of Object.entries(jobs) as [K, (typeof jobs)[K]][]) {
    counts[name] = 0;
    for (;;) {
      if (!hasTime()) return { ...counts, complete: false };
      const changed = await job(size);
      counts[name] += changed;
      if (changed < size) break;
    }
  }
  return { ...counts, complete: true };
};
