"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import { useSyncExternalStore } from "react";

type Sonner = typeof import("sonner").toast;

const Toaster = dynamic(
  () =>
    import("@/components/ui/sonner").then(
      (m) => m.Toaster,
      // It renders in the layout, where a failed load would replace the whole site
      () => () => null,
    ),
  { ssr: false },
);

let requested = false;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Sonner replays toasts created before the Toaster subscribes, so the toast
// can be queued while the Toaster chunk is still loading.
const load = () => {
  if (!requested) {
    requested = true;
    for (const listener of listeners) listener();
  }
  return import("sonner").then((m) => m.toast);
};

export const toast = (...args: Parameters<Sonner>) => {
  void load().then(
    (t) => t(...args),
    () => {},
  );
};
toast.success = (...args: Parameters<Sonner["success"]>) => {
  void load().then(
    (t) => t.success(...args),
    () => {},
  );
};
toast.error = (...args: Parameters<Sonner["error"]>) => {
  void load().then(
    (t) => t.error(...args),
    () => {},
  );
};

export const LazyToaster = (props: ComponentProps<typeof Toaster>) => {
  const show = useSyncExternalStore(
    subscribe,
    () => requested,
    () => false,
  );
  return show ? <Toaster {...props} /> : null;
};
