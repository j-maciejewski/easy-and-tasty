import { buildContentSecurityPolicy } from "./src/lib/contentSecurityPolicy.js";

await import("./src/env.js");

// NEXT_PUBLIC_APP_URL falls back to APP_URL so it doesn't have to be set on
// every Vercel target. `env` inlines it into the client bundle.
const publicAppUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL;

const contentSecurityPolicy = buildContentSecurityPolicy({
  isDev: process.env.NODE_ENV === "development",
  // Only preview deployments get the Vercel toolbar
  isVercelPreview: process.env.VERCEL_ENV === "preview",
  // Over plain http (local dev or `next start`), upgrading would point
  // absolute redirects like http://localhost:3000/ at a TLS port that isn't there
  upgradeInsecureRequests: !publicAppUrl?.startsWith("http:"),
});

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

/** @type {import("next").NextConfig} */
const config = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  // Stop `next dev` from writing its own instructions into AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
  cacheLife: {
    // Content loaders in src/lib/data.ts. Mutations expire their tags, so the
    // timed revalidation is only a safety net.
    content: { stale: 300, revalidate: 3600, expire: 31536000 },
  },
  env: {
    // Unique per build; versions the service worker URL (see ServiceWorkerRegistration)
    NEXT_PUBLIC_SW_VERSION: Date.now().toString(36),
    ...(publicAppUrl ? { NEXT_PUBLIC_APP_URL: publicAppUrl } : {}),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
      },
      {
        protocol: "https",
        hostname: "*.ufs.sh",
      },
    ],
    // Fewer than the defaults: every width is another slow cold encode, and counts
    // towards Vercel's monthly limit. Uploads are stored at 1600px at most, so a
    // wider variant would only re-encode the same pixels.
    deviceSizes: [640, 828, 1200, 1600],
    // Uploaded files are immutable, so keep optimized variants cached for 30 days
    minimumCacheTTL: 2592000,
  },
  headers: async () => {
    return [
      {
        // The browser checks for a new service worker on every navigation
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
        ],
      },
      {
        // The page has no per-user content (the session is read client-side)
        source: "/search",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=60, stale-while-revalidate=300",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default config;
