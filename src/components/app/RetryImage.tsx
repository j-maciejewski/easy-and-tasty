"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const RETRY_DELAYS = [3000, 8000, 15000];

// The first request for an UploadThing file their CDN hasn't cached yet can
// exceed the image optimizer's 7s upstream timeout. By the time we retry, the
// CDN has usually cached it, so re-request instead of leaving a broken image.
export const RetryImage = ({
  onError,
  onLoad,
  className,
  ...props
}: ImageProps) => {
  const retryTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [fade, setFade] = useState<"pending" | "run">();
  const eager =
    props.priority ||
    props.preload ||
    props.loading === "eager" ||
    props.fetchPriority === "high";

  useEffect(() => () => clearTimeout(retryTimeout.current), []);

  // Hiding only after hydration keeps no-JS and already-loaded images visible.
  useEffect(() => {
    if (!eager && imageRef.current && !imageRef.current.complete) {
      setFade("pending");
    }
  }, [eager]);

  return (
    <Image
      {...props}
      ref={imageRef}
      className={cn(
        className,
        fade === "pending" && "motion-safe:opacity-0",
        fade === "run" && "motion-safe:animate-image-fade",
      )}
      onLoad={(event) => {
        setFade((state) => (state === "pending" ? "run" : state));
        onLoad?.(event);
      }}
      onError={(event) => {
        const image = event.currentTarget;
        const attempt = Number(image.dataset.retry ?? 0);

        if (attempt < RETRY_DELAYS.length) {
          image.dataset.retry = String(attempt + 1);
          retryTimeout.current = setTimeout(() => {
            const srcset = image.getAttribute("srcset");
            if (srcset) image.setAttribute("srcset", srcset);
            image.setAttribute("src", image.getAttribute("src") ?? "");
          }, RETRY_DELAYS[attempt]);
        }

        onError?.(event);
      }}
    />
  );
};
