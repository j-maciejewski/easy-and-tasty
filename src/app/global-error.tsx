"use client";

import "@/styles/globals.css";
import { useEffect } from "react";

// Replaces the root layout when it throws, so it must render its own html/body
// and can't rely on the app's providers.
export default function GlobalError({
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
    <html lang="en">
      <body>
        {/* The theme's colors are only defined for pages with a view */}
        <div
          data-view="app"
          className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <h1 className="text-3xl font-semibold tracking-tight">
            Something went wrong
          </h1>
          <p className="text-muted-foreground max-w-md">
            The site hit an unexpected error. Try again, or come back in a few
            minutes.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="bg-primary text-primary-foreground rounded-full px-6 py-2 font-medium"
            >
              Try again
            </button>
            {/* Plain anchor: a full reload is the safest way out of a broken root */}
            <a href="/" className="rounded-full border px-6 py-2 font-medium">
              Back to home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
