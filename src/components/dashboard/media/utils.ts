import {
  getDashboardArticlePath,
  getDashboardMenuPath,
  getDashboardRecipePath,
  Path,
} from "@/config/paths";
import type { RouterOutputs } from "@/trpc/react";

export type MediaItem =
  RouterOutputs["authorized"]["media"]["getMedia"]["items"][number];

export type MediaUsage = MediaItem["usages"][number];

export const formatFileSize = (bytes: number) => {
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 1000 ** 2) return `${(bytes / 1000).toFixed(1)} KB`;

  return `${(bytes / 1000 ** 2).toFixed(2)} MB`;
};

export const formatUploadDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const getUsageHref = (usage: MediaUsage) => {
  switch (usage.type) {
    case "recipe":
      return getDashboardRecipePath(usage.id);
    case "article":
      return getDashboardArticlePath(usage.id);
    case "menu":
      return getDashboardMenuPath(usage.id);
    case "config":
      return usage.id === "header_navigation"
        ? Path.DASHBOARD_NAVIGATION
        : Path.DASHBOARD_HOME_SECTIONS;
    case "seo":
      return Path.DASHBOARD_SEO;
  }
};

/** Editors can't open the page this usage links to. */
export const isAdminOnlyUsage = (usage: MediaUsage) =>
  usage.type === "seo" || usage.id === "header_navigation";
