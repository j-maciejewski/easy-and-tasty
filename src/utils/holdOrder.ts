/**
 * Refetched items in the order already on screen, so that a changed rank never
 * moves one. New items go in at the position the server gave them.
 */
export const holdOrder = <T extends { id: number }>(
  shown: T[] | undefined,
  fresh: T[],
) => {
  if (!shown) return fresh;
  const freshById = new Map(fresh.map((item) => [item.id, item]));
  const shownIds = new Set(shown.map(({ id }) => id));
  const items = shown.flatMap(({ id }) => freshById.get(id) ?? []);
  fresh.forEach((item, index) => {
    if (!shownIds.has(item.id)) items.splice(index, 0, item);
  });
  return items;
};
