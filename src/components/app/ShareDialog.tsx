"use client";

import { Share2 } from "lucide-react";
import dynamic from "next/dynamic";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { useTrackEvent } from "@/hooks";

import { LoadFailed } from "./LoadFailed";
import type { ShareChannel } from "./ShareDialogContent";
import { getShareUrl } from "./shareUrl";
import { useLazyDialog } from "./useLazyDialog";

// Fetched on intent and rendered on click, like cook mode
const loadContent = () => import("./ShareDialogContent");
const ShareDialogContent = dynamic(() =>
  loadContent().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);

interface ShareDialogProps {
  shareConfig: {
    path: string;
    text: string;
    type: "recipe" | "article";
    id: number;
  };
}

export const ShareDialog = ({ shareConfig }: ShareDialogProps) => {
  const { path, type, text, id } = shareConfig;
  const shareUrl = getShareUrl(path);
  const track = useTrackEvent();
  const trackShare = (channel: ShareChannel) =>
    track({ type: "share", entityType: type, entityId: id, channel });

  const { hasOpened, openDialog, triggerProps, dialogProps } =
    useLazyDialog(loadContent);

  // Prefer the platform share sheet (mostly mobile) and only fall back to the
  // dialog when it is unavailable or fails for a reason other than the user
  // dismissing it.
  const handleClick = async () => {
    const data: ShareData = { title: text, text, url: shareUrl };
    if (!navigator.share || (navigator.canShare && !navigator.canShare(data)))
      return openDialog();
    try {
      await navigator.share(data);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      openDialog();
    }
  };

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            {...triggerProps}
            variant="ghost"
            className="size-10"
            aria-label={`Share ${type}`}
            aria-expanded={dialogProps.open}
            onClick={handleClick}
          >
            <Share2 className="absolute size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Share {type}</TooltipContent>
      </Tooltip>
      {hasOpened && (
        <ShareDialogContent
          {...dialogProps}
          shareUrl={shareUrl}
          text={text}
          type={type}
          trackShare={trackShare}
        />
      )}
    </>
  );
};
