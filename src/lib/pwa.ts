// Must match PAGES_CACHE in public/sw.js
export const OFFLINE_PAGES_CACHE = "pages-v1";

export const cachePagesForOffline = async (urls: string[]) => {
  if (!("serviceWorker" in navigator) || urls.length === 0) return;

  const registration = await navigator.serviceWorker.ready;
  registration.active?.postMessage({ type: "CACHE_PAGES", urls });
};

// Remove cached pages (e.g. saved recipes listed on /offline) so the next
// person on a shared device doesn't see them. Never throws, so it can't block
// sign-out. Matches by prefix so it survives cache version bumps in sw.js.
export const clearOfflinePages = async () => {
  try {
    if (!("caches" in window)) return;
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("pages-"))
        .map((key) => caches.delete(key)),
    );
  } catch {
    // Storage unavailable (private mode, blocked site data); nothing to clear.
  }
};
