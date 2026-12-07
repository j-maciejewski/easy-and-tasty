"use client";

import { Star } from "lucide-react";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { VisuallyHidden } from "radix-ui";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

// Auth forms are only needed once a signed-out visitor opens the dialog
const AuthModal = dynamic(
  () => import("@/components/auth_forms/AuthModal").then((m) => m.AuthModal),
  { ssr: false, loading: () => <div className="h-96 w-[22rem]" /> },
);

const STARS = [1, 2, 3, 4, 5] as const;

interface RateRecipeProps {
  recipeId: number;
  className?: string;
}

const StarRow = ({ rating }: { rating: number }) => (
  <div className="flex items-center" aria-hidden>
    {STARS.map((star) => (
      <span key={star} className="flex h-8 w-8 items-center justify-center">
        <Star
          className={cn(
            "h-6 w-6 transition-colors",
            star <= rating
              ? "fill-saffron text-saffron"
              : "text-muted-foreground/50",
          )}
        />
      </span>
    ))}
  </div>
);

export const RateRecipe = ({ recipeId, className }: RateRecipeProps) => {
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";
  const [previewStar, setPreviewStar] = useState<number | null>(null);
  const starRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const headingId = useId();

  const { data: userRating = null } =
    api.authenticated.recipe.getUserRating.useQuery(recipeId, {
      enabled: isAuthenticated,
    });

  const utils = api.useUtils();

  const applyOptimistic = async (score: number | null) => {
    await utils.authenticated.recipe.getUserRating.cancel(recipeId);
    const previous = utils.authenticated.recipe.getUserRating.getData(recipeId);
    utils.authenticated.recipe.getUserRating.setData(recipeId, score);
    return { previous };
  };

  const rollback = (context: { previous?: number | null } | undefined) => {
    if (context) {
      utils.authenticated.recipe.getUserRating.setData(
        recipeId,
        context.previous ?? null,
      );
    }
  };

  const refresh = () => {
    void utils.authenticated.recipe.getUserRating.invalidate(recipeId);
    // Recipe listings/details expose the aggregate rating
    void utils.public.recipe.invalidate();
  };

  const rateRecipe = api.authenticated.recipe.rateRecipe.useMutation({
    onMutate: ({ score }) => applyOptimistic(score),
    onSuccess: () => {
      toast.success("Rating submitted!");
    },
    onError: (error, _vars, context) => {
      rollback(context);
      toast.error(error.message || "Failed to submit rating");
    },
    onSettled: refresh,
  });

  const unrateRecipe = api.authenticated.recipe.unrateRecipe.useMutation({
    onMutate: () => applyOptimistic(null),
    onSuccess: () => {
      toast.success("Rating removed");
    },
    onError: (error, _vars, context) => {
      rollback(context);
      toast.error(error.message || "Failed to remove rating");
    },
    onSettled: refresh,
  });

  const handleRating = (score: number) => {
    if (userRating === score) {
      // Selecting the current rating again removes it; drop the preview so
      // the cleared state is visible straight away
      setPreviewStar(null);
      unrateRecipe.mutate(recipeId);
    } else {
      rateRecipe.mutate({ recipeId, score });
    }
  };

  const focusStar = (star: number) => {
    const clamped = Math.min(Math.max(star, 1), STARS.length);
    starRefs.current[clamped - 1]?.focus();
  };

  // Arrow keys move focus (and the preview) between stars; Enter/Space commits.
  // Committing on every arrow press would fire a mutation per keystroke.
  const handleKeyDown = (event: KeyboardEvent, star: number) => {
    const moves: Record<string, number> = {
      ArrowRight: star + 1,
      ArrowUp: star + 1,
      ArrowLeft: star - 1,
      ArrowDown: star - 1,
      Home: 1,
      End: STARS.length,
    };
    const target = moves[event.key];
    if (target !== undefined) {
      event.preventDefault();
      focusStar(target);
    }
  };

  const wrapperClassName = cn(
    "bg-card mt-10 flex flex-col gap-2 rounded-2xl p-5",
    className,
  );
  const heading = (
    <p id={headingId} className="font-display text-lg font-semibold">
      Cooked it? Rate it
    </p>
  );

  if (status === "loading") {
    return (
      <div className={wrapperClassName}>
        {heading}
        <StarRow rating={0} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className={wrapperClassName}>
        {heading}
        <div className="flex flex-wrap items-center gap-3">
          <StarRow rating={0} />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Sign in to rate
              </Button>
            </DialogTrigger>
            <DialogContent className="w-fit p-0 *:data-[slot=card]:border-none">
              <VisuallyHidden.Root>
                <DialogTitle>Sign in to rate this recipe</DialogTitle>
              </VisuallyHidden.Root>
              <AuthModal />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  const displayRating = previewStar ?? userRating ?? 0;
  // Roving tabindex: the checked star (or the first one) is the tab stop
  const tabStop = userRating ?? 1;

  return (
    <div className={wrapperClassName}>
      {heading}
      <div className="flex items-center gap-0">
        <div
          role="radiogroup"
          aria-labelledby={headingId}
          className="flex items-center"
          onMouseLeave={() => setPreviewStar(null)}
        >
          {STARS.map((star) => (
            <Button
              key={star}
              ref={(el) => {
                starRefs.current[star - 1] = el;
              }}
              role="radio"
              aria-checked={userRating === star}
              aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
              tabIndex={star === tabStop ? 0 : -1}
              variant="ghost"
              size="icon"
              className="h-8 w-8 p-0 hover:bg-transparent"
              onMouseEnter={() => setPreviewStar(star)}
              onFocus={() => setPreviewStar(star)}
              onBlur={() => setPreviewStar(null)}
              onKeyDown={(event) => handleKeyDown(event, star)}
              onClick={() => handleRating(star)}
            >
              <Star
                className={cn(
                  "h-6 w-6 transition-colors",
                  star <= displayRating
                    ? "fill-saffron text-saffron"
                    : "text-muted-foreground/50",
                )}
              />
            </Button>
          ))}
        </div>
        {userRating && (
          <span className="text-muted-foreground ml-2 text-sm">
            Your rating: {userRating}/5
          </span>
        )}
      </div>
    </div>
  );
};
