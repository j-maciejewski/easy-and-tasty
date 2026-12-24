"use client";

import { useAvoidedIngredients } from "@/context/avoided";
import { cn } from "@/lib/utils";
import { listNames } from "@/utils/listNames";

import { AvoidButton } from "./AvoidButton";

interface HiddenRecipesLineProps {
  /** Offer to hide recipes when nothing is hidden yet, on lists without filters */
  offer?: boolean;
  className?: string;
}

export const HiddenRecipesLine = ({
  offer = false,
  className,
}: HiddenRecipesLineProps) => {
  const names = Object.values(useAvoidedIngredients());

  return (
    <p
      className={cn(
        // Keeps its place while the page hydrates
        "text-muted-foreground text-sm in-data-avoided:min-h-8 in-data-avoided:py-1.5",
        offer && "min-h-8 py-1.5",
        className,
      )}
    >
      {names.length > 0 && `Hiding recipes with ${listNames(names)}. `}
      {(names.length > 0 || offer) && (
        <AvoidButton>
          {names.length > 0 ? "Change" : "Hide what I can't eat"}
        </AvoidButton>
      )}
    </p>
  );
};
