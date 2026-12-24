import "server-only";

import { Metadata } from "next";
import { OpenGraphType } from "next/dist/lib/metadata/types/opengraph-types";

import { APP_NAME } from "@/constants/site";

// Fallback share image for pages without their own SEO image. Resolved
// against `metadataBase` set in the root layout.
export const DEFAULT_OG_IMAGE = "/logo.png";

export function parseMetadata(
  title: string,
  description: string,
  slug: string,
  image?: string | null,
  type?: OpenGraphType,
): Metadata {
  const path = slug || "/";
  const imageUrl = image || DEFAULT_OG_IMAGE;

  return {
    title: `${title} - ${APP_NAME}`,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: type ?? "website",
      siteName: APP_NAME,
      url: path,
      images: { url: imageUrl },
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      images: [imageUrl],
    },
  };
}
