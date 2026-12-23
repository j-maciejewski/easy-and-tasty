"use client";

import { useQuery } from "@tanstack/react-query";

import { Skeleton } from "@/components/ui";
import { useTRPC } from "@/trpc/react";

import { BarList } from "./BarList";
import { EngagementFunnel } from "./EngagementFunnel";
import { ExportCsvButton } from "./ExportCsvButton";
import { formatNumber } from "./utils";

const toBars = <T,>(
  items: T[],
  getLabel: (item: T) => string,
  getValue: (item: T) => number,
) =>
  items.map((item) => ({
    key: getLabel(item),
    label: getLabel(item),
    value: getValue(item),
  }));

export const InsightsSection = ({
  entityType,
}: {
  entityType: "recipe" | "article";
}) => {
  const api = useTRPC();
  const { data, error } = useQuery(
    api.authorized.analytics.getInsights.queryOptions({
      entityType,
    }),
  );

  if (error) {
    return <p className="text-destructive text-sm">{error.message}</p>;
  }

  const isRecipe = entityType === "recipe";

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-medium">Reader insights</h2>
        <ExportCsvButton entityType={entityType} />
      </div>

      {!data ? (
        <div className="grid gap-4 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, idx) => (
            <Skeleton key={idx} className="h-80 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <EngagementFunnel
            totals={data.funnel}
            conversions={[
              { label: "Comments", count: data.conversions.comments },
              ...(isRecipe
                ? [{ label: "Bookmarks", count: data.conversions.bookmarks }]
                : []),
            ]}
          />
          <BarList
            title="Traffic sources"
            description="Where views came from, last 30 days"
            emptyText="No views in the last 30 days"
            items={toBars(
              data.sources,
              (item) => item.source,
              (item) => item.views,
            )}
          />
          <BarList
            title="Trending"
            description="Biggest view growth, this week vs last"
            emptyText="Nothing is growing this week"
            items={data.trending.map((item) => ({
              key: item.id,
              label: item.title,
              href: item.href,
              value: item.views - item.previous,
              detail: `+${formatNumber(item.views - item.previous)} (${formatNumber(item.views)} this week)`,
            }))}
          />
          {isRecipe && (
            <>
              <BarList
                title="Views by category"
                description="Last 30 days"
                emptyText="No views in the last 30 days"
                items={toBars(
                  data.categoryViews,
                  (item) => item.name,
                  (item) => item.views,
                )}
              />
              <BarList
                title="Views by cuisine"
                description="Last 30 days"
                emptyText="No views in the last 30 days"
                items={toBars(
                  data.cuisineViews,
                  (item) => item.name,
                  (item) => item.views,
                )}
              />
              <div className="space-y-4">
                <BarList
                  title="Top searches"
                  description="Last 30 days"
                  emptyText="No searches in the last 30 days"
                  items={toBars(
                    data.topSearches,
                    (item) => item.term,
                    (item) => item.count,
                  )}
                />
                <BarList
                  title="Searches with no results"
                  description="Ideas for recipes to write next"
                  emptyText="Every search found something"
                  items={toBars(
                    data.zeroResultSearches,
                    (item) => item.term,
                    (item) => item.count,
                  )}
                />
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
};
