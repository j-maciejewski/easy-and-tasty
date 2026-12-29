/** "1 recipe", "3 recipes"; pass `plural` when it isn't just an added "s" */
export const countNoun = (
  count: number,
  singular: string,
  plural = `${singular}s`,
) => `${count} ${count === 1 ? singular : plural}`;
