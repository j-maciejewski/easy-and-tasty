import "server-only";

import { Metadata } from "next";
import { OpenGraphType } from "next/dist/lib/metadata/types/opengraph-types";

import { APP_NAME } from "@/consts";
import { env } from "@/env";

export function parseMetadata(
  title: string,
  description: string,
  slug: string,
  image?: string | null,
  type?: OpenGraphType,
): Metadata {
  return {
    title: `${title} - ${APP_NAME}`,
    description,
    openGraph: {
      type: type ?? "website",
      siteName: "Easy and Tasty",
      url: `${env.APP_URL}${slug}`,
      ...(image ? { images: { url: image } } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
    },
  };
}
