import { z } from "zod";

import { INGREDIENTS, MAX_AVOIDED_INGREDIENTS } from "@/constants/ingredients";

/**
 * Ingredients whose recipes are left out. Unknown slugs are dropped rather than
 * refused: one renamed in the catalogue would break every list for readers who
 * still have the old one on their device.
 */
export const avoidInput = z
  .array(z.string().max(64))
  .max(MAX_AVOIDED_INGREDIENTS)
  .transform((slugs) =>
    [...new Set(slugs)].filter((slug) => Object.hasOwn(INGREDIENTS, slug)),
  )
  .optional();
