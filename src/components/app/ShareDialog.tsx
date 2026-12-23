"use client";

import { Share2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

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

// Fetched on intent and rendered on click, like cook mode
const loadContent = () => import("./ShareDialogContent");
const ShareDialogContent = dynamic(() =>
  loadContent().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);

export interface ShareDialogProps {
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

  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const preload = () => void loadContent().catch(() => {});
  const openDialog = () => {
    setHasOpened(true);
    setOpen(true);
  };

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
            ref={buttonRef}
            variant="ghost"
            className="size-10"
            aria-label={`Share ${type}`}
            aria-haspopup="dialog"
            aria-expanded={open}
            onPointerEnter={preload}
            onFocus={preload}
            onTouchStart={preload}
            onClick={handleClick}
          >
            <Share2 className="absolute size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Share {type}</TooltipContent>
      </Tooltip>
      {hasOpened && (
        <ShareDialogContent
          open={open}
          onOpenChange={setOpen}
          shareUrl={shareUrl}
          text={text}
          type={type}
          trackShare={trackShare}
          returnFocusRef={buttonRef}
        />
      )}
    </>
  );
};
