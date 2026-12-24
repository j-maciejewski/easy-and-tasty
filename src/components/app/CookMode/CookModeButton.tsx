"use client";

import { ChefHat, LoaderCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState, useTransition } from "react";

import { cn } from "@/lib/utils";

import { LoadFailed } from "../LoadFailed";
import type { CookStep } from "./matchIngredients";
import type { IngredientGroup } from "./splitIngredientsSection";

// Fetched on intent (hover, focus or touch) and rendered on click, so the
// recipe page ships none of cook mode's code up front
const loadOverlay = () => import("./CookModeOverlay");
const CookModeOverlay = dynamic(() =>
  loadOverlay().then(
    (m) => m.default,
    () => LoadFailed,
  ),
);

interface CookModeButtonProps {
  title: string;
  steps: CookStep[];
  ingredientGroups: IngredientGroup[];
  className?: string;
}

export const CookModeButton = ({
  title,
  steps,
  ingredientGroups,
  className,
}: CookModeButtonProps) => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isPending, startTransition] = useTransition();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const preload = () => void loadOverlay().catch(() => {});

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onPointerEnter={preload}
        onFocus={preload}
        onTouchStart={preload}
        onClick={() =>
          startTransition(() => {
            setHasOpened(true);
            setOpen(true);
          })
        }
        aria-busy={isPending}
        aria-haspopup="dialog"
        className={cn(
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-[0.9375rem] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px]",
          className,
        )}
      >
        {isPending ? (
          <LoaderCircle
            className="size-4 motion-safe:animate-spin"
            aria-hidden
          />
        ) : (
          <ChefHat className="size-4" aria-hidden />
        )}
        Start cooking
      </button>
      {hasOpened && (
        <CookModeOverlay
          open={open}
          onOpenChange={setOpen}
          title={title}
          steps={steps}
          ingredientGroups={ingredientGroups}
          returnFocusRef={buttonRef}
        />
      )}
    </>
  );
};
