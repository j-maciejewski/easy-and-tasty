import { z } from "zod";

import { COURSES } from "@/constants/courses";
import { DIETS, normalizeDiets } from "@/constants/diets";
import { pageSectionsSchema } from "@/constants/pageSections";
import { SLUG_PATTERN, SLUG_PATTERN_MESSAGE, slugify } from "@/utils";

import { recipeDifficultyEnum } from "./homeSections";

/** Column lengths from src/server/db/schema.ts, shared by form and server schemas. */
export const FIELD_LIMITS = {
  title: 256,
  name: 256,
  slug: 256,
  image: 1024,
  description: 1024,
  shortDescription: 256,
  recipeContent: 8192,
  emailSubject: 256,
  emailBody: 5000,
  reportMessage: 500,
};

export const INT32_MAX = 2_147_483_647;

/** Top-level routes that would shadow an article served by `(app)/[...slug]`. */
export const RESERVED_SLUGS = [
  "all-recipes",
  "api",
  "articles",
  "bookmarks",
  "categories",
  "contact",
  "cuisines",
  "dashboard",
  "faq",
  "ingredients",
  "login",
  "menus",
  "offline",
  "post-login",
  "preview",
  "privacy-policy",
  "recently-viewed",
  "recipe",
  "reset-password",
  "search",
  "sign-up",
  "verify-email",
];

const maxMessage = (field: string, max: number) => ({
  message: `${field} must be at most ${max} characters.`,
});

const slugSchema = z
  .string()
  .min(2, { error: "Slug must be at least 2 characters." })
  .max(FIELD_LIMITS.slug, maxMessage("Slug", FIELD_LIMITS.slug))
  .regex(SLUG_PATTERN, { error: SLUG_PATTERN_MESSAGE });

export const articleSlugSchema = slugSchema.refine(
  (slug) => !RESERVED_SLUGS.includes(slug),
  { error: "This slug is used by another page." },
);

const titleSchema = z
  .string()
  .min(2, { error: "Title must be at least 2 characters." })
  .max(FIELD_LIMITS.title, maxMessage("Title", FIELD_LIMITS.title));

// Recipe slugs are derived from the title, so a title with no Latin letters or digits has no usable slug.
export const recipeTitleSchema = titleSchema.refine(
  (title) => slugSchema.safeParse(slugify(title)).success,
  { error: "Title needs at least 2 letters or numbers (a-z, 0-9)." },
);

export const imageSchema = z
  .string()
  .max(FIELD_LIMITS.image, maxMessage("Image URL", FIELD_LIMITS.image));

export const descriptionSchema = (max: number) =>
  z
    .string()
    .min(2, { error: "Description must be at least 2 characters." })
    .max(max, maxMessage("Description", max));

export const recipeContentSchema = z
  .string()
  .min(2, { error: "Content must be at least 2 characters." })
  .max(
    FIELD_LIMITS.recipeContent,
    maxMessage("Content", FIELD_LIMITS.recipeContent),
  );

export const positiveIntSchema = (message: string) =>
  z.number().int().min(1, { error: message }).max(INT32_MAX);

export const recipeDietsSchema = z
  .array(z.enum(DIETS))
  .transform(normalizeDiets);

export const prepTimeSchema = positiveIntSchema(
  "Prep time must be at least 1 minute.",
).nullable();

export const cookTimeSchema = z
  .number()
  .int()
  .min(0, { error: "Cook time can't be negative." })
  .max(INT32_MAX)
  .nullable();

/** `refine` arguments shared by the recipe form and the server input */
export const fitsTotalTime = [
  (recipe: {
    time: number;
    prepTime: number | null;
    cookTime: number | null;
  }) => (recipe.prepTime ?? 0) + (recipe.cookTime ?? 0) <= recipe.time,
  {
    path: ["time"] as PropertyKey[],
    error: "Total time can't be shorter than prep and cook time together.",
  },
] as const;

export const categoryFormSchema = z.object({
  name: z
    .string()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(FIELD_LIMITS.name, maxMessage("Name", FIELD_LIMITS.name)),
  slug: slugSchema,
  description: descriptionSchema(FIELD_LIMITS.shortDescription),
  published: z.boolean(),
});

export const recipeFormSchema = z
  .object({
    title: recipeTitleSchema,
    image: imageSchema,
    description: descriptionSchema(FIELD_LIMITS.description),
    content: recipeContentSchema,
    difficulty: recipeDifficultyEnum,
    diets: recipeDietsSchema,
    budget: z.enum(["cheap", "medium", "pricey"]).nullable(),
    time: z.coerce
      .number()
      .pipe(positiveIntSchema("Time must be at least 1 minute.")),
    prepTime: prepTimeSchema,
    cookTime: cookTimeSchema,
    servings: z.coerce
      .number()
      .pipe(positiveIntSchema("The dish should have at least 1 serving.")),
    cuisines: z.number().array().min(1, {
      error: "The dish should have at least 1 cuisine.",
    }),
    categories: z.number().array().min(1, {
      error: "The dish should have at least 1 category.",
    }),
    published: z.boolean(),
  })
  .refine(...fitsTotalTime);

export const pageFormSchema = z.object({
  title: titleSchema,
  slug: articleSlugSchema,
  image: imageSchema,
  description: descriptionSchema(FIELD_LIMITS.description),
  sections: pageSectionsSchema,
  published: z.boolean(),
});

export const menuFormSchema = z.object({
  title: titleSchema,
  slug: slugSchema,
  image: imageSchema,
  description: descriptionSchema(FIELD_LIMITS.description),
  recipes: z
    .array(
      z.object({
        id: z.number().int().positive().max(INT32_MAX),
        course: z.enum(COURSES),
      }),
    )
    .min(1, { error: "Add at least one recipe." })
    .max(30, { error: "A menu can have at most 30 recipes." })
    .refine(
      (recipes) => new Set(recipes.map(({ id }) => id)).size === recipes.length,
      { error: "Each recipe can only be added once." },
    ),
  published: z.boolean(),
});

export const seoFormSchema = z.object({
  title: titleSchema,
  description: descriptionSchema(FIELD_LIMITS.shortDescription),
  image: imageSchema,
});

export const userEmailFormSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(1, { error: "Subject is required." })
    .max(
      FIELD_LIMITS.emailSubject,
      maxMessage("Subject", FIELD_LIMITS.emailSubject),
    ),
  body: z
    .string()
    .trim()
    .min(1, { error: "Message is required." })
    .max(FIELD_LIMITS.emailBody, maxMessage("Message", FIELD_LIMITS.emailBody)),
});

/** Mirrors reportReasonEnum in the db schema. */
export const REPORT_REASONS = {
  amount: "Wrong amount",
  step: "Unclear step",
  typo: "Typo",
  other: "Something else",
};

export const reportFormSchema = z.object({
  reason: z.enum(["amount", "step", "typo", "other"]).optional(),
  message: z
    .string()
    .trim()
    .min(1, { error: "Tell us what's wrong." })
    .max(
      FIELD_LIMITS.reportMessage,
      maxMessage("Message", FIELD_LIMITS.reportMessage),
    ),
  // Honeypot: hidden from people, so only bots fill it in
  website: z.string().optional(),
});
