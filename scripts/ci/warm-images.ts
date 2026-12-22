// Requests every photo on the site in the sizes screens use, so that no visitor waits about
// 2 s while Vercel resizes it for the first time. Already resized photos are only read from the cache.
// Usage: bun scripts/ci/warm-images.ts <site URL> [max number of photos]
const [site, limit] = process.argv.slice(2);
if (!site) throw new Error("Pass the site URL");

// Smaller ones are thumbnails: quick to resize and rarely the main image.
const MIN_WIDTH = 384;
const PARALLEL = 6;

const inParallel = async <T>(items: T[], run: (item: T) => Promise<void>) => {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: PARALLEL }, async () => {
      for (let item = queue.shift(); item; item = queue.shift()) {
        await run(item);
      }
    }),
  );
};

const getText = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
};

const sitemap = await getText(`${site}/sitemap.xml`);
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, loc]) => new URL(new URL(loc!).pathname, site).href,
);

// Photo -> its resized variants, as listed in the pages' srcset
const photos = new Map<string, Set<string>>();
await inParallel(pages, async (page) => {
  const html = await getText(page);
  for (const [match] of html.matchAll(/\/_next\/image\?url=[^\s"\\]+/g)) {
    const variant = new URL(match.replaceAll("&amp;", "&"), site);
    if (Number(variant.searchParams.get("w")) < MIN_WIDTH) continue;
    const photo = variant.searchParams.get("url")!;
    photos.set(photo, (photos.get(photo) ?? new Set()).add(variant.href));
  }
});

const variants = [...photos.values()]
  .slice(0, limit ? Number(limit) : undefined)
  .flatMap((urls) => [...urls]);
const results: Record<string, number> = {};
await inParallel(variants, async (url) => {
  // The cache keeps one copy per format; every current browser asks for AVIF.
  const res = await fetch(url, {
    headers: { Accept: "image/avif,image/webp" },
  });
  await res.arrayBuffer();
  const result = res.ok
    ? (res.headers.get("x-vercel-cache") ?? "OK")
    : `error ${res.status}`;
  results[result] = (results[result] ?? 0) + 1;
});

console.log(
  `${pages.length} pages, ${photos.size} photos, ${variants.length} variants:`,
  results,
);
if (!variants.length || Object.keys(results).some((r) => r.startsWith("error")))
  process.exit(1);
