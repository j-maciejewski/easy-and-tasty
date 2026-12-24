"use client";

import { TriangleAlert } from "lucide-react";

import {
  type AvoidedIngredients,
  useAvoidedIngredients,
} from "@/context/avoided";

import { AvoidButton } from "./AvoidButton";

const list = new Intl.ListFormat("en-GB");

/** Names what a recipe contains that the reader avoids */
export const AvoidNotice = ({
  ingredients,
}: {
  /** Slugs of everything in the recipe */
  ingredients: string[];
}) => {
  const avoided: AvoidedIngredients = useAvoidedIngredients();
  const names = ingredients.flatMap((slug) => avoided[slug] ?? []);

  if (!names.length) return null;

  return (
    <div
      role="note"
      className="bg-saffron/15 border-saffron not-prose my-8 flex max-w-[68ch] gap-3 rounded-2xl border-l-4 px-5 py-4"
    >
      <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
      <p>
        <span className="font-medium">
          Contains {list.format(names)}, which you avoid.
        </span>{" "}
        <AvoidButton className="print:hidden">
          Change what you avoid
        </AvoidButton>
      </p>
    </div>
  );
};
