import clsx from "clsx";
import Link from "next/link";

import { getImageTransitionName } from "@/lib/utils";

import { RetryImage } from "./RetryImage";
import { SectionHeading } from "./SectionHeading";
import { SharedImage } from "./SharedImage";

/** Roughly the first row on desktop, where the images are the LCP candidates */
const PRIORITY_CARDS = 3;

interface Article {
  id: number;
  slug: string;
  title: string;
  image: string | null;
  createdAt: Date;
}

const PublishedDate = ({
  date,
  className,
}: {
  date: Date;
  className: string;
}) => (
  <time dateTime={new Date(date).toISOString()} className={className}>
    {new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(date))}
  </time>
);

const ArticleCard = ({
  article,
  priority,
}: {
  article: Article;
  /** Load the image eagerly at high priority, for cards likely above the fold */
  priority: boolean;
}) => (
  <Link
    data-shared-image-scope
    href={`/${article.slug}`}
    className="group block rounded-2xl outline-offset-4"
  >
    <SharedImage name={getImageTransitionName(article.slug)}>
      <div className="bg-muted aspect-video overflow-hidden rounded-2xl">
        {article.image && (
          <RetryImage
            src={article.image}
            width={640}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 2rem)"
            height={360}
            alt={article.title}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="size-full object-cover"
          />
        )}
      </div>
    </SharedImage>
    <h3 className="font-display decoration-primary mt-3 line-clamp-2 text-xl leading-snug font-medium decoration-2 underline-offset-4 group-hover:underline">
      {article.title}
    </h3>
    <PublishedDate
      date={article.createdAt}
      className="text-muted-foreground mt-1 block text-sm"
    />
  </Link>
);

const ArticleListItem = ({ article }: { article: Article }) => (
  <Link
    data-shared-image-scope
    href={`/${article.slug}`}
    className="group hover:bg-muted flex items-center gap-3 rounded-2xl p-2 transition-colors"
  >
    <SharedImage name={getImageTransitionName(article.slug)}>
      <div className="bg-muted size-20 shrink-0 overflow-hidden rounded-xl">
        {article.image && (
          <RetryImage
            src={article.image}
            width={96}
            height={96}
            alt={article.title}
            loading="lazy"
            className="size-full object-cover"
          />
        )}
      </div>
    </SharedImage>
    <div className="min-w-0">
      <h3 className="font-display group-hover:text-primary line-clamp-2 text-base leading-snug font-medium">
        {article.title}
      </h3>
      <PublishedDate
        date={article.createdAt}
        className="text-muted-foreground mt-1 block text-xs"
      />
    </div>
  </Link>
);

interface ArticlesListProps {
  articles: Article[];
  heading?: string;
  subheading?: string;
  className?: string;
  variant?: "list" | "cards";
}

export const ArticlesList = ({
  articles,
  className,
  heading,
  subheading,
  variant = "list",
}: ArticlesListProps) => {
  return (
    <div className={clsx("@container", className)}>
      {articles.length > 0 && (
        <>
          <SectionHeading heading={heading} subheading={subheading} />
          {variant === "cards" ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  priority={index < PRIORITY_CARDS}
                />
              ))}
            </div>
          ) : (
            <div className="-mx-2 gap-1 @max-lg:flex @max-lg:flex-col @lg:grid @lg:grid-cols-2">
              {articles.map((article) => (
                <ArticleListItem key={article.id} article={article} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
