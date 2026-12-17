import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export const StatsCard = ({
  title,
  description,
  emptyText,
  isEmpty = false,
  contentClassName,
  children,
}: {
  title: string;
  description?: string;
  emptyText?: string;
  isEmpty?: boolean;
  contentClassName?: string;
  children: ReactNode;
}) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
    <CardContent className={cn("text-sm", contentClassName)}>
      {isEmpty ? (
        <p className="text-muted-foreground">{emptyText}</p>
      ) : (
        children
      )}
    </CardContent>
  </Card>
);

export const Meter = ({
  share,
  className,
  barClassName = "bg-chart-bar",
}: {
  share: number;
  className?: string;
  barClassName?: string;
}) => (
  <div className={cn("bg-muted h-1 overflow-hidden rounded-full", className)}>
    <div
      className={cn("h-full rounded-full", barClassName)}
      style={{ width: `${share * 100}%` }}
    />
  </div>
);
