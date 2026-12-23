"use client";

import { Check, Copy } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";

import { Facebook, Twitter } from "@/components/icons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
} from "@/components/ui";

export type ShareChannel = "copy_link" | "facebook" | "twitter";

interface ShareDialogContentProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shareUrl: string;
  text: string;
  type: "recipe" | "article";
  trackShare: (channel: ShareChannel) => void;
  returnFocusRef: RefObject<HTMLElement | null>;
}

export default function ShareDialogContent({
  open,
  onOpenChange,
  shareUrl,
  text,
  type,
  trackShare,
  returnFocusRef,
}: ShareDialogContentProps) {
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex flex-col sm:max-w-md"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocusRef.current?.focus();
        }}
      >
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
}
