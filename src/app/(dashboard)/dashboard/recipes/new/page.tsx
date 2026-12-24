"use client";

import { RecipeForm, ResetOnVisit } from "@/components/dashboard";

export default function () {
  return (
    <ResetOnVisit>
      <RecipeForm />
    </ResetOnVisit>
  );
}
