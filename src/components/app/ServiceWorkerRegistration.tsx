"use client";

import { useEffect } from "react";

// Registers the service worker in production only. In development, removes any
// worker left over from a production build so it can't serve stale pages.
export const ServiceWorkerRegistration = () => {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) registration.unregister();
      });
      return;
    }

    // The per-build version changes the script URL, so each deploy installs a
    // new worker that precaches the current /offline page and its assets.
    const version = process.env.NEXT_PUBLIC_SW_VERSION ?? "";
    const register = () =>
      navigator.serviceWorker
        .register(`/sw.js?v=${encodeURIComponent(version)}`, {
          scope: "/",
          updateViaCache: "none",
        })
        .catch((error) =>
          console.error("Service worker registration failed", error),
        );

    // Installing precaches /offline and its assets, which would compete with the page's own images
    if (document.readyState === "complete") {
      void register();
      return;
    }
    window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
};
