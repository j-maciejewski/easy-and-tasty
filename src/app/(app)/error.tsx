"use client";

import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { EmptyState } from "@/components/app/EmptyState";
import { Button } from "@/components/ui/button";
import { Path } from "@/config/paths";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="w-full">
      <EmptyState
        icon={TriangleAlert}
        title="Something went wrong"
        description="We couldn't load this page. It may be a temporary problem, so try again in a moment."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            size="lg"
            className="rounded-full px-6"
            onClick={() => reset()}
          >
            Try again
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-6"
          >
            <Link href={Path.HOME}>Back to home</Link>
          </Button>
        </div>
      </EmptyState>
    </div>
  );
}
