import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getImageTransitionName(path: string) {
  return `image-${path.replace(/[^\w-]/g, "-")}`;
}

const MAX_SERIAL_ID = 2_147_483_647;

export function parseId(value: string) {
  if (!/^\d+$/.test(value)) return null;

  const id = Number(value);

  return id > 0 && id <= MAX_SERIAL_ID ? id : null;
}

/**
 * Returns `value` only if it is a same-origin relative path (e.g. "/recipes/1"),
 * otherwise `fallback`. Guards post-login redirects against open redirects such
 * as "https://evil.example", "//evil.example" or "/\evil.example".
 */
export function safeCallbackUrl(
  value: string | null | undefined,
  fallback: string,
) {
  if (!value?.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;

  const origin =
    typeof window === "undefined" ? "http://localhost" : window.location.origin;

  try {
    return new URL(value, origin).origin === origin ? value : fallback;
  } catch {
    return fallback;
  }
}

// Cache Components fails the build when generateStaticParams returns nothing
// (e.g. an empty CI database); the placeholder just prerenders a 404.
export function withPlaceholderParam<T>(params: T[], placeholder: T) {
  return params.length > 0 ? params : [placeholder];
}
