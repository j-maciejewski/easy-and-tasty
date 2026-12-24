import { z } from "zod";

import { DIFFICULTIES } from "@/constants/recipeEnums";

export const homeSectionTypeEnum = z.enum([
  "banner",
  "recipe_full_card",
  "recipe_grid",
  "recipe_carousel",
  "articles_list",
  "cta",
  "scrollable_recipes",
  "separator",
  "recipes_list",
  "taxonomy_grid",
  "recipes_group",
  "faq",
  "callout",
  "video",
  "recent_comments",
]);

export const recipeFeedModeEnum = z.enum([
  "random",
  "most_recent",
  "most_liked",
  "most_viewed",
  "most_bookmarked",
  "trending",
  "daily",
  "specific",
]);

export const recipeDifficultyEnum = z.enum(DIFFICULTIES);

const recipeFeedSchema = z.object({
  mode: recipeFeedModeEnum,
  recipeIds: z.array(z.number().int().positive()),
  limit: z.number().int().min(1).max(24),
  maxTime: z.number().int().min(1).max(1440).optional(),
  difficulty: recipeDifficultyEnum.optional(),
});

export const taxonomyEnum = z.enum(["categories", "cuisines"]);

export const calloutVariantEnum = z.enum(["tip", "note", "warning"]);

// youtube.com/watch?v=, youtu.be/ and /shorts/ links
const youtubeIdPattern =
  /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/;

export const getYoutubeId = (url: string) => url.match(youtubeIdPattern)?.[1];

export const articleFeedModeEnum = z.enum(["most_recent", "specific"]);

const articleFeedSchema = z.object({
  mode: articleFeedModeEnum,
  articleIds: z.array(z.number().int().positive()),
  limit: z.number().int().min(1).max(24),
});

const sectionBase = { id: z.string().min(1) };
const headingFields = {
  heading: z.string().min(2),
  subheading: z.string().optional(),
};

// Section blocks available both on the home page and in article pages
export const sharedSectionSchemas = [
  z.object({
    ...sectionBase,
    type: z.literal("banner"),
    title: z.string().min(2),
    text: z.string().optional(),
    image: z.string().min(1),
    href: z.string().min(1),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recipe_full_card"),
    recipeFeed: recipeFeedSchema.optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recipe_grid"),
    offset: z.number().int().min(0).max(5),
    limit: z.number().int().min(1).max(3),
    recipeFeed: recipeFeedSchema.optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recipe_carousel"),
    recipeFeed: recipeFeedSchema.optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("articles_list"),
    ...headingFields,
    articleFeed: articleFeedSchema.optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("scrollable_recipes"),
    ...headingFields,
    recipeFeed: recipeFeedSchema.optional(),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recipes_list"),
    ...headingFields,
    recipeFeed: recipeFeedSchema.optional(),
  }),
  z.object({ ...sectionBase, type: z.literal("separator") }),
  z.object({
    ...sectionBase,
    type: z.literal("taxonomy_grid"),
    ...headingFields,
    taxonomy: taxonomyEnum,
    limit: z.number().int().min(1).max(24),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recipes_group"),
    taxonomy: taxonomyEnum,
    slug: z.string().min(1, { error: "Select a category or cuisine." }),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("faq"),
    ...headingFields,
    items: z
      .array(
        z.object({
          question: z.string().min(2, { error: "Add a question." }),
          answer: z.string().min(2, { error: "Add an answer." }),
        }),
      )
      .min(1, { error: "Add at least one question." })
      .max(20),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("callout"),
    variant: calloutVariantEnum,
    title: z.string().optional(),
    text: z.string().min(2, { error: "Add the callout text." }),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("video"),
    title: z.string().min(2),
    url: z.string().refine((url) => !!getYoutubeId(url), {
      error: "Use a YouTube video link.",
    }),
  }),
] as const;

export const homeSectionSchema = z.discriminatedUnion("type", [
  ...sharedSectionSchemas,
  z.object({
    ...sectionBase,
    type: z.literal("cta"),
    title: z.string().min(2),
    subtitle: z.string().optional(),
    tone: z.enum(["tomato", "sage", "amber"]),
  }),
  z.object({
    ...sectionBase,
    type: z.literal("recent_comments"),
    ...headingFields,
    limit: z.number().int().min(1).max(12),
  }),
]);

export const homeSectionsSchema = z.array(homeSectionSchema);

export type HomeSection = z.infer<typeof homeSectionSchema>;

export const randomRecipeFeed = () => ({
  mode: "random" as const,
  recipeIds: [],
  limit: 6,
});

export const defaultHomeSections: HomeSection[] = [
  {
    id: "banner-main",
    type: "banner",
    title: "Comfort Foods",
    text: "Warm, hearty meals perfect for cozy evenings and family gatherings. From creamy casseroles and slow-cooked stews to savory pies and baked classics, these recipes bring comfort and nostalgia to your table, making every bite feel like home.",
    image:
      "https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjVtPEHCMkIGATz6aB7yRwcsp9XHvtgVCQZxU",
    href: "/comfort-food-classics",
  },
  {
    id: "featured-card",
    type: "recipe_full_card",
    recipeFeed: randomRecipeFeed(),
  },
  {
    id: "recipe-grid",
    type: "recipe_grid",
    offset: 1,
    limit: 3,
    recipeFeed: randomRecipeFeed(),
  },
  {
    id: "recipe-carousel",
    type: "recipe_carousel",
    recipeFeed: randomRecipeFeed(),
  },
  {
    id: "latest-articles-list",
    type: "articles_list",
    heading: "Latest Articles",
    subheading: "Fresh reads from our blog",
    articleFeed: { mode: "most_recent", articleIds: [], limit: 6 },
  },
  {
    id: "categories-grid",
    type: "taxonomy_grid",
    heading: "Browse by category",
    subheading: "Pick a meal type or occasion",
    taxonomy: "categories",
    limit: 6,
  },
  {
    id: "italian-group",
    type: "recipes_group",
    taxonomy: "cuisines",
    slug: "italian",
  },
  {
    id: "home-cta",
    type: "cta",
    title: "Browse our recipes",
    subtitle: "Find your next favourite among all our recipes",
    tone: "tomato",
  },
  {
    id: "breakfast-scroll",
    type: "scrollable_recipes",
    heading: "Breakfast recipes",
    subheading: "Easy and quick to make breakfast recipes",
    recipeFeed: randomRecipeFeed(),
  },
  {
    id: "cuisines-grid",
    type: "taxonomy_grid",
    heading: "Explore cuisines",
    subheading: "Dishes from around the world",
    taxonomy: "cuisines",
    limit: 6,
  },
  { id: "separator-main", type: "separator" },
  {
    id: "all-recipes-list",
    type: "recipes_list",
    heading: "All Recipes",
    recipeFeed: randomRecipeFeed(),
  },
];
