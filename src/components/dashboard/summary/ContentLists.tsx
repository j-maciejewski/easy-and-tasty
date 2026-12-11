import { ChartNoAxesColumn } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { formatDateTime, formatNumber } from "./utils";

type TopContentItem = {
  id: number;
  title: string;
  href: string;
  statsHref?: string;
  views: number;
};

type ActivityItem = {
  id: number;
  title: string;
  href: string;
  author: string;
  date: Date | string;
  text?: string;
};

export const TopContentList = ({
  title,
  description,
  items,
}: {
  title: string;
  description?: string;
  items: TopContentItem[];
}) => {
  const maxViews = Math.max(1, ...items.map((item) => item.views));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {items.length === 0 ? (
          <p className="text-muted-foreground">No views in the last 30 days</p>
        ) : (
          <ol className="space-y-3">
            {items.map((item, idx) => (
              <li key={item.id} className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-muted-foreground w-4 shrink-0 font-mono text-xs tabular-nums">
                    {idx + 1}
                  </span>
                  <Link
                    href={item.href}
                    className="min-w-0 flex-1 truncate underline-offset-4 hover:underline"
                  >
                    {item.title}
                  </Link>
                  <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
                    {formatNumber(item.views)}
                  </span>
                  {item.statsHref && (
                    <Link
                      href={item.statsHref}
                      aria-label={`Stats for ${item.title}`}
                      className="text-muted-foreground hover:text-foreground shrink-0 self-center"
                    >
                      <ChartNoAxesColumn className="size-3.5" />
                    </Link>
                  )}
                </div>
                <div className="bg-muted ml-6 h-1 overflow-hidden rounded-full">
                  <div
                    className="bg-chart-bar h-full rounded-full"
                    style={{ width: `${(item.views / maxViews) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
};

export const ActivityList = ({
  title,
  description,
  emptyText,
  items,
}: {
  title: string;
  description?: string;
  emptyText: string;
  items: ActivityItem[];
}) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
    <CardContent className="space-y-3 text-sm">
      {items.length === 0 ? (
        <p className="text-muted-foreground">{emptyText}</p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="space-y-1 border-b pb-3 last:border-0 last:pb-0"
          >
            <Link
              href={item.href}
              className="block truncate font-medium underline-offset-4 hover:underline"
            >
              {item.title}
            </Link>
            {item.text && (
              <p className="text-muted-foreground line-clamp-2 break-words">
                {item.text}
              </p>
            )}
            <p className="text-muted-foreground flex gap-2 text-xs">
              <span className="min-w-0 truncate">{item.author}</span>
              <span aria-hidden>·</span>
              <span className="shrink-0 font-mono tabular-nums">
                {formatDateTime(item.date)}
              </span>
            </p>
          </div>
        ))
      )}
    </CardContent>
  </Card>
);
