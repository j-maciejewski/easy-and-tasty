"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  ListChecks,
  Pause,
  Play,
  Sun,
  SunDim,
  Timer,
  X,
} from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
  useId,
  useRef,
  useState,
} from "react";

import { toast } from "@/components/app/toast";
import { Checkbox } from "@/components/ui";
import { useUnits } from "@/context";
import { cn } from "@/lib/utils";
import { convertIngredient, scaleIngredient } from "@/utils";

import type { CookStep } from "./matchIngredients";
import {
  formatCountdown,
  formatDuration,
  type StepSegment,
  segmentStep,
} from "./parseTimers";
import { IngredientMention, useServings } from "./Servings";
import type { IngredientGroup } from "./splitIngredientsSection";
import { type CookTimer, useTimers } from "./useTimers";
import { useWakeLock } from "./useWakeLock";

interface CookModeOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  steps: CookStep[];
  ingredientGroups: IngredientGroup[];
  /** Radix only restores focus to its own trigger, so the caller passes it */
  returnFocusRef: RefObject<HTMLElement | null>;
}

const SWIPE_DISTANCE = 60;

const roundButton =
  "focus-visible:ring-ring/50 inline-flex cursor-pointer items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-40";

const primaryButton = cn(
  roundButton,
  "bg-primary text-primary-foreground hover:bg-primary/90 ml-auto h-12 gap-2 px-6 text-[0.9375rem] font-medium md:ml-0",
);

const kbdClassName = "bg-muted rounded px-1.5 py-0.5 font-mono text-xs";

/**
 * Full-screen, one-step-at-a-time view for cooking. It stays mounted after it
 * is first opened so the step, the ticked ingredients and running timers
 * survive closing it; the screen wake lock is held only while it is open.
 */
export default function CookModeOverlay({
  open,
  onOpenChange,
  title,
  steps,
  ingredientGroups,
  returnFocusRef,
}: CookModeOverlayProps) {
  const { servings, factor } = useServings();
  const units = useUnits();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());
  const [showIngredients, setShowIngredients] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const ingredientsId = useId();
  const wakeLock = useWakeLock(open);

  const { timers, start, toggle, remove } = useTimers({
    onDone: (timer: CookTimer) => {
      if (!open) toast(`Timer done: ${timer.label}`);
    },
  });

  const lastStep = steps.length - 1;
  const ingredientCount = ingredientGroups.reduce(
    (count, group) => count + group.items.length,
    0,
  );

  const goTo = (target: number) => {
    const next = Math.min(lastStep, Math.max(0, target));
    if (next === step) return;
    setDirection(next > step ? "forward" : "back");
    setStep(next);
    setShowIngredients(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys: Record<string, () => void> = {
      ArrowRight: () => goTo(step + 1),
      ArrowLeft: () => goTo(step - 1),
      PageDown: () => goTo(step + 1),
      PageUp: () => goTo(step - 1),
      Home: () => goTo(0),
      End: () => goTo(lastStep),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent) => {
    const origin = swipeStart.current;
    swipeStart.current = null;
    if (!origin) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5)
      return;
    goTo(dx < 0 ? step + 1 : step - 1);
  };

  const toggleIngredient = (key: string) =>
    setChecked((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  const renderSegment = (segment: StepSegment, index: number) => {
    if (segment.type === "text") return segment.text;
    if (segment.type === "temperature") return segment[units];
    if (segment.type === "ingredient") {
      return (
        <IngredientMention
          key={index}
          text={segment.text}
          ingredients={segment.ingredients}
        />
      );
    }
    const { timer } = segment;
    const label = `Step ${step + 1}: ${timer.text}`;
    return (
      <button
        key={index}
        type="button"
        onClick={() => start(label, timer.seconds)}
        aria-label={`Start a timer for ${formatDuration(timer.seconds)}`}
        className="decoration-primary/40 hover:decoration-primary focus-visible:ring-ring/50 text-primary inline cursor-pointer rounded-md underline decoration-2 underline-offset-[0.2em] outline-none focus-visible:ring-[3px]"
      >
        {timer.text}
        <Timer
          className="ml-1.5 inline size-[0.7em] -translate-y-[0.08em]"
          strokeWidth={2.25}
          aria-hidden
        />
      </button>
    );
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          onKeyDown={onKeyDown}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            stepRef.current?.focus();
          }}
          onEscapeKeyDown={(event) => {
            const amount =
              stepRef.current?.querySelector<HTMLElement>(":popover-open");
            if (!amount) return;
            event.preventDefault();
            amount.hidePopover();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
          className="bg-background text-foreground motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 fixed inset-0 z-50 flex flex-col outline-none motion-safe:duration-200"
        >
          <header className="flex items-center gap-3 px-4 pt-4 md:px-8 md:pt-6">
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground text-sm">
                Cooking for <span className="tabular-nums">{servings}</span>
              </p>
              <DialogPrimitive.Title className="font-display truncate text-lg font-medium tracking-tight md:text-xl">
                {title}
              </DialogPrimitive.Title>
            </div>
            <WakeLockBadge status={wakeLock} />
            {ingredientCount > 0 && (
              <button
                type="button"
                onClick={() => setShowIngredients((value) => !value)}
                aria-expanded={showIngredients}
                aria-controls={ingredientsId}
                className={cn(
                  roundButton,
                  "h-10 gap-2 px-4 text-sm font-medium lg:hidden",
                  showIngredients
                    ? "bg-foreground text-background"
                    : "bg-muted hover:bg-accent",
                )}
              >
                <ListChecks className="size-4" aria-hidden />
                <span className="tabular-nums">
                  {checked.size}/{ingredientCount}
                </span>
                <span className="sr-only">ingredients ready</span>
              </button>
            )}
            <DialogPrimitive.Close
              className={cn(roundButton, "bg-muted hover:bg-accent size-10")}
            >
              <X className="size-4" aria-hidden />
              <span className="sr-only">Close cook mode</span>
            </DialogPrimitive.Close>
          </header>
          <DialogPrimitive.Description className="sr-only">
            One step at a time. Use the left and right arrow keys, or swipe, to
            move between steps. Durations in a step start a timer, and
            ingredients show how much is needed.
          </DialogPrimitive.Description>

          <nav aria-label="Steps" className="px-4 pt-5 md:px-8">
            <ol className="flex gap-1">
              {steps.map((_, index) => (
                <li key={index} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Step ${index + 1}`}
                    aria-current={index === step ? "step" : undefined}
                    className="group focus-visible:ring-ring/50 block w-full cursor-pointer rounded-full py-2 outline-none focus-visible:ring-[3px]"
                  >
                    <span
                      className={cn(
                        "block h-1 rounded-full motion-safe:transition-colors",
                        index <= step
                          ? "bg-primary"
                          : "bg-border group-hover:bg-muted-foreground/40",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <section
              aria-label="Current step"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
              className={cn(
                "flex min-h-0 touch-pan-y flex-col overflow-y-auto px-4 py-8 md:px-8 md:py-12 lg:px-16",
                showIngredients && "hidden lg:flex",
              )}
            >
              <div
                ref={stepRef}
                tabIndex={-1}
                aria-live="polite"
                aria-atomic
                className="my-auto max-w-4xl outline-none"
              >
                <p className="text-muted-foreground text-sm tabular-nums">
                  Step {step + 1} of {steps.length}
                </p>
                <p
                  key={step}
                  className={cn(
                    "font-display mt-4 text-3xl leading-[1.2] font-medium tracking-tight text-pretty md:text-5xl md:leading-[1.15]",
                    "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300",
                    direction === "forward"
                      ? "motion-safe:slide-in-from-right-6"
                      : "motion-safe:slide-in-from-left-6",
                  )}
                >
                  {steps[step] &&
                    segmentStep(steps[step].text, steps[step].mentions).map(
                      renderSegment,
                    )}
                </p>
                {step === lastStep && (
                  <p className="text-muted-foreground mt-8 flex items-center gap-2 text-lg">
                    <CircleCheck
                      className="text-primary motion-safe:animate-in motion-safe:zoom-in-50 size-6 motion-safe:duration-500"
                      aria-hidden
                    />
                    <span className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:fill-mode-backwards motion-safe:delay-200 motion-safe:duration-500">
                      Enjoy your meal!
                    </span>
                  </p>
                )}
              </div>
            </section>

            {ingredientCount > 0 && (
              <aside
                id={ingredientsId}
                aria-label="Ingredients"
                className={cn(
                  "min-h-0 overflow-y-auto border-t px-4 py-6 md:px-8 lg:block lg:border-t-0 lg:border-l lg:px-8 lg:py-12",
                  showIngredients ? "block" : "hidden",
                )}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-medium tracking-tight">
                    Ingredients
                  </h2>
                  <p className="text-muted-foreground text-sm tabular-nums">
                    {checked.size}/{ingredientCount}
                  </p>
                </div>
                {ingredientGroups.map((group, groupIndex) => (
                  <div key={groupIndex} className="mt-6">
                    {group.title && (
                      <h3 className="text-muted-foreground mb-2 text-sm font-medium">
                        {group.title}
                      </h3>
                    )}
                    <ul className="divide-y">
                      {group.items.map((item, itemIndex) => {
                        const key = `${groupIndex}-${itemIndex}`;
                        const id = `${ingredientsId}-${key}`;
                        const isChecked = checked.has(key);
                        return (
                          <li key={key}>
                            <label
                              htmlFor={id}
                              className="flex cursor-pointer items-start gap-3 py-3"
                            >
                              <Checkbox
                                id={id}
                                checked={isChecked}
                                onCheckedChange={() => toggleIngredient(key)}
                                className="data-[state=checked]:motion-safe:animate-check-pop [&_path]:motion-safe:animate-check-draw mt-1 size-5 rounded-md motion-safe:transition-colors"
                              />
                              <span
                                className={cn(
                                  "text-lg leading-snug motion-safe:transition-colors motion-safe:duration-300",
                                  isChecked && "text-muted-foreground",
                                )}
                              >
                                {/* inline so the strike is drawn on every wrapped line */}
                                <span
                                  className={cn(
                                    "bg-[linear-gradient(currentColor,currentColor)] box-decoration-clone bg-size-[0%_2px] bg-position-[0_55%] bg-no-repeat motion-safe:transition-[background-size] motion-safe:duration-300",
                                    isChecked && "bg-size-[100%_2px]",
                                  )}
                                >
                                  {convertIngredient(
                                    scaleIngredient(item, factor),
                                    units,
                                  )}
                                </span>
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </aside>
            )}
          </div>

          {timers.length > 0 && (
            <section aria-label="Timers" className="border-t px-4 py-3 md:px-8">
              <ul className="flex gap-2 overflow-x-auto">
                {timers.map((timer) => (
                  <li
                    key={timer.id}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full py-1 pr-1 pl-4",
                      timer.done
                        ? "bg-primary text-primary-foreground motion-safe:animate-wiggle"
                        : "bg-muted",
                    )}
                  >
                    {timer.done ? (
                      <Check className="size-4" aria-hidden />
                    ) : (
                      <Timer
                        className="text-muted-foreground size-4"
                        aria-hidden
                      />
                    )}
                    <span className="ml-1 text-base font-medium tabular-nums">
                      {timer.done
                        ? "Done"
                        : formatCountdown(timer.remainingSeconds)}
                    </span>
                    <span
                      className={cn(
                        "mr-1 ml-2 max-w-48 truncate text-sm",
                        !timer.done && "text-muted-foreground",
                      )}
                    >
                      {timer.label}
                    </span>
                    {!timer.done && (
                      <button
                        type="button"
                        onClick={() => toggle(timer.id)}
                        className={cn(roundButton, "hover:bg-accent size-9")}
                        aria-label={`${timer.endsAt === null ? "Resume" : "Pause"} timer, ${timer.label}`}
                      >
                        {timer.endsAt === null ? (
                          <Play className="size-4" aria-hidden />
                        ) : (
                          <Pause className="size-4" aria-hidden />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(timer.id)}
                      className={cn(
                        roundButton,
                        "size-9",
                        timer.done ? "hover:bg-white/15" : "hover:bg-accent",
                      )}
                      aria-label={`${timer.done ? "Dismiss" : "Cancel"} timer, ${timer.label}`}
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className="flex items-center gap-3 border-t px-4 py-4 md:px-8">
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              disabled={step === 0}
              className={cn(
                roundButton,
                "bg-muted hover:bg-accent h-12 gap-2 px-5 text-[0.9375rem] font-medium",
              )}
            >
              <ArrowLeft className="size-4" aria-hidden />
              Previous
            </button>
            <p
              className="text-muted-foreground mx-auto hidden text-sm md:block"
              aria-hidden
            >
              Use <kbd className={kbdClassName}>←</kbd>{" "}
              <kbd className={kbdClassName}>→</kbd> to move between steps
            </p>
            {step < lastStep ? (
              <button
                type="button"
                onClick={() => goTo(step + 1)}
                className={primaryButton}
              >
                Next step
                <ArrowRight className="size-4" aria-hidden />
              </button>
            ) : (
              <DialogPrimitive.Close className={primaryButton}>
                <Check className="size-4" aria-hidden />
                Finish
              </DialogPrimitive.Close>
            )}
          </footer>

          {/* One node per timer, so timers sharing a label are each announced */}
          <div role="alert" aria-atomic={false} className="sr-only">
            {timers.map(
              (timer) =>
                timer.done && <p key={timer.id}>Timer done: {timer.label}</p>,
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

const WakeLockBadge = ({
  status,
}: {
  status: ReturnType<typeof useWakeLock>;
}) => {
  if (status === "pending") return null;
  const isActive = status === "active";
  const Icon = isActive ? Sun : SunDim;

  return (
    <p
      className="text-muted-foreground flex items-center gap-1.5 text-sm"
      title={
        isActive
          ? undefined
          : "Your browser can't keep the screen on. Check your display sleep setting."
      }
    >
      <Icon className="size-4" aria-hidden />
      <span className="sr-only sm:not-sr-only">
        {isActive ? "Screen stays on" : "Screen may sleep"}
      </span>
    </p>
  );
};
