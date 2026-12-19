"use client";

import { useIsClient } from "@/hooks";

interface DateCellProps {
  date: string | Date | null | undefined;
  format?: (date: Date) => string;
}

const formatFull = (date: Date) =>
  date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Formats in the viewer's timezone after hydration; the server render (UTC) would not match it. */
export const DateCell = ({ date, format = formatFull }: DateCellProps) => {
  const isClient = useIsClient();
  return date ? (
    <span className="whitespace-nowrap">
      {isClient ? format(new Date(date)) : null}
    </span>
  ) : null;
};
