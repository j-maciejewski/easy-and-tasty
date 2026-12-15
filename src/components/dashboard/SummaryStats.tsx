"use client";

import { Suspense } from "react";

import {
  ArticlesSummary,
  RecipesSummary,
  SummarySkeleton,
} from "@/components/dashboard/summary";
import { Skeleton } from "@/components/ui";

import { ContentTabs } from "./ContentTabs";

export const SummaryStats = () => (
  <Suspense
    fallback={
      <div className="space-y-4">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <SummarySkeleton />
      </div>
    }
  >
    <ContentTabs recipes={<RecipesSummary />} articles={<ArticlesSummary />} />
  </Suspense>
);
