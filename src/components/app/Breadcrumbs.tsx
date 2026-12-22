import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { getBreadcrumbStructuredData } from "@/lib/structuredData";
import { cn } from "@/lib/utils";

import { JsonLd } from "./JsonLd";

interface BreadcrumbsProps {
  paths: Array<{
    label: string;
    href?: string;
    active?: boolean;
  }>;
  /** Page actions such as sharing. Passed in, so pages without them don't load their JS. */
  children?: ReactNode;
  /** Emit BreadcrumbList JSON-LD (disable on preview/draft pages) */
  structuredData?: boolean;
}

export const Breadcrumbs = ({
  paths,
  children,
  structuredData = true,
}: BreadcrumbsProps) => {
  if (paths.length === 0) return null;

  const linkedPaths = paths.flatMap((path) =>
    path.href ? [{ label: path.label, href: path.href }] : [],
  );
  const showStructuredData =
    structuredData && linkedPaths.length === paths.length;

  return (
    <div className="mb-6 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 print:hidden">
      <nav aria-label="Breadcrumb" className="max-w-full min-w-0">
        <ol className="text-muted-foreground flex items-center gap-1 text-sm">
          <li className="shrink-0">
            <Link href="/" className="hover:text-foreground whitespace-nowrap">
              Home
            </Link>
          </li>
          {paths.map((path) => (
            <li
              key={path.label}
              className={cn(
                "flex items-center gap-1",
                path.href && !path.active ? "shrink-0" : "min-w-0",
              )}
            >
              <ChevronRight className="size-3.5 shrink-0" aria-hidden />
              {path.href && !path.active ? (
                <Link
                  href={path.href}
                  className="hover:text-foreground whitespace-nowrap"
                >
                  {path.label}
                </Link>
              ) : (
                <span
                  className="text-foreground truncate"
                  aria-current={path.active ? "page" : undefined}
                >
                  {path.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {children && (
        <div className="-ml-3 flex shrink-0 items-center gap-0.5 sm:-mr-3 sm:ml-0">
          {children}
        </div>
      )}
      {showStructuredData && (
        <JsonLd
          data={getBreadcrumbStructuredData([
            { label: "Home", href: "/" },
            ...linkedPaths,
          ])}
        />
      )}
    </div>
  );
};
