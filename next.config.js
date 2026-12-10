/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

// NEXT_PUBLIC_APP_URL falls back to APP_URL so it doesn't have to be set on
// every Vercel target. `env` inlines it into the client bundle.
const publicAppUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL;

// Report-only for now: violations show up in the browser console without
// breaking anything. Tighten and switch to enforcing once it is clean.
const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; dev needs eval for HMR
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  // Tailwind/Radix/recharts set inline styles
  "style-src 'self' 'unsafe-inline'",
  // lh3.googleusercontent.com: Google avatars; blob: upload previews
  "img-src 'self' data: blob: https://utfs.io https://*.ufs.sh https://lh3.googleusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  // Google OAuth sign-in posts/redirects through next-auth
  "form-action 'self' https://accounts.google.com",
].join("; ");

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
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

/** @type {import("next").NextConfig} */
const config = {
  reactCompiler: true,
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
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default config;
