"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bookmark, BookmarkMinus } from "lucide-react";
import { useState } from "react";

import { toast } from "@/components/app/toast";
import { AuthDialogContent } from "@/components/auth_forms";
import {
  Button,
  Dialog,
  DialogTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { useSession } from "@/hooks";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/react";

import { CollectionButton } from "./Collections/CollectionButton";
import { StarBurst } from "./StarBurst";

export const BookmarkButton = ({
  recipeId,
  className,
}: {
  recipeId: number;
  className?: string;
}) => {
  const api = useTRPC();
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();
  // Only bumped by a click, so a bookmark loading in doesn't set off the burst
  const [burstCount, setBurstCount] = useState(0);

  const { data: isBookmarked = false } = useQuery(
    api.authenticated.recipe.isRecipeBookmarked.queryOptions(recipeId, {
      enabled: !!session,
    }),
  );

  // Bookmark and unbookmark mutations for the same recipe share a scope, so
  // React Query runs their requests one at a time in click order. The UI
  // still flips instantly (onMutate runs before the queued request), which
  // lets users toggle quickly without racing requests against each other.
  const scopeId = `bookmark-recipe-${recipeId}`;

  const optimisticHandlers = (
    nextValue: boolean,
    successMessage: string,
    errorMessage: string,
  ) => ({
    scope: { id: scopeId },
    onSuccess: () => {
      toast.success(successMessage, {
        id: scopeId,
        icon: nextValue ? (
          <Bookmark className="size-4 fill-current" />
        ) : (
          <BookmarkMinus className="size-4" />
        ),
      });
    },
    onMutate: async () => {
      await queryClient.cancelQueries(
        api.authenticated.recipe.isRecipeBookmarked.queryFilter(recipeId),
      );
      const previous = queryClient.getQueryData(
        api.authenticated.recipe.isRecipeBookmarked.queryKey(recipeId),
      );
      queryClient.setQueryData(
        api.authenticated.recipe.isRecipeBookmarked.queryKey(recipeId),
        nextValue,
      );
      return { previous };
    },
    onError: (
      error: { message: string },
      _recipeId: number,
      context: { previous: boolean | undefined } | undefined,
    ) => {
      queryClient.setQueryData(
        api.authenticated.recipe.isRecipeBookmarked.queryKey(recipeId),
        context?.previous,
      );
      toast.error(error.message || errorMessage, { id: scopeId });
    },
    onSettled: async () => {
      // Only refetch once the last queued toggle has finished, so an
      // intermediate refetch can't overwrite a newer optimistic value.
      const pending = queryClient.isMutating({
        predicate: (mutation) => mutation.options.scope?.id === scopeId,
      });
      if (pending > 1) return;

      await Promise.all([
        queryClient.invalidateQueries(
          api.authenticated.recipe.isRecipeBookmarked.queryFilter(recipeId),
        ),
        queryClient.invalidateQueries(
          api.authenticated.recipe.getBookmarkedRecipes.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.authenticated.collection.list.queryFilter(),
        ),
      ]);
    },
  });

  const bookmarkRecipe = useMutation(
    api.authenticated.recipe.bookmarkRecipe.mutationOptions(
      optimisticHandlers(true, "Recipe saved", "Failed to bookmark recipe"),
    ),
  );

  const unbookmarkRecipe = useMutation(
    api.authenticated.recipe.unbookmarkRecipe.mutationOptions(
      optimisticHandlers(
        false,
        "Bookmark removed",
        "Failed to remove bookmark",
      ),
    ),
  );

  const handleBookmarkToggle = () => {
    // Read from the cache rather than the render value so a second click
    // before re-render still toggles from the latest optimistic state.
    const current =
      queryClient.getQueryData(
        api.authenticated.recipe.isRecipeBookmarked.queryKey(recipeId),
      ) ?? false;

    if (current) {
      unbookmarkRecipe.mutate(recipeId);
    } else {
      setBurstCount((count) => count + 1);
      bookmarkRecipe.mutate(recipeId);
    }
  };

  const icon = (
    <Bookmark
      // Remount on toggle so the pop replays each time.
      key={String(isBookmarked)}
      className={cn(
        "absolute size-4",
        isBookmarked &&
          "motion-safe:animate-in motion-safe:zoom-in-50 fill-current motion-safe:duration-300",
      )}
    />
  );

  if (!session) {
    return (
      <Dialog>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                className={cn("size-6 disabled:opacity-100", className)}
                // Until the session is known, a signed-in reader would get the login dialog
                disabled={status === "loading"}
                aria-label="Sign in to bookmark recipe"
              >
                {icon}
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent>Sign in to bookmark</TooltipContent>
        </Tooltip>
        <AuthDialogContent
          title="Sign in to bookmark this recipe"
          notice="Log in or create an account to save recipes to your bookmarks."
        />
      </Dialog>
    );
  }

  const label = isBookmarked ? "Remove recipe bookmark" : "Bookmark recipe";

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            className={cn("relative size-6", className)}
            onClick={handleBookmarkToggle}
            aria-pressed={isBookmarked}
            aria-label={label}
          >
            {icon}
            {isBookmarked && burstCount > 0 && <StarBurst key={burstCount} />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
      {/* The server only accepts saved recipes, so wait for the save */}
      {isBookmarked && !bookmarkRecipe.isPending && (
        <CollectionButton recipeId={recipeId} className={className} />
      )}
    </>
  );
};
