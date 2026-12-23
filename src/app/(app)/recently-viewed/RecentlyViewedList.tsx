"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { History, WifiOff } from "lucide-react";

import {
  EmptyState,
  PageHeading,
  RecipeCard,
  RecipeGridSkeleton,
} from "@/components/app";
import { toast } from "@/components/app/toast";
import { Button } from "@/components/ui";
import { Path } from "@/config/paths";
import { useSession } from "@/hooks";
import { useTRPC } from "@/trpc/react";

const recipeGridClassName =
  "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

export function RecentlyViewedList() {
  const api = useTRPC();
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();
  const {
    data: recentRecipes,
    isLoading,
    isError,
  } = useQuery(
    api.authenticated.recipe.getRecentlyViewed.queryOptions(undefined, {
      enabled: !!session,
    }),
  );
  const clearHistory = useMutation(
    api.authenticated.recipe.clearViewHistory.mutationOptions({
      onSuccess: () =>
        queryClient.invalidateQueries(
          api.authenticated.recipe.getRecentlyViewed.pathFilter(),
        ),
      onError: () => toast.error("Couldn't clear your history. Try again."),
    }),
  );

  const renderContent = () => {
    if (status === "loading" || isLoading) {
      return <RecipeGridSkeleton className={recipeGridClassName} />;
    }

    if (!session) {
      return (
        <EmptyState
          icon={History}
          title="Sign in to see your recently viewed recipes"
          description="Recipes you open while signed in will show up here."
          action={{ label: "Sign in", href: Path.LOGIN }}
        />
      );
    }

    if (isError && !recentRecipes) {
      return (
        <EmptyState
          icon={WifiOff}
          title="Can't load your recently viewed recipes"
          description="You might be offline. Recipes you've opened on this device are still available."
          action={{ label: "See offline recipes", href: "/offline" }}
        />
      );
    }

    if (!recentRecipes?.length) {
      return (
        <EmptyState
          icon={History}
          title="No recipes viewed yet"
          description="Open any recipe and it will turn up here, so you can find your way back to it."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      );
    }

    return (
      <>
        <div className={recipeGridClassName}>
          {recentRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button
            variant="outline"
            disabled={clearHistory.isPending}
            onClick={() => clearHistory.mutate()}
          >
            Clear history
          </Button>
        </div>
      </>
    );
  };

  return (
    <div className="w-full">
      <PageHeading
        title="Recently viewed"
        description="Recipes you've opened lately, so you can pick up where you left off."
      />
      {renderContent()}
    </div>
  );
}
