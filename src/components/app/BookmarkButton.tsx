"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Bookmark } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

interface BookmarkButtonProps {
  recipeId: number;
  className?: string;
}

export const BookmarkButton = ({
  recipeId,
  className,
}: BookmarkButtonProps) => {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const utils = api.useUtils();

  const { data: isBookmarked = false } =
    api.authenticated.recipe.isRecipeBookmarked.useQuery(recipeId, {
      enabled: !!session,
    });

  // Bookmark and unbookmark mutations for the same recipe share a scope, so
  // React Query runs their requests one at a time in click order. The UI
  // still flips instantly (onMutate runs before the queued request), which
  // lets users toggle quickly without racing requests against each other.
  const scopeId = `bookmark-recipe-${recipeId}`;

  const optimisticHandlers = (nextValue: boolean, errorMessage: string) => ({
    scope: { id: scopeId },
    onMutate: async () => {
      await utils.authenticated.recipe.isRecipeBookmarked.cancel(recipeId);
      const previous =
        utils.authenticated.recipe.isRecipeBookmarked.getData(recipeId);
      utils.authenticated.recipe.isRecipeBookmarked.setData(
        recipeId,
        nextValue,
      );
      return { previous };
    },
    onError: (
      error: { message: string },
      _recipeId: number,
      context: { previous: boolean | undefined } | undefined,
    ) => {
      utils.authenticated.recipe.isRecipeBookmarked.setData(
        recipeId,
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
        utils.authenticated.recipe.isRecipeBookmarked.invalidate(recipeId),
        utils.authenticated.recipe.getBookmarkedRecipes.invalidate(),
      ]);
    },
  });

  const bookmarkRecipe = api.authenticated.recipe.bookmarkRecipe.useMutation({
    ...optimisticHandlers(true, "Failed to bookmark recipe"),
    onSuccess: () => {
      toast.success("Recipe bookmarked!", { id: scopeId });
    },
  });

  const unbookmarkRecipe =
    api.authenticated.recipe.unbookmarkRecipe.useMutation({
      ...optimisticHandlers(false, "Failed to remove bookmark"),
      onSuccess: () => {
        toast.success("Bookmark removed", { id: scopeId });
      },
    });

  const handleBookmarkToggle = () => {
    if (!session) {
      toast.error("Please sign in to bookmark recipes");
      return;
    }

    // Read from the cache rather than the render value so a second click
    // before re-render still toggles from the latest optimistic state.
    const current =
      utils.authenticated.recipe.isRecipeBookmarked.getData(recipeId) ?? false;

    if (current) {
      unbookmarkRecipe.mutate(recipeId);
    } else {
      bookmarkRecipe.mutate(recipeId);
    }
  };

  const label = session
    ? isBookmarked
      ? "Remove recipe bookmark"
      : "Bookmark recipe"
    : "Sign in to bookmark recipe";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          className={cn("size-6", className)}
          onClick={handleBookmarkToggle}
          aria-pressed={session ? isBookmarked : undefined}
          aria-label={label}
        >
          <Bookmark
            className={cn("absolute size-4", isBookmarked && "fill-current")}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {session
          ? isBookmarked
            ? "Remove recipe bookmark"
            : "Bookmark recipe"
          : "Sign in to bookmark"}
      </TooltipContent>
    </Tooltip>
  );
};
