import { cacheLife, cacheTag } from "next/cache";
import type { UTApi } from "uploadthing/server";
import { z } from "zod";

import { env } from "@/env";
import { CACHE_TAGS } from "@/lib/cacheTags";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { db as database } from "@/server/db";
import {
  articles,
  config,
  menus,
  recipes,
  seo as seoTable,
} from "@/server/db/schema";
import { revalidateMedia } from "@/server/revalidate";

const LIST_FILES_PAGE_SIZE = 500;
// An upload isn't referenced until its form is saved, so bulk cleanup leaves fresh files alone.
const RECENT_UPLOAD_MS = 24 * 60 * 60 * 1000;

type MediaUsage =
  | { type: "recipe" | "article" | "menu"; id: number; title: string }
  | { type: "seo" | "config"; id: string; title: string };

const getAppId = () => {
  try {
    const { appId } = JSON.parse(
      Buffer.from(
        env.UPLOADTHING_TOKEN.replace(/^['"]|['"]$/g, ""),
        "base64",
      ).toString("utf8"),
    ) as { appId?: string };

    return appId ?? null;
  } catch {
    return null;
  }
};

const getFileUrl = (key: string, appId: string | null) =>
  appId ? `https://${appId}.ufs.sh/f/${key}` : `https://utfs.io/f/${key}`;

// Loaded on use: every API cold start, public ones included, would otherwise evaluate it
const createUtapi = async () => {
  const { UTApi } = await import("uploadthing/server");
  return new UTApi();
};

const listAllFiles = async (utapi: UTApi) => {
  const files: Awaited<ReturnType<UTApi["listFiles"]>>["files"][number][] = [];

  for (let offset = 0; ; offset += LIST_FILES_PAGE_SIZE) {
    const response = await utapi.listFiles({
      limit: LIST_FILES_PAGE_SIZE,
      offset,
    });

    files.push(...response.files);

    if (!response.hasMore || response.files.length === 0) break;
  }

  return files.filter(({ status }) => status === "Uploaded");
};

const getUsageSources = async (db: typeof database) => {
  const [recipeRows, articleRows, menuRows, seoRows, configRows] =
    await Promise.all([
      db
        .select({
          id: recipes.id,
          title: recipes.title,
          image: recipes.image,
          content: recipes.content,
        })
        .from(recipes),
      db
        .select({
          id: articles.id,
          title: articles.title,
          image: articles.image,
          content: articles.content,
        })
        .from(articles),
      db
        .select({ id: menus.id, title: menus.title, image: menus.image })
        .from(menus),
      db
        .select({ pageType: seoTable.pageType, image: seoTable.image })
        .from(seoTable),
      db
        .select({ configType: config.configType, data: config.data })
        .from(config),
    ]);

  const sources: { usage: MediaUsage; text: string }[] = [
    ...recipeRows.map(({ id, title, image, content }) => ({
      usage: { type: "recipe" as const, id, title },
      text: `${image}\n${content}`,
    })),
    ...articleRows.map(({ id, title, image, content }) => ({
      usage: { type: "article" as const, id, title },
      text: `${image ?? ""}\n${content}`,
    })),
    ...menuRows.map(({ id, title, image }) => ({
      usage: { type: "menu" as const, id, title },
      text: image,
    })),
    ...seoRows.map(({ pageType, image }) => ({
      usage: {
        type: "seo" as const,
        id: pageType,
        title: `SEO: ${pageType} page`,
      },
      text: image ?? "",
    })),
    ...configRows.map(({ configType, data }) => ({
      usage: {
        type: "config" as const,
        id: configType,
        title: configType === "home_page" ? "Home page sections" : "Navigation",
      },
      text: JSON.stringify(data),
    })),
  ].filter(({ text }) => text.trim());

  const haystack = sources.map(({ text }) => text).join("\n");

  return (key: string): MediaUsage[] =>
    haystack.includes(key)
      ? sources
          .filter(({ text }) => text.includes(key))
          .map(({ usage }) => usage)
      : [];
};

// Listing every UploadThing file and scanning all content for usages is too slow to repeat on
// every list request and search keystroke. Mutations that can change the result expire the tag.
async function getMediaIndex() {
  "use cache: remote";
  cacheLife({ revalidate: 300 });
  cacheTag(CACHE_TAGS.media);

  const [files, findUsages] = await Promise.all([
    createUtapi().then(listAllFiles),
    getUsageSources(database),
  ]);
  const appId = getAppId();

  return files
    .map(({ key, name, size, uploadedAt }) => ({
      key,
      name,
      size,
      uploadedAt,
      url: getFileUrl(key, appId),
      usages: findUsages(key),
    }))
    .sort((a, b) => b.uploadedAt - a.uploadedAt);
}

const deleteMediaInput = z.union([
  z.object({ keys: z.array(z.string().min(1)).min(1) }),
  z.object({ allUnused: z.literal(true) }),
]);

export const authorizedMediaRouter = createTRPCRouter({
  getMedia: authorizedProcedure
    .input(
      z.object({
        page: z.number().int().min(1).default(1),
        limit: z.number().int().min(1).max(500).default(20),
        filter: z.enum(["all", "used", "unused"]).default("all"),
        query: z.string().optional(),
      }),
    )
    .query(async ({ input: { page, limit, filter, query } }) => {
      const media = await getMediaIndex();

      const usedCount = media.filter(({ usages }) => usages.length).length;
      const normalizedQuery = query?.trim().toLowerCase();

      const filtered = media.filter(
        ({ name, usages }) =>
          (!normalizedQuery || name.toLowerCase().includes(normalizedQuery)) &&
          (filter === "all" || (filter === "used") === usages.length > 0),
      );

      return {
        items: filtered
          .slice((page - 1) * limit, page * limit)
          .map((item) => ({ ...item, uploadedAt: new Date(item.uploadedAt) })),
        total: filtered.length,
        counts: {
          all: media.length,
          used: usedCount,
          unused: media.length - usedCount,
        },
      };
    }),

  deleteMedia: authorizedProcedure
    .input(deleteMediaInput)
    .mutation(async ({ ctx, input }) => {
      const utapi = await createUtapi();
      const [files, findUsages] = await Promise.all([
        listAllFiles(utapi),
        getUsageSources(ctx.db),
      ]);

      const isUnused = (key: string) => findUsages(key).length === 0;
      let deletableKeys: string[];
      let skipped: number;

      if ("keys" in input) {
        const existingKeys = new Set(files.map(({ key }) => key));
        const requestedKeys = [...new Set(input.keys)];
        deletableKeys = requestedKeys.filter(
          (key) => existingKeys.has(key) && isUnused(key),
        );
        skipped = requestedKeys.length - deletableKeys.length;
      } else {
        const recentSince = Date.now() - RECENT_UPLOAD_MS;
        const unused = files.filter(({ key }) => isUnused(key));
        deletableKeys = unused
          .filter(({ uploadedAt }) => uploadedAt < recentSince)
          .map(({ key }) => key);
        skipped = unused.length - deletableKeys.length;
      }

      if (!deletableKeys.length) return { deleted: 0, skipped };

      const { deletedCount } = await utapi.deleteFiles(deletableKeys);
      revalidateMedia();

      return {
        deleted: deletedCount,
        skipped: skipped + deletableKeys.length - deletedCount,
      };
    }),
});
