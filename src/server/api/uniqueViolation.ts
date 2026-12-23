/**
 * The column a Postgres unique violation (23505) is about (the last one of a
 * composite key), or null for any other error. Drizzle wraps the postgres-js error in `cause`.
 */
export const uniqueViolationField = (error: unknown): string | null => {
  for (let current = error; current instanceof Object; ) {
    const { code, detail, cause } = current as {
      code?: unknown;
      detail?: unknown;
      cause?: unknown;
    };

    if (code === "23505") {
      return (
        (typeof detail === "string" &&
          /Key \((?:[^=]*[ (])?(\w+)(?:::\w+)?\)+=/.exec(detail)?.[1]) ||
        "value"
      );
    }

    current = cause;
  }

  return null;
};
