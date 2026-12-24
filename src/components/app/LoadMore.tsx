import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui";

import { useLoadMore } from "./useLoadMore";

export const LoadMoreError = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <div className="mt-8 flex flex-col items-center gap-3 text-sm">
    <p className="text-destructive">{message}</p>
    <Button variant="outline" className="rounded-xl" onClick={onRetry}>
      Try again
    </Button>
  </div>
);

interface LoadMoreProps {
  query: {
    hasNextPage: boolean;
    isPlaceholderData: boolean;
    isFetchingNextPage: boolean;
    isFetchNextPageError: boolean;
    fetchNextPage: () => unknown;
  };
  errorMessage: string;
}

/** The end of an infinite list: fetches the next page when scrolled near */
export const LoadMore = ({
  query: {
    hasNextPage,
    isPlaceholderData,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  },
  errorMessage,
}: LoadMoreProps) => {
  const ref = useLoadMore(
    fetchNextPage,
    // After a failed page the button retries, rather than the observer refiring
    // straight away. A placeholder's cursor belongs to the previous list.
    hasNextPage &&
      !isFetchingNextPage &&
      !isFetchNextPageError &&
      !isPlaceholderData,
  );

  return (
    <>
      <div ref={ref} />
      {isFetchingNextPage ? (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      ) : (
        isFetchNextPageError && (
          <LoadMoreError
            message={errorMessage}
            onRetry={() => fetchNextPage()}
          />
        )
      )}
    </>
  );
};
