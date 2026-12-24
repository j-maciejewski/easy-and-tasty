import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { getBreadcrumbStructuredData } from "@/lib/structuredData";
import { cn } from "@/lib/utils";

import { JsonLd } from "./JsonLd";

interface BreadcrumbsProps {
  /** From the top level down to the current page */
  paths: Array<{ label: string; href: string }>;
  /** Page actions such as sharing. Passed in, so pages without them don't load their JS. */
  children?: ReactNode;
  /** Emit BreadcrumbList JSON-LD (disable on preview/draft pages) */
  structuredData?: boolean;
}

export const Breadcrumbs = ({
  paths,
  children,
  structuredData = true,
}: BreadcrumbsProps) => (
  <div className="mb-6 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 print:hidden">
    <nav aria-label="Breadcrumb" className="max-w-full min-w-0">
      <ol className="text-muted-foreground flex items-center gap-1 text-sm">
        <li className="shrink-0">
          <Link href="/" className="hover:text-foreground whitespace-nowrap">
            Home
          </Link>
        </li>
        {paths.map(({ label, href }, index) => {
          const isCurrent = index === paths.length - 1;

          return (
            <li
              key={href}
              className={cn(
                "flex items-center gap-1",
                isCurrent ? "min-w-0" : "shrink-0",
              )}
            >
              <ChevronRight className="size-3.5 shrink-0" aria-hidden />
              {isCurrent ? (
                <span className="text-foreground truncate" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="hover:text-foreground whitespace-nowrap"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    {children && (
      <div className="-ml-3 flex shrink-0 items-center gap-0.5 sm:-mr-3 sm:ml-0">
        {children}
      </div>
    )}
    {structuredData && (
      <JsonLd
        data={getBreadcrumbStructuredData([
          { label: "Home", href: "/" },
          ...paths,
        ])}
      />
    )}
  </div>
);
