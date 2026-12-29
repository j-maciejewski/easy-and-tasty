"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment } from "react";

import { Path } from "@/config/paths";
import { cn } from "@/lib/utils";
import { capitalize } from "@/utils";
import { getReturnTo } from "@/utils/dashboard";

const sectionLabels: Record<string, string> = {
  recipes: "Recipes",
  articles: "Articles",
  categories: "Categories",
  cuisines: "Cuisines",
  menus: "Menus",
  users: "Users",
  navigation: "Navigation",
  "home-sections": "Home sections",
  seo: "SEO",
  comments: "Comments",
  reports: "Reports",
  media: "Media",
  "broken-content": "Broken content",
  tracking: "Tracking",
  emails: "Emails",
  templates: "Templates",
  audit: "Audit log",
  newsletter: "Newsletter",
  new: "New",
  stats: "Stats",
};

const getSegmentLabel = (segment: string, index: number) => {
  if (sectionLabels[segment]) return sectionLabels[segment];
  if (index > 0) return "Edit";

  return capitalize(segment).replace(/-/g, " ");
};

const getCrumbs = (pathname: string, searchParams: URLSearchParams) => {
  const segments = pathname
    .replace(new RegExp(`^${Path.DASHBOARD}`), "")
    .split("/")
    .filter(Boolean);

  return [
    { label: "Dashboard", href: Path.DASHBOARD as string },
    ...segments.map((segment, index) => ({
      label: getSegmentLabel(segment, index),
      href: getReturnTo(
        searchParams,
        `${Path.DASHBOARD}/${segments.slice(0, index + 1).join("/")}`,
      ),
    })),
  ];
};

export const Breadcrumbs = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const crumbs = getCrumbs(pathname, searchParams);
  // On phones only the parent and current crumb fit without truncating every label.
  const isCollapsed = (index: number) => index < crumbs.length - 2;

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-1.5 text-sm">
        {crumbs.map(({ label, href }, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <Fragment key={href}>
              {index > 0 && (
                <li
                  role="presentation"
                  aria-hidden="true"
                  className={cn(isCollapsed(index - 1) && "hidden sm:block")}
                >
                  <ChevronRight className="text-muted-foreground size-4" />
                </li>
              )}
              <li
                className={cn(
                  "truncate",
                  isCollapsed(index) && "hidden sm:block",
                )}
              >
                {isLast ? (
                  <span
                    aria-current="page"
                    className="text-foreground font-medium"
                  >
                    {label}
                  </span>
                ) : (
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
