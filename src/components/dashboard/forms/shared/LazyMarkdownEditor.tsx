"use client";

import { type ComponentProps, lazy, Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";

import type { MarkdownEditor as MarkdownEditorImpl } from "./MarkdownEditor";

// CodeMirror is the heaviest part of the editor pages; split it out so the
// rest of the form renders and hydrates without waiting for it
const LazyEditor = lazy(() =>
  import("./MarkdownEditor").then((m) => ({ default: m.MarkdownEditor })),
);

export const MarkdownEditor = (
  props: ComponentProps<typeof MarkdownEditorImpl>,
) => (
  <Suspense
    fallback={
      <div className="space-y-2">
        <Skeleton className="h-9 w-72 rounded-lg" />
        <Skeleton
          className="rounded-lg"
          style={{ height: props.height ?? "480px" }}
        />
      </div>
    }
  >
    <LazyEditor {...props} />
  </Suspense>
);
