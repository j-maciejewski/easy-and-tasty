import { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: { label: string; href: string };
  children?: React.ReactNode;
}

export const EmptyState = ({
  title,
  description,
  icon: Icon,
  action,
  children,
}: EmptyStateProps) => (
  <div className="bg-muted flex flex-col items-start rounded-3xl p-8 md:p-12">
    {Icon && (
      <span className="bg-background text-leaf mb-5 flex size-12 items-center justify-center rounded-full">
        <Icon className="size-6" aria-hidden />
      </span>
    )}
    <p className="font-display text-2xl font-medium tracking-tight">{title}</p>
    {description && (
      <p className="text-muted-foreground mt-2 max-w-md">{description}</p>
    )}
    {action && (
      <Button asChild size="lg" className="mt-6 rounded-xl px-6">
        <Link href={action.href}>{action.label}</Link>
      </Button>
    )}
    {children}
  </div>
);
