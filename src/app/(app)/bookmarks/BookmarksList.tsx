"use client";

import { Bookmark, WifiOff } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

import {
  EmptyState,
  PageHeading,
  RecipeCard,
  RecipeGridSkeleton,
} from "@/components/app";
import { Path } from "@/config/paths";
import { cachePagesForOffline } from "@/lib/pwa";
import { api } from "@/trpc/react";

const recipeGridClassName =
  "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

export function BookmarksList() {
  const { data: session, status } = useSession();
  const {
    data: bookmarkedRecipes,
    isLoading,
    isError,
  } = api.authenticated.recipe.getBookmarkedRecipes.useQuery(undefined, {
    enabled: !!session,
  });

  // Keep saved recipes readable offline, even ones not opened on this device
  useEffect(() => {
    if (!bookmarkedRecipes?.length) return;
    cachePagesForOffline(
      bookmarkedRecipes.map((recipe) => `${Path.RECIPE}/${recipe.slug}`),
    ).catch(() => undefined);
  }, [bookmarkedRecipes]);

  const renderContent = () => {
    if (status === "loading" || isLoading) {
      return <RecipeGridSkeleton className={recipeGridClassName} />;
    }

    if (!session) {
      return (
        <EmptyState
          icon={Bookmark}
          title="Sign in to see your saved recipes"
          description="Bookmark recipes as you browse and they'll be waiting for you here."
          action={{ label: "Sign in", href: Path.LOGIN }}
        />
      );
    }

    if (isError && !bookmarkedRecipes) {
      return (
        <EmptyState
          icon={WifiOff}
          title="Can't load your saved recipes"
          description="You might be offline. Saved recipes you've opened on this device are still available."
          action={{ label: "See offline recipes", href: "/offline" }}
        />
      );
    }

    if (!bookmarkedRecipes?.length) {
      return (
        <EmptyState
          icon={Bookmark}
          title="No saved recipes yet"
          description="Tap the bookmark on anything that looks tasty and it will wait for you here."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      );
    }

    return (
      <div className={recipeGridClassName}>
        {bookmarkedRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full">
      <PageHeading
        title="Saved recipes"
        description="Everything you've bookmarked, ready for your next shop."
      />
      {renderContent()}
    </div>
  );
}
