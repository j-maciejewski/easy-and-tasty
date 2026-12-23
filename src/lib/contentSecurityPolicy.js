// Plain JS because next.config.js imports it before any TypeScript is compiled.

/** @typedef {Record<string, string[]>} Directives */

/**
 * Every origin the app loads from. next/font self-hosts the Google fonts and
 * uploads go through /api/upload on the server, so neither needs an entry.
 * @type {Directives}
 */
const baseDirectives = {
  "default-src": ["'self'"],
  // Next.js streams the RSC payload in inline scripts. A nonce would remove
  // 'unsafe-inline' but forces every page to render dynamically (no SSG/ISR).
  "script-src": ["'self'", "'unsafe-inline'"],
  // Tailwind, Radix, recharts and CodeMirror set inline styles
  "style-src": ["'self'", "'unsafe-inline'"],
  // utfs.io / *.ufs.sh: UploadThing files, lh3.googleusercontent.com: Google
  // avatars, data: next/image blur placeholders, blob: upload previews
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    "https://utfs.io",
    "https://*.ufs.sh",
    "https://lh3.googleusercontent.com",
  ],
  "font-src": ["'self'", "data:"],
  "connect-src": ["'self'"],
  // public/sw.js
  "worker-src": ["'self'"],
  "manifest-src": ["'self'"],
  // Video sections embed YouTube's privacy-enhanced player
  "frame-src": ["https://www.youtube-nocookie.com"],
  "frame-ancestors": ["'none'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  // next-auth's Google sign-in redirects the sign-in POST to Google
  "form-action": ["'self'", "https://accounts.google.com"],
};

/**
 * The Vercel toolbar (comments, feedback) injected on preview deployments.
 * https://vercel.com/docs/vercel-toolbar/managing-toolbar#using-a-content-security-policy
 * @type {Directives}
 */
const vercelToolbarDirectives = {
  "script-src": ["https://vercel.live"],
  "style-src": ["https://vercel.live"],
  "img-src": ["https://vercel.live", "https://vercel.com"],
  "font-src": ["https://vercel.live", "https://assets.vercel.com"],
  "connect-src": ["https://vercel.live", "wss://ws-us3.pusher.com"],
  "frame-src": ["https://vercel.live"],
};

/**
 * @param {Directives} base
 * @param {Directives} extra
 * @returns {Directives}
 */
const mergeDirectives = (base, extra) => {
  /** @type {Directives} */
  const merged = { ...base };
  for (const [name, sources] of Object.entries(extra)) {
    const current = (merged[name] ?? []).filter((s) => s !== "'none'");
    merged[name] = [...new Set([...current, ...sources])];
  }
  return merged;
};

/**
 * @param {{
 *   isDev?: boolean,
 *   isVercelPreview?: boolean,
 *   upgradeInsecureRequests?: boolean,
 * }} [options]
 * @returns {string}
 */
export const buildContentSecurityPolicy = ({
  isDev = false,
  isVercelPreview = false,
  upgradeInsecureRequests = true,
} = {}) => {
  let directives = baseDirectives;
  // React needs eval in development to rebuild server error stacks. Speed
  // Insights loads its debug script from Vercel's CDN in development; deployed
  // it is served same-origin from /_vercel/speed-insights.
  if (isDev)
    directives = mergeDirectives(directives, {
      "script-src": ["'unsafe-eval'", "https://va.vercel-scripts.com"],
    });
  if (isVercelPreview)
    directives = mergeDirectives(directives, vercelToolbarDirectives);

  const policy = Object.entries(directives).map(
    ([name, sources]) => `${name} ${sources.join(" ")}`,
  );
  if (upgradeInsecureRequests) policy.push("upgrade-insecure-requests");

  return policy.join("; ");
};
