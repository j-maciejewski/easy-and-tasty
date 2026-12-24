"use client";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { createContext, type ReactNode, use, useId, useState } from "react";

import { useUnits } from "@/context";
import { cn } from "@/lib/utils";
import { convertIngredient, leadingAmountEnd, scaleIngredient } from "@/utils";

import type { StepIngredient } from "./matchIngredients";
import { UnitText } from "./UnitText";

type ServingsContextValue = {
  baseServings: number;
  servings: number;
  setServings: (servings: number) => void;
  factor: number;
  min: number;
  max: number;
};

const ServingsContext = createContext<ServingsContextValue | null>(null);

export const useServings = () => {
  const context = use(ServingsContext);
  if (!context) {
    throw new Error("useServings must be used inside <ServingsProvider>");
  }
  return context;
};

interface ServingsProviderProps {
  baseServings: number;
  children: ReactNode;
}

export const ServingsProvider = ({
  baseServings,
  children,
}: ServingsProviderProps) => {
  const base = Math.max(1, baseServings);
  const [servings, setServings] = useState(base);
  const min = 1;
  const max = Math.max(12, base * 4);

  return (
    <ServingsContext
      value={{
        baseServings: base,
        servings,
        setServings: (value) =>
          setServings(Math.min(max, Math.max(min, Math.round(value)))),
        factor: servings / base,
        min,
        max,
      }}
    >
      {children}
    </ServingsContext>
  );
};

const BoldAmount = ({ text }: { text: string }) => {
  const end = leadingAmountEnd(text);
  return (
    <>
      <strong>{text.slice(0, end)}</strong>
      {text.slice(end)}
    </>
  );
};

/** An ingredient line that follows the chosen servings and units */
export const ScaledIngredient = ({ text }: { text: string }) => {
  const { factor } = useServings();
  const scaled = scaleIngredient(text, factor);
  const metric = convertIngredient(scaled, "metric");
  const us = convertIngredient(scaled, "us");
  // Keyed on factor so the highlight replays on each change; skipped at the
  // original amount so it doesn't flash on page load.
  return (
    <span
      key={factor}
      className={cn(factor !== 1 && "motion-safe:animate-highlight rounded-sm")}
    >
      {metric === us ? (
        <BoldAmount text={metric} />
      ) : (
        <UnitText
          metric={<BoldAmount text={metric} />}
          us={<BoldAmount text={us} />}
        />
      )}
    </span>
  );
};

/**
 * An ingredient named in a step, which shows its amount when pressed. The
 * browser's own popover does the opening, light dismiss and focus.
 */
export const IngredientMention = ({
  text,
  ingredients,
}: {
  text: string;
  ingredients: StepIngredient[];
}) => {
  const id = useId();
  const { factor } = useServings();
  const units = useUnits();

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        aria-describedby={id}
        className="decoration-muted-foreground/70 hover:decoration-primary focus-visible:ring-ring/50 inline cursor-pointer rounded-sm text-left underline decoration-dotted decoration-from-font underline-offset-[0.2em] outline-none focus-visible:ring-[3px] print:no-underline"
      >
        {text}
      </button>
      {/* Not announced with the step in cook mode; browsers without anchors center it */}
      <span
        id={id}
        popover="auto"
        aria-live="off"
        className="bg-popover text-popover-foreground w-max max-w-[min(20rem,calc(100vw-2rem))] rounded-xl border px-4 py-3 text-left font-sans text-base leading-snug font-normal tracking-normal shadow-lg [position-area:bottom] [position-try-fallbacks:flip-block] supports-[position-area:bottom]:m-2 print:hidden"
      >
        {ingredients.map((ingredient, index) => (
          <span key={index} className="block not-first:mt-2">
            {ingredient.group && (
              <span className="text-muted-foreground block text-sm">
                {ingredient.group}
              </span>
            )}
            <BoldAmount
              text={convertIngredient(
                scaleIngredient(ingredient.text, factor),
                units,
              )}
            />
            {ingredient.isTotal && (
              <span className="text-muted-foreground"> (in total)</span>
            )}
          </span>
        ))}
      </span>
    </>
  );
};

const stepButton =
  "text-foreground hover:bg-accent focus-visible:ring-ring/50 flex size-10 cursor-pointer items-center justify-center rounded-xl outline-none transition-colors focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-40";

export const ServingsStepper = ({ className }: { className?: string }) => {
  const { servings, setServings, baseServings, min, max } = useServings();
  const isScaled = servings !== baseServings;
  const labelId = useId();
  // Null until the first change, so the number doesn't roll in on page load
  const [direction, setDirection] = useState<"up" | "down" | null>(null);

  const change = (value: number) => {
    setDirection(value > servings ? "up" : "down");
    setServings(value);
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        id={labelId}
        className="text-muted-foreground text-sm max-md:sr-only"
      >
        Servings
      </span>
      <div
        role="group"
        aria-labelledby={labelId}
        className="bg-muted flex items-center rounded-xl p-1"
      >
        <button
          type="button"
          className={stepButton}
          onClick={() => change(servings - 1)}
          disabled={servings <= min}
          aria-label="Fewer servings"
        >
          <Minus className="size-4" aria-hidden />
        </button>
        <output
          aria-live="polite"
          className="min-w-8 overflow-hidden text-center text-base font-medium tabular-nums"
        >
          <span
            key={servings}
            className={cn(
              "inline-block",
              direction &&
                "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200",
              direction === "up" && "motion-safe:slide-in-from-bottom-3",
              direction === "down" && "motion-safe:slide-in-from-top-3",
            )}
          >
            {servings}
          </span>
          <span className="sr-only">
            {servings === 1 ? " serving" : " servings"}
          </span>
        </output>
        <button
          type="button"
          className={stepButton}
          onClick={() => change(servings + 1)}
          disabled={servings >= max}
          aria-label="More servings"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>
      {isScaled && (
        <button
          type="button"
          onClick={() => change(baseServings)}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-2 text-sm outline-none focus-visible:ring-[3px]"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          <span className="max-md:sr-only">Reset to</span> {baseServings}
        </button>
      )}
    </div>
  );
};

/** Printed under the ingredients when the quantities aren't the original */
export const ScaledNote = () => {
  const { servings, baseServings } = useServings();
  if (servings === baseServings) return null;

  return (
    <p className="text-muted-foreground mt-3 hidden text-sm print:block">
      Quantities scaled from {baseServings} to {servings} servings.
    </p>
  );
};
