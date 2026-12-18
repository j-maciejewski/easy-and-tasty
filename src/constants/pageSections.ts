import { z } from "zod";

import { sharedSectionSchemas } from "@/constants/homeSections";

export const pageSectionTypeEnum = z.enum([
  "markdown",
  "banner",
  "recipe_full_card",
  "recipe_grid",
  "recipe_carousel",
  "articles_list",
  "scrollable_recipes",
  "recipes_list",
  "separator",
  "taxonomy_grid",
  "recipes_group",
  "faq",
  "callout",
  "video",
]);

export const pageSectionSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string().min(1),
    type: z.literal("markdown"),
    content: z.string().min(1),
  }),
  ...sharedSectionSchemas,
]);

export const pageSectionsSchema = z.array(pageSectionSchema).min(1, {
  message: "At least one section is required.",
});

export type PageSection = z.infer<typeof pageSectionSchema>;

export function parsePageSections(
  storedContent: string | null | undefined,
): PageSection[] {
  if (!storedContent) {
    return [{ id: "markdown-default", type: "markdown", content: "" }];
  }

  try {
    const parsedSections = pageSectionsSchema.safeParse(
      JSON.parse(storedContent),
    );

    if (parsedSections.success) return parsedSections.data;
  } catch {
    // Legacy pages may still store plain markdown in `content`.
  }

  return [{ id: "markdown-legacy", type: "markdown", content: storedContent }];
}

export function stringifyPageSections(sections: PageSection[]) {
  return JSON.stringify(sections);
}
