"use client";

import { Check, ClipboardList } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { toast } from "@/components/app/toast";
import { useUnits } from "@/context";
import { cn } from "@/lib/utils";
import { convertIngredient, scaleIngredient } from "@/utils";

import { useServings } from "./Servings";
import type { IngredientGroup } from "./splitIngredientsSection";

interface CopyIngredientsButtonProps {
  title: string;
  ingredientGroups: IngredientGroup[];
  className?: string;
}

/**
 * Copies the ingredients, in the chosen servings and units, as a plain-text
 * shopping list. Touch devices get the share sheet instead, so the list can
 * go straight into a notes or messaging app.
 */
export const CopyIngredientsButton = ({
  title,
  ingredientGroups,
  className,
}: CopyIngredientsButtonProps) => {
  const { servings, factor } = useServings();
  const units = useUnits();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleClick = async () => {
    const text = [
      `${title} (${servings} ${servings === 1 ? "serving" : "servings"})`,
      ...ingredientGroups.map((group) =>
        [
          group.title ? `${group.title}:` : null,
          ...group.items.map(
            (item) =>
              `- ${convertIngredient(scaleIngredient(item, factor), units)}`,
          ),
        ]
          .filter(Boolean)
          .join("\n"),
      ),
    ].join("\n\n");

    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, text });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        // Share sheet unavailable for this content; fall back to copying
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Ingredients copied");
      clearTimeout(resetTimer.current);
      setCopied(true);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the ingredients");
    }
  };

  const Icon = copied ? Check : ClipboardList;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "text-foreground hover:bg-accent focus-visible:ring-ring/50 inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border px-5 text-[0.9375rem] font-medium transition-colors outline-none focus-visible:ring-[3px]",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden />
      Copy ingredients
    </button>
  );
};
