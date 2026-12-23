const DAY_MS = 86_400_000;

// Seeded so every seed run, and the one-off production backfill, produce the same history
const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const dayKey = (date: Date) => date.toISOString().slice(0, 10);

/**
 * Publication times for `count` items between `from` and `to`, oldest first: one or two on a
 * publishing day, breaks of a few days in between, and nothing on `busyDays` (YYYY-MM-DD).
 */
export const spreadDates = (
  count: number,
  from: Date,
  to: Date,
  busyDays: Iterable<string> = [],
  seed = 1,
) => {
  const random = mulberry32(seed);
  const busy = new Set(busyDays);
  const freeDays: number[] = [];
  for (let t = Date.parse(dayKey(from)); t <= to.getTime(); t += DAY_MS)
    if (!busy.has(dayKey(new Date(t)))) freeDays.push(t);

  const perDay: number[] = [];
  for (let left = count; left > 0; left -= perDay.at(-1)!)
    perDay.push(Math.min(left, random() < 0.25 ? 2 : 1));
  if (perDay.length > freeDays.length)
    throw new Error(
      `${count} items don't fit between ${dayKey(from)} and ${dayKey(to)}`,
    );

  const gaps = perDay.map(() => 1 + random() * 4);
  const scale = (freeDays.length - 1) / gaps.reduce((sum, gap) => sum + gap, 0);
  const dates: Date[] = [];
  let index = -1;
  let elapsed = 0;
  perDay.forEach((items, i) => {
    elapsed += gaps[i]!;
    const latest = freeDays.length - (perDay.length - i);
    index = Math.min(Math.max(index + 1, Math.round(elapsed * scale)), latest);
    let minute = (7 + random() * 6) * 60;
    for (let item = 0; item < items; item++) {
      dates.push(new Date(freeDays[index]! + Math.round(minute) * 60_000));
      minute += 60 + random() * 300;
    }
  });
  return dates;
};
