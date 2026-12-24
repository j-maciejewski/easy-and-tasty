"use client";

import { Copy, ExternalLink, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { isAdmin } from "@/lib/roles";
import { cn } from "@/lib/utils";

import { UsageBadge } from "./MediaGrid";
import {
  formatFileSize,
  formatUploadDate,
  getUsageHref,
  isAdminOnlyUsage,
  type MediaItem,
  type MediaUsage,
} from "./utils";

const usageTypeLabels = {
  recipe: "Recipe",
  article: "Article",
  menu: "Menu",
  seo: "SEO",
  config: "Config",
} as const;

interface MediaDetailsSheetProps {
  item: MediaItem | null;
  onClose: () => void;
  onDelete: (item: MediaItem) => void;
}

const usageRowClassName =
  "flex items-center justify-between gap-3 px-3 py-2 text-sm";

const UsageRow = ({ usage }: { usage: MediaUsage }) => (
  <>
    <span className="truncate">{usage.title}</span>
    <span className="text-muted-foreground shrink-0 text-xs">
      {usageTypeLabels[usage.type]}
    </span>
  </>
);

export const MediaDetailsSheet = ({
  item,
  onClose,
  onDelete,
}: MediaDetailsSheetProps) => {
  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("URL copied to clipboard.");
    } catch {
      toast.error("Could not copy the URL.");
    }
  };

  const hasAdminAccess = isAdmin(useSession().data?.user.role);
  const isUsed = !!item?.usages.length;

  return (
    <Sheet open={!!item} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-md">
        {item && (
          <>
            <SheetHeader className="pr-10">
              <SheetTitle className="break-all">{item.name}</SheetTitle>
              <SheetDescription>
                Uploaded {formatUploadDate(item.uploadedAt)}
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-4">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="bg-muted block overflow-hidden rounded-lg border"
              >
                <Image
                  src={item.url}
                  alt={item.name}
                  width={448}
                  height={384}
                  className="mx-auto h-auto max-h-96 w-auto object-contain"
                />
              </a>

              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-muted-foreground">Size</dt>
                <dd>{formatFileSize(item.size)}</dd>
                <dt className="text-muted-foreground">Uploaded</dt>
                <dd>
                  {item.uploadedAt.toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </dd>
                <dt className="text-muted-foreground">Key</dt>
                <dd className="font-mono text-xs break-all">{item.key}</dd>
                <dt className="text-muted-foreground">Status</dt>
                <dd>
                  <UsageBadge count={item.usages.length} />
                </dd>
              </dl>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleCopyUrl(item.url)}
                >
                  <Copy />
                  Copy URL
                </Button>
                <Button variant="outline" asChild>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <ExternalLink />
                    Open
                  </a>
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Used in</h3>
                {isUsed ? (
                  <ul className="divide-y rounded-lg border">
                    {item.usages.map((usage) => (
                      <li key={`${usage.type}-${usage.id}`}>
                        {hasAdminAccess || !isAdminOnlyUsage(usage) ? (
                          <Link
                            href={getUsageHref(usage)}
                            className={cn(
                              usageRowClassName,
                              "hover:bg-muted/50 transition-colors",
                            )}
                          >
                            <UsageRow usage={usage} />
                          </Link>
                        ) : (
                          <div className={usageRowClassName}>
                            <UsageRow usage={usage} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    This file isn't referenced anywhere.
                  </p>
                )}
              </div>
            </div>
            <SheetFooter>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span tabIndex={isUsed ? 0 : -1}>
                    <Button
                      variant="destructive"
                      className="w-full"
                      disabled={isUsed}
                      onClick={() => onDelete(item)}
                    >
                      <Trash2 />
                      Delete
                    </Button>
                  </span>
                </TooltipTrigger>
                {isUsed && (
                  <TooltipContent>
                    Remove this image from everything that uses it first.
                  </TooltipContent>
                )}
              </Tooltip>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
