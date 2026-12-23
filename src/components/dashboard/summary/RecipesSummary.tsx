"use client";

import { useQuery } from "@tanstack/react-query";

import { getDashboardRecipeStatsPath } from "@/config/paths";
import { useTRPC } from "@/trpc/react";

import { ActivityList, TopContentList } from "./ContentLists";
import { RatingsInsights } from "./RatingsInsights";
import { SummarySection } from "./SummarySection";
import { SummarySkeleton } from "./SummarySkeleton";

export const RecipesSummary = () => {
  const api = useTRPC();
  const { data, error } = useQuery(
    api.authorized.recipe.getSummaryStats.queryOptions(),
  );

  if (error) {
    return <p className="text-destructive text-sm">{error.message}</p>;
  }

  if (!data) return <SummarySkeleton columns={3} />;

  return (
    <div className="space-y-6">
      <SummarySection
        noun="recipes"
        content={data.content}
        totals={data.totals}
        trend={data.trend}
        engagementMetrics={["comments", "bookmarks"]}
      >
        <TopContentList
          title="Top recipes"
          description="By views, last 30 days"
          items={data.topViewed.map((recipe) => ({
            ...recipe,
            href: `/recipe/${recipe.slug}`,
            statsHref: getDashboardRecipeStatsPath(recipe.id),
          }))}
        />
        <ActivityList
          title="Latest comments"
          description="Newest first"
          emptyText="No recent comments"
          items={data.recentComments.map((comment) => ({
            id: comment.id,
            title: comment.recipe.title,
            href: `/recipe/${comment.recipe.slug}`,
            author: comment.user?.name ?? "Anonymous",
            date: comment.createdAt,
            text: comment.text,
          }))}
        />
        <ActivityList
          title="Latest bookmarks"
          description="Newest first"
          emptyText="No recent bookmarks"
          items={data.recentBookmarks.map((bookmark) => ({
            id: bookmark.id,
            title: bookmark.recipe.title,
            href: `/recipe/${bookmark.recipe.slug}`,
            author: bookmark.user?.name ?? "Anonymous",
            date: bookmark.createdAt,
          }))}
        />
      </SummarySection>
      <RatingsInsights ratings={data.ratings} />
    </div>
  );
};
