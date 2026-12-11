"use client";

import type { ImageProps } from "next/image";
import { useRef, useState, useSyncExternalStore, ViewTransition } from "react";

import { cn } from "@/lib/utils";

import { RetryImage } from "./RetryImage";

// The same item can be rendered more than once on a page, and duplicate
// view-transition names cancel the whole transition. Only the card that was
// clicked gets a name, so its image morphs into the destination hero.
//
// Cards mark their root with `data-shared-image-scope`; one delegated listener
// records clicked scopes so cards don't each need a client boundary.
const SCOPE_SELECTOR = "[data-shared-image-scope]";

let activeScopes = new Set<Element>();
let placeholder: { name: string; src: string } | null = null;
const listeners = new Set<() => void>();

const handleClick = (event: MouseEvent) => {
  const isPlainClick =
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey;
  if (!isPlainClick || !(event.target instanceof Element)) return;

  const scope = event.target.closest(SCOPE_SELECTOR);
  if (!scope || !event.target.closest("a")) return;

  const shared = scope.querySelector<HTMLElement>("[data-shared-name]");
  const image = shared?.querySelector("img");
  placeholder =
    shared?.dataset.sharedName && image?.complete && image.naturalWidth > 0
      ? { name: shared.dataset.sharedName, src: image.currentSrc }
      : null;

  if (activeScopes.has(scope)) return;
  activeScopes = new Set(
    [...activeScopes].filter((element) => element.isConnected),
  ).add(scope);
  for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
  // Capture phase, so the name is committed before the link starts navigating
  if (listeners.size === 0)
    document.addEventListener("click", handleClick, true);
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0)
      document.removeEventListener("click", handleClick, true);
  };
};

const isInActiveScope = (element: Element | null) => {
  const scope = element?.closest(SCOPE_SELECTOR);
  return scope ? activeScopes.has(scope) : false;
};

export const SharedImage = ({
  name,
  children,
}: React.PropsWithChildren<{ name: string }>) => {
  const ref = useRef<HTMLDivElement>(null);
  const active = useSyncExternalStore(
    subscribe,
    () => isInActiveScope(ref.current),
    () => false,
  );

  return (
    <div ref={ref} data-shared-name={name} className="contents">
      <ViewTransition
        name={active ? name : undefined}
        share="morph"
        default="none"
      >
        {children}
      </ViewTransition>
    </div>
  );
};

const getPlaceholderSrc = (name: string) =>
  placeholder?.name === name ? placeholder.src : undefined;

// The hero requests a larger image variant than the card did, so it is
// usually not cached yet and the morph would land on an empty box. Show the
// card's already-loaded image underneath until the hero's own image arrives.
export const SharedHeroImage = ({
  name,
  containerClassName,
  className,
  onLoad,
  ...props
}: ImageProps & { name: string; containerClassName?: string }) => {
  const placeholderSrc = useSyncExternalStore(
    subscribe,
    () => getPlaceholderSrc(name),
    () => undefined,
  );
  const [loaded, setLoaded] = useState(false);

  return (
    <ViewTransition name={name} share="morph" default="none">
      <div className={cn("relative", containerClassName)}>
        {placeholderSrc && !loaded && (
          // biome-ignore lint/performance/noImgElement: must reuse the card's exact cached URL
          <img
            src={placeholderSrc}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <RetryImage
          {...props}
          className={cn("relative", className)}
          onLoad={(event) => {
            setLoaded(true);
            onLoad?.(event);
          }}
        />
      </div>
    </ViewTransition>
  );
};
