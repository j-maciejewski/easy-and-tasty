"use client";

import { EyeOff } from "lucide-react";

import { useAvoidedIngredients } from "@/context";
import { listNames } from "@/utils";

import { EmptyState } from "../EmptyState";

export const NoVisibleRecipes = () => (
  <EmptyState
    icon={EyeOff}
    title="No recipes left to show"
    description={`You're hiding recipes with ${listNames(Object.values(useAvoidedIngredients()))}, and nothing else matches.`}
  />
);
