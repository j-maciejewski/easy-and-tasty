import { Button } from "@/components/ui";

export const LoadMoreError = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <div className="mt-8 flex flex-col items-center gap-3 text-sm">
    <p className="text-destructive">{message}</p>
    <Button variant="outline" className="rounded-full" onClick={onRetry}>
      Try again
    </Button>
  </div>
);
