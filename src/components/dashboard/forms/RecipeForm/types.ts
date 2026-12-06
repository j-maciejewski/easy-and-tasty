import { z } from "zod";

import { recipeFormSchema } from "@/constants/formSchemas";

export type RecipeFormValues = z.infer<typeof recipeFormSchema>;
