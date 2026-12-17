export function searchItems<T>(
  items: T[],
  keys: (keyof T)[],
  searchTerm: string,
): T[] {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return items.filter((item) =>
    keys.some((key) => {
      const value = item[key];
      return (
        typeof value === "string" &&
        value.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }),
  );
}
