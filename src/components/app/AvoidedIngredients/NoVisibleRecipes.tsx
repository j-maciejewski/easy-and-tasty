"use client";

import { EyeOff } from "lucide-react";

import { useAvoidedIngredients } from "@/context";
import { listNames } from "@/utils";

import { EmptyState } from "../EmptyState";

/** An empty list for a reader who hides some recipes */
export const NoVisibleRecipes = () => (
  <EmptyState
    icon={EyeOff}
    title="No recipes left to show"
    description={`You're hiding recipes with ${listNames(Object.values(useAvoidedIngredients()))}, and nothing else matches.`}
  />
);
