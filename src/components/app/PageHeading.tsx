import { ReactNode } from "react";

interface PageHeadingProps {
  title: string;
  description?: string | null;
  children?: ReactNode;
}

export const PageHeading = ({
  title,
  description,
  children,
}: PageHeadingProps) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-6">
    <div className="max-w-2xl">
      <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="text-muted-foreground mt-3 text-lg">{description}</p>
      )}
    </div>
    {children && <div className="flex items-center gap-3">{children}</div>}
  </div>
);
