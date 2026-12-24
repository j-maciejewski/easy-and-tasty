// Service worker for Easy and Tasty.
// - Pages: cache first when available, refreshed in the background
//   (stale-while-revalidate), falling back to /offline on a cache miss.
// - Next.js build assets: cache first (their URLs are content hashed).
// - Optimized images: cache first, successful responses only.
// - Dashboard, auth, search and API requests are never cached.
// - /offline and the build assets it references are precached per deploy.
// Bump VERSION to drop every cache on the next activation.

const VERSION = "v1";
// Set per build by ServiceWorkerRegistration (/sw.js?v=<build>). A new value
// changes the script URL, so the worker reinstalls on every deploy and
// precaches the current /offline page with chunks that still exist.
const BUILD = new URL(self.location.href).searchParams.get("v") || "dev";
// Pages are tied to the build so a deploy drops cached HTML that could point
// at chunks the new build no longer has.
const PAGES_CACHE = `pages-${BUILD}`;
const STATIC_CACHE = `static-${VERSION}`;
const IMAGES_CACHE = `images-${VERSION}`;
// Never trimmed, so the offline page and its assets can't be evicted.
const OFFLINE_CACHE = `offline-${BUILD}`;
const CACHES = [PAGES_CACHE, STATIC_CACHE, IMAGES_CACHE, OFFLINE_CACHE];

const OFFLINE_URL = "/offline";
const MAX_PAGES = 80;
const MAX_IMAGES = 250;
const MAX_STATIC = 400;

const UNCACHED_PREFIXES = [
  "/api",
  "/dashboard",
  "/login",
  "/sign-up",
  "/reset-password",
  "/verify-email",
  "/post-login",
  "/preview",
  // Every query is a new URL; caching them would evict saved recipe pages.
  "/search",
];

const isCacheablePage = (url) =>
  url.origin === self.location.origin &&
  !UNCACHED_PREFIXES.some(
    (prefix) =>
      url.pathname === prefix || url.pathname.startsWith(`${prefix}/`),
  );

// These pages read their query in the browser, so every variant (?utm_source=…,
// ?diet=…) is the same HTML and /offline can link to the plain path.
const pageKey = (url) => url.origin + url.pathname;

const isCacheableResponse = (response) =>
  response?.ok && response.type === "basic" && !response.redirected;

// Deletes the oldest entries. cache.put moves an updated entry to the end,
// so this evicts the least recently refreshed ones.
const trimCache = async (cacheName, maxEntries) => {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  await Promise.all(
    keys
      .slice(0, Math.max(0, keys.length - maxEntries))
      .map((key) => cache.delete(key)),
  );
};

// Runs in the background: waiting for it would hold back the response until all
// of it has downloaded, and a full disk would look like being offline.
const putInCache = (event, cacheName, key, response, maxEntries) => {
  const copy = response.clone();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.put(key, copy);
      await trimCache(cacheName, maxEntries);
    })().catch(() => undefined),
  );
};

// Build asset URLs referenced by a page, from script/link tags and from the
// RSC payload (client component chunks appear there as "static/chunks/...").
const ASSET_PATTERN =
  /(?:\/_next\/)?static\/(?:chunks|css|media)\/[^"'\\\s)]+/g;

const findAssetUrls = (html) => [
  ...new Set(
    (html.match(ASSET_PATTERN) ?? []).map((match) =>
      match.startsWith("/_next/") ? match : `/_next/${match}`,
    ),
  ),
];

// Caches /offline together with the JS and CSS it needs, so its saved-recipe
// list renders offline even if /offline was never opened online.
const precacheOfflinePage = async () => {
  const cache = await caches.open(OFFLINE_CACHE);
  const response = await fetch(new Request(OFFLINE_URL, { cache: "reload" }));
  if (!isCacheableResponse(response)) {
    throw new Error(`Failed to fetch ${OFFLINE_URL}: ${response.status}`);
  }
  const html = await response.clone().text();
  await cache.put(OFFLINE_URL, response);
  await Promise.all(
    findAssetUrls(html).map((url) =>
      // Best effort: a stray match must not block the install.
      cache.add(url).catch(() => undefined),
    ),
  );
};

self.addEventListener("install", (event) => {
  event.waitUntil(precacheOfflinePage().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => !CACHES.includes(name))
          .map((name) => caches.delete(name)),
      );
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }
      await self.clients.claim();
    })(),
  );
});

const fetchPage = async (event, key) => {
  const response =
    (await event.preloadResponse) || (await fetch(event.request));
  if (key && isCacheableResponse(response)) {
    putInCache(event, PAGES_CACHE, key, response, MAX_PAGES);
  } else if (key && (response.status === 404 || response.status === 410)) {
    await (await caches.open(PAGES_CACHE)).delete(key);
  }
  return response;
};

const offlinePage = async () => {
  const offline = await caches.open(OFFLINE_CACHE);
  return (await offline.match(OFFLINE_URL)) || Response.error();
};

// Returning visitors get the cached page immediately instead of waiting for
// the network; the fresh response replaces it in the background (and on the
// next visit). A page that isn't cached yet still waits for the network, then
// falls back to /offline when that fails.
const handleNavigation = (event) => {
  const url = new URL(event.request.url);
  const key = isCacheablePage(url) ? pageKey(url) : null;
  const network = fetchPage(event, key);

  // Keep the worker alive for the background refresh even when a cached page
  // is returned straight away.
  event.waitUntil(
    network.then(
      () => undefined,
      () => undefined,
    ),
  );

  event.respondWith(
    (async () => {
      if (key) {
        const cache = await caches.open(PAGES_CACHE);
        const cached = await cache.match(key);
        if (cached) return cached;
      }

      try {
        return await network;
      } catch {
        return offlinePage();
      }
    })(),
  );
};

const cacheFirst = async (event, cacheName, maxEntries) => {
  // Searches every cache, so assets precached for /offline are found too.
  const cached = await caches.match(event.request);
  if (cached) return cached;

  const response = await fetch(event.request);
  if (isCacheableResponse(response)) {
    putInCache(event, cacheName, event.request, response, maxEntries);
  }
  return response;
};

const staleWhileRevalidate = async (event, cacheName, maxEntries) => {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(event.request);
  const network = fetch(event.request).then((response) => {
    if (isCacheableResponse(response)) {
      putInCache(event, cacheName, event.request, response, maxEntries);
    }
    return response;
  });

  if (cached) {
    event.waitUntil(network.catch(() => undefined));
    return cached;
  }
  return network;
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    handleNavigation(event);
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(event, STATIC_CACHE, MAX_STATIC));
    return;
  }

  if (url.pathname.startsWith("/_next/image")) {
    event.respondWith(cacheFirst(event, IMAGES_CACHE, MAX_IMAGES));
    return;
  }

  if (
    url.pathname.startsWith("/icons/") ||
    /^\/(favicon|logo|404-image)\.png$/.test(url.pathname)
  ) {
    event.respondWith(staleWhileRevalidate(event, STATIC_CACHE, MAX_STATIC));
  }
});

// The app sends { type: "CACHE_PAGES", urls } to keep pages (for example the
// user's saved recipes) available offline before they have been opened.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "CACHE_PAGES" || !Array.isArray(event.data.urls)) {
    return;
  }

  event.waitUntil(
    (async () => {
      const cache = await caches.open(PAGES_CACHE);
      for (const href of event.data.urls.slice(0, MAX_PAGES)) {
        const url = new URL(href, self.location.origin);
        if (!isCacheablePage(url)) continue;
        try {
          const response = await fetch(url.href, {
            credentials: "same-origin",
          });
          if (isCacheableResponse(response))
            await cache.put(pageKey(url), response);
          else if (response.status === 404 || response.status === 410)
            await cache.delete(pageKey(url));
        } catch {
          // Offline or failed; it will be cached when the page is next opened.
        }
      }
      await trimCache(PAGES_CACHE, MAX_PAGES);
    })(),
  );
});
