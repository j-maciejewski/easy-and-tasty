"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { type KeyboardEvent, useId, useRef, useState } from "react";

import { toast } from "@/components/app/toast";
import { AuthDialogContent } from "@/components/auth_forms";
import { Button, Dialog, DialogTrigger } from "@/components/ui";
import { useSession } from "@/hooks";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/react";

import { StarBurst } from "./StarBurst";

const STARS = [1, 2, 3, 4, 5] as const;

interface RateRecipeProps {
  recipeId: number;
  className?: string;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <Star
    className={cn(
      "h-6 w-6 transition-colors",
      filled
        ? "fill-saffron text-saffron motion-safe:animate-in motion-safe:zoom-in-75"
        : "text-muted-foreground/50",
    )}
  />
);

const StarRow = () => (
  <div className="flex items-center" aria-hidden>
    {STARS.map((star) => (
      <span key={star} className="flex h-8 w-8 items-center justify-center">
        <StarIcon filled={false} />
      </span>
    ))}
  </div>
);

export const RateRecipe = ({ recipeId, className }: RateRecipeProps) => {
  const api = useTRPC();
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";
  const [previewStar, setPreviewStar] = useState<number | null>(null);
  const [burstCount, setBurstCount] = useState(0);
  const starRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const headingId = useId();
  const router = useRouter();

  const { data: userRating = null } = useQuery(
    api.authenticated.recipe.getUserRating.queryOptions(recipeId, {
      enabled: isAuthenticated,
    }),
  );

  const queryClient = useQueryClient();

  const { getUserRating } = api.authenticated.recipe;
  const userRatingKey = getUserRating.queryKey(recipeId);

  const applyOptimistic = async (score: number | null) => {
    await queryClient.cancelQueries(getUserRating.queryFilter(recipeId));
    const previous = queryClient.getQueryData(userRatingKey);
    queryClient.setQueryData(userRatingKey, score);
    return { previous };
  };

  const handlers = (successMessage: string, errorMessage: string) => ({
    onSuccess: () => {
      toast.success(successMessage, {
        icon: <Star className="fill-saffron text-saffron size-4" />,
      });
    },
    onError: (
      error: { message: string },
      _input: unknown,
      context: { previous?: number | null } | undefined,
    ) => {
      if (context)
        queryClient.setQueryData(userRatingKey, context.previous ?? null);
      toast.error(error.message || errorMessage);
    },
    onSettled: () => {
      void queryClient.invalidateQueries(getUserRating.queryFilter(recipeId));
      // Recipe listings/details expose the aggregate rating
      void queryClient.invalidateQueries(api.public.recipe.pathFilter());
      // The average/count on the detail page are server-rendered, so client cache invalidation alone
      // leaves them stale; the mutation has already expired the recipe's cache tag by now.
      router.refresh();
    },
  });

  const rateRecipe = useMutation(
    api.authenticated.recipe.rateRecipe.mutationOptions({
      onMutate: ({ score }) => applyOptimistic(score),
      ...handlers("Rating saved", "Failed to submit rating"),
    }),
  );

  const unrateRecipe = useMutation(
    api.authenticated.recipe.unrateRecipe.mutationOptions({
      onMutate: () => applyOptimistic(null),
      ...handlers("Rating removed", "Failed to remove rating"),
    }),
  );

  const handleRating = (score: number) => {
    if (userRating === score) {
      // Selecting the current rating again removes it; drop the preview so
      // the cleared state is visible straight away
      setPreviewStar(null);
      unrateRecipe.mutate(recipeId);
    } else {
      if (score === STARS.length) setBurstCount((count) => count + 1);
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
    "bg-muted mt-10 flex flex-col gap-2 rounded-2xl p-5",
    className,
  );
  const heading = (
    <p id={headingId} className="font-display text-lg font-medium">
      Cooked it? Rate it
    </p>
  );

  if (status === "loading") {
    return (
      <div className={wrapperClassName}>
        {heading}
        <StarRow />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className={wrapperClassName}>
        {heading}
        <div className="flex flex-wrap items-center gap-3">
          <StarRow />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Sign in to rate
              </Button>
            </DialogTrigger>
            <AuthDialogContent
              title="Sign in to rate this recipe"
              notice="Log in or create an account to rate recipes."
            />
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
              className="relative h-8 w-8 p-0 hover:bg-transparent motion-safe:hover:scale-110"
              onMouseEnter={() => setPreviewStar(star)}
              onFocus={() => setPreviewStar(star)}
              onBlur={() => setPreviewStar(null)}
              onKeyDown={(event) => handleKeyDown(event, star)}
              onClick={() => handleRating(star)}
            >
              <StarIcon filled={star <= displayRating} />
              {star === STARS.length && burstCount > 0 && (
                <StarBurst key={burstCount} />
              )}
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
