/**
 * Stands in for a lazily loaded part whose code couldn't be fetched (offline, or a deploy removed
 * it). Without a `.catch` on the import, the whole page turns into the error screen.
 */
export const LoadFailed = () => (
  <p role="alert" className="text-muted-foreground p-3 text-sm">
    This part couldn't load. Check your connection and reload the page.
  </p>
);
