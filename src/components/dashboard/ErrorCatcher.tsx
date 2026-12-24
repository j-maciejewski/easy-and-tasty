export const ErrorCatcher = ({
  error,
  children,
}: React.PropsWithChildren<{ error: unknown }>) =>
  error ? (
    <div>{(error as Error).message ?? JSON.stringify(error)}</div>
  ) : (
    children
  );
