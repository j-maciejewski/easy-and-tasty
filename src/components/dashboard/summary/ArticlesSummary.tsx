"use client";

import { useQuery } from "@tanstack/react-query";

import { getDashboardArticleStatsPath } from "@/config/paths";
import { useTRPC } from "@/trpc/react";

import { ActivityList, TopContentList } from "./ContentLists";
import { SummarySection } from "./SummarySection";
import { SummarySkeleton } from "./SummarySkeleton";

export const ArticlesSummary = () => {
  const api = useTRPC();
  const { data, error } = useQuery(
    api.authorized.article.getSummaryStats.queryOptions(),
  );

  if (error) {
    return <p className="text-destructive text-sm">{error.message}</p>;
  }

  if (!data) return <SummarySkeleton columns={2} />;

  return (
    <SummarySection
      noun="articles"
      content={data.content}
      totals={data.totals}
      trend={data.trend}
      engagementMetrics={["comments"]}
    >
      <TopContentList
        title="Top articles"
        description="By views, last 30 days"
        items={data.topViewed.map((article) => ({
          ...article,
          href: `/articles/${article.slug}`,
          statsHref: getDashboardArticleStatsPath(article.id),
        }))}
      />
      <ActivityList
        title="Latest comments"
        description="Newest first"
        emptyText="No recent comments"
        items={data.recentComments.map((comment) => ({
          id: comment.id,
          title: comment.article.title,
          href: `/articles/${comment.article.slug}`,
          author: comment.user?.name ?? "Anonymous",
          date: comment.createdAt,
          text: comment.text,
        }))}
      />
    </SummarySection>
  );
};
