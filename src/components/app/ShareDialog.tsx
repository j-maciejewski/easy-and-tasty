"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";

import { Facebook } from "@/components/icons/Facebook";
import { Twitter } from "@/components/icons/Twitter";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { env } from "@/env";
import { useTrackEvent } from "@/hooks/useTrackEvent";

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
  const shareUrl = `${env.NEXT_PUBLIC_APP_URL}${path}`;
  const track = useTrackEvent();
  const trackShare = (channel: "copy_link" | "facebook" | "twitter") =>
    track({ type: "share", entityType: type, entityId: id, channel });

  const label = type === "recipe" ? "recipe" : "article";

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copyToClipboard = async () => {
    clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(shareUrl);
      trackShare("copy_link");
      setCopied(true);
      setCopyStatus("Link copied to clipboard");
    } catch (err) {
      console.error("Failed to copy text: ", err);
      setCopied(false);
      setCopyStatus("Could not copy the link");
    }
    resetTimer.current = setTimeout(() => {
      setCopied(false);
      setCopyStatus("");
    }, 2000);
  };

  // Prefer the platform share sheet (mostly mobile) and only fall back to the
  // dialog when it is unavailable or fails for a reason other than the user
  // dismissing it.
  const handleTriggerClick = async (event: MouseEvent<HTMLButtonElement>) => {
    if (typeof navigator === "undefined" || !navigator.share) return;
    const data: ShareData = { title: text, text, url: shareUrl };
    if (navigator.canShare && !navigator.canShare(data)) return;

    event.preventDefault();
    try {
      await navigator.share(data);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setOpen(true);
    }
  };

  const shareOnFacebook = () => {
    trackShare("facebook");
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl,
      )}&quote=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  const shareOnTwitter = () => {
    trackShare("twitter");
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        shareUrl,
      )}&text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              className="size-10"
              aria-label={`Share ${label}`}
              onClick={handleTriggerClick}
            >
              <Share2 className="absolute size-4" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Share {label}</TooltipContent>
      </Tooltip>
      <DialogContent className="flex flex-col sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share {label}</DialogTitle>
        </DialogHeader>
        <div className="flex items-center space-x-4">
          <Input value={shareUrl} readOnly aria-label="Link to share" />
          <Button
            type="button"
            size="sm"
            className="px-3"
            onClick={copyToClipboard}
          >
            <span className="sr-only">Copy link</span>
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {copyStatus}
        </p>
        <div className="flex flex-wrap space-x-4 sm:justify-between">
          <Button
            onClick={shareOnFacebook}
            className="flex items-center space-x-2"
          >
            <Facebook className="h-5 w-5" />
            <span className="max-sm:sr-only">Share on Facebook</span>
          </Button>
          <Button
            onClick={shareOnTwitter}
            className="flex items-center space-x-2"
          >
            <Twitter className="h-5 w-5" />
            <span className="max-sm:sr-only">Share on Twitter</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
