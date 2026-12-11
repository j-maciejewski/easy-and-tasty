import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface TaxonomyGridProps {
  items: { name: string; slug: string; description: string }[];
  basePath: "/categories" | "/cuisines";
}

export const TaxonomyGrid = ({ items, basePath }: TaxonomyGridProps) => {
  return (
    <ul className="grid border-t sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
      {items.map(({ name, slug, description }) => (
        <li key={slug} className="border-b">
          <Link
            href={`${basePath}/${slug}`}
            className="group flex h-full items-start justify-between gap-4 py-5 outline-offset-2"
          >
            <span className="min-w-0">
              <span className="font-display group-hover:text-primary block text-xl font-medium tracking-tight transition-colors">
                {name}
              </span>
              {description && (
                <span className="text-muted-foreground mt-1 line-clamp-2 block text-sm">
                  {description}
                </span>
              )}
            </span>
            <ArrowUpRight
              className="text-muted-foreground group-hover:text-primary mt-1 size-4 shrink-0 transition-colors"
              strokeWidth={1.75}
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
};
