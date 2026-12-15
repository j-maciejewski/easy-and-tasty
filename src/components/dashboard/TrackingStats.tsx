"use client";

import { Suspense } from "react";

import { InsightsSection } from "@/components/dashboard/summary";
import { Skeleton } from "@/components/ui";

import { ContentTabs } from "./ContentTabs";

export const TrackingStats = () => (
  <Suspense fallback={<Skeleton className="h-10 w-48 rounded-lg" />}>
    <ContentTabs
      recipes={<InsightsSection entityType="recipe" />}
      articles={<InsightsSection entityType="article" />}
    />
  </Suspense>
);
