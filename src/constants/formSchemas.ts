import { z } from "zod";

import { pageSectionsSchema } from "@/constants/pageSections";
import { difficultyEnum } from "@/server/db/schema";
import { SLUG_PATTERN, SLUG_PATTERN_MESSAGE } from "@/utils/slugify";

export const slugSchema = z
  .string()
  .min(2, { message: "Slug must be at least 2 characters." })
  .regex(SLUG_PATTERN, { message: SLUG_PATTERN_MESSAGE });

export const categoryFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  slug: slugSchema,
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  published: z.boolean(),
});

export const cuisineFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  slug: slugSchema,
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  published: z.boolean(),
});

export const recipeFormSchema = z.object({
  title: z.string().min(2, {
    message: "Title must be at least 2 characters.",
  }),
  image: z.string(),
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  content: z.string().min(2, {
    message: "Content must be at least 2 characters.",
  }),
  difficulty: z.enum(difficultyEnum.enumValues),
  time: z.coerce.number().min(1, {
    message: "Time must be at least 1 minute.",
  }),
  servings: z.coerce.number().min(1, {
    message: "The dish should have at least 1 serving.",
  }),
  cuisines: z.number().array().min(1, {
    message: "The dish should have at least 1 cuisine.",
  }),
  categories: z.number().array().min(1, {
    message: "The dish should have at least 1 category.",
  }),
  published: z.boolean(),
});

export const pageFormSchema = z.object({
  title: z.string().min(2, {
    message: "Title must be at least 2 characters.",
  }),
  slug: slugSchema,
  image: z.string(),
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  sections: pageSectionsSchema,
  published: z.boolean(),
});
