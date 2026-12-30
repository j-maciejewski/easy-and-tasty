/** Lowercase without accents ("Żurek" is "zurek"), the same length so indexes still match */
export const foldText = (text: string) =>
  text
    .replace(/[\u00c0-\u024f\u1e00-\u1eff]/g, (c) => c.normalize("NFD")[0]!)
    .toLowerCase()
    .replaceAll("ł", "l");

export function searchItems<T>(
  items: T[],
  keys: (keyof T)[],
  searchTerm: string,
): T[] {
  const term = foldText(searchTerm);

  return items.filter((item) =>
    keys.some((key) => {
      const value = item[key];
      return typeof value === "string" && foldText(value).includes(term);
    }),
  );
}
