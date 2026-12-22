"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";

import { Facebook, Twitter } from "@/components/icons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { useTrackEvent } from "@/hooks";

import { getShareUrl } from "./shareUrl";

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
  const trackShare = (channel: "copy_link" | "facebook" | "twitter") =>
    track({ type: "share", entityType: type, entityId: id, channel });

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

  const url = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(text);
  const socials = [
    {
      channel: "facebook",
      Icon: Facebook,
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodedText}`,
    },
    {
      channel: "twitter",
      Icon: Twitter,
      name: "Twitter",
      href: `https://twitter.com/intent/tweet?url=${url}&text=${encodedText}`,
    },
  ] as const;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              className="size-10"
              aria-label={`Share ${type}`}
              onClick={handleTriggerClick}
            >
              <Share2 className="absolute size-4" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Share {type}</TooltipContent>
      </Tooltip>
      <DialogContent className="flex flex-col sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share {type}</DialogTitle>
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
          {socials.map(({ channel, Icon, name, href }) => (
            <Button
              key={channel}
              onClick={() => {
                trackShare(channel);
                window.open(href, "_blank", "noopener");
              }}
              className="flex items-center space-x-2"
            >
              <Icon className="h-5 w-5" />
              <span className="max-sm:sr-only">Share on {name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
