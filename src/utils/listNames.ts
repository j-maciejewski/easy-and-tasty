const MAX_NAMES = 4;

const format = new Intl.ListFormat("en-GB");

/** "nuts, fish and milk"; a long list ends in "and 3 more" */
export const listNames = (names: string[]) =>
  format.format(
    names.length > MAX_NAMES
      ? [
          ...names.slice(0, MAX_NAMES - 1),
          `${names.length - MAX_NAMES + 1} more`,
        ]
      : names,
  );
