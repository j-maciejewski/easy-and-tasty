"use client";

import { useRef, useSyncExternalStore, ViewTransition } from "react";

// The same item can be rendered more than once on a page, and duplicate
// view-transition names cancel the whole transition. Only the card that was
// clicked gets a name, so its image morphs into the destination hero.
//
// Cards mark their root with `data-shared-image-scope`; one delegated listener
// records clicked scopes so cards don't each need a client boundary.
const SCOPE_SELECTOR = "[data-shared-image-scope]";

let activeScopes = new Set<Element>();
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
  if (!scope || !event.target.closest("a") || activeScopes.has(scope)) return;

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
    <div ref={ref} className="contents">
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
