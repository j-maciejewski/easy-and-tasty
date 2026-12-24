export const toTaxonomyOptions = (
  items: Map<number, { id: number; name: string }>,
) => [...items.values()].map(({ id, name }) => ({ value: id, label: name }));
