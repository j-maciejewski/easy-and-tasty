"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const RETRY_DELAYS = [3000, 8000, 15000];

// The first request for an UploadThing file their CDN hasn't cached yet can
// exceed the image optimizer's 7s upstream timeout. By the time we retry, the
// CDN has usually cached it, so re-request instead of leaving a broken image.
export const RetryImage = ({ onLoad, className, ...props }: ImageProps) => {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [fade, setFade] = useState<"pending" | "run">();
  const eager =
    props.preload ||
    props.loading === "eager" ||
    props.fetchPriority === "high";

  // Not `onError`: next/image then re-requests every image on hydration, and the repaint
  // delays the LCP until the page's JS has run.
  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    let timeout: ReturnType<typeof setTimeout> | undefined;
    const retry = () => {
      const attempt = Number(image.dataset.retry ?? 0);
      if (attempt >= RETRY_DELAYS.length) return;

      image.dataset.retry = String(attempt + 1);
      timeout = setTimeout(() => {
        const srcset = image.getAttribute("srcset");
        if (srcset) image.setAttribute("srcset", srcset);
        image.setAttribute("src", image.getAttribute("src") ?? "");
      }, RETRY_DELAYS[attempt]);
    };

    const failedBeforeHydration = image.complete && !image.naturalWidth;
    if (failedBeforeHydration) retry();
    image.addEventListener("error", retry);

    return () => {
      clearTimeout(timeout);
      image.removeEventListener("error", retry);
    };
  }, []);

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
    />
  );
};
