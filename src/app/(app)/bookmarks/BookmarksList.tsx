"use client";

import { useQuery } from "@tanstack/react-query";
import { Bookmark, FolderPlus, WifiOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  EmptyState,
  LazyCollectionPicker,
  PageHeading,
  preloadCollectionPicker,
  RecipeCard,
  RecipeGridSkeleton,
} from "@/components/app";
import { Button, Skeleton } from "@/components/ui";
import { Path } from "@/config/paths";
import { useSession } from "@/hooks";
import { cachePagesForOffline } from "@/lib/pwa";
import { type RouterOutputs, useTRPC } from "@/trpc/react";

import { CollectionsBar } from "./CollectionsBar";

type CollectionItem =
  RouterOutputs["authenticated"]["collection"]["list"][number];

const recipeGridClassName =
  "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

export function BookmarksList() {
  const api = useTRPC();
  const { data: session, status } = useSession();
  const {
    data: bookmarkedRecipes,
    isLoading,
    isError,
  } = useQuery(
    api.authenticated.recipe.getBookmarkedRecipes.queryOptions(undefined, {
      enabled: !!session,
    }),
  );

  const { data: collections, isError: collectionsFailed } = useQuery(
    api.authenticated.collection.list.queryOptions(undefined, {
      enabled: !!session,
    }),
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pickerRecipeId, setPickerRecipeId] = useState<number | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerOpenerRef = useRef<HTMLButtonElement>(null);
  const allButtonRef = useRef<HTMLButtonElement>(null);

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

    if (!bookmarkedRecipes?.length && !collections?.length) {
      return (
        <EmptyState
          icon={Bookmark}
          title="No saved recipes yet"
          description="Tap the bookmark on anything that looks tasty and it will wait for you here. Then sort your finds into collections, such as Weeknight or Christmas."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      );
    }

    const saved = bookmarkedRecipes ?? [];
    const inCollection = (recipeIds: number[]) =>
      saved.filter((recipe) => recipeIds.includes(recipe.id));
    const selected = collections?.find(({ id }) => id === selectedId);
    const recipes = selected ? inCollection(selected.recipeIds) : saved;
    // Saved recipes that were unpublished aren't listed, so they don't count either
    const withCount = ({ id, name, recipeIds }: CollectionItem) => ({
      id,
      name,
      count: inCollection(recipeIds).length,
    });

    return (
      <>
        {collections ? (
          <CollectionsBar
            collections={collections.map(withCount)}
            selected={selected && withCount(selected)}
            savedCount={saved.length}
            onSelect={setSelectedId}
            allButtonRef={allButtonRef}
          />
        ) : collectionsFailed ? (
          <p role="alert" className="text-muted-foreground mb-8">
            Your collections couldn't be loaded.
          </p>
        ) : (
          <Skeleton className="mb-8 h-10 w-60 rounded-full" />
        )}
        {recipes.length ? (
          <div className={recipeGridClassName}>
            {recipes.map((recipe) => (
              <div key={recipe.id} className="relative">
                <RecipeCard recipe={recipe} />
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="bg-background/85 hover:bg-background dark:hover:bg-background absolute top-3 right-3 rounded-full shadow-sm backdrop-blur-sm"
                  aria-label={`Collections for ${recipe.title}`}
                  aria-haspopup="dialog"
                  onPointerEnter={preloadCollectionPicker}
                  onFocus={preloadCollectionPicker}
                  onTouchStart={preloadCollectionPicker}
                  onClick={(event) => {
                    pickerOpenerRef.current = event.currentTarget;
                    setPickerRecipeId(recipe.id);
                    setIsPickerOpen(true);
                  }}
                >
                  <FolderPlus aria-hidden />
                </Button>
              </div>
            ))}
          </div>
        ) : selected && saved.length ? (
          <EmptyState
            icon={FolderPlus}
            title="Nothing in here yet"
            description="Go to All and tap the folder on a recipe to add it to this collection."
          />
        ) : (
          <EmptyState
            icon={Bookmark}
            title="No saved recipes yet"
            description="Save a recipe first, then add it to a collection."
            action={{ label: "Browse all recipes", href: "/all-recipes" }}
          />
        )}
        {/* Outside the cards: unticking the open collection removes the card */}
        {pickerRecipeId !== null && (
          <LazyCollectionPicker
            recipeId={pickerRecipeId}
            open={isPickerOpen}
            onOpenChange={setIsPickerOpen}
            returnFocus={() => {
              const opener = pickerOpenerRef.current;
              (opener?.isConnected ? opener : allButtonRef.current)?.focus();
            }}
          />
        )}
      </>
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
