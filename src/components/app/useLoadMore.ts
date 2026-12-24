import { useEffect, useRef } from "react";

/** Calls `fetchNextPage` when the returned ref's element nears the viewport */
export const useLoadMore = (fetchNextPage: () => unknown, enabled: boolean) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMore = ref.current;
    if (!loadMore || !enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // A busy browser delivers several changes at once, the latest one last
        if (entries.at(-1)?.isIntersecting) fetchNextPage();
      },
      { rootMargin: "400px" },
    );
    observer.observe(loadMore);
    return () => observer.disconnect();
  }, [enabled, fetchNextPage]);

  return ref;
};
