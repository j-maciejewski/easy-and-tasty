"use client";

import { LoaderCircle, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";

import { Input } from "@/components/ui";
import { useSearchTracking } from "@/hooks";
import { api } from "@/trpc/react";
import { getSearchPath, MIN_SEARCH_LENGTH } from "@/utils";

export const Searchbar = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedValue, setDebouncedValue] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(query), 300);
    return () => clearTimeout(handler);
  }, [query]);

  const handleSubmit = (evt: FormEvent) => {
    evt.preventDefault();
    if (query.trim().length >= MIN_SEARCH_LENGTH) {
      router.push(getSearchPath(query));
    }
  };
  const q = debouncedValue.trim();
  const { data, error, isLoading } =
    api.public.recipe.getRecipesByQuery.useQuery(q, {
      enabled: q.length >= MIN_SEARCH_LENGTH,
    });

  useSearchTracking(q, data?.length);

  const renderResults = () => {
    if (isLoading || query !== debouncedValue) {
      return (
        <LoaderCircle className="text-muted-foreground mx-auto my-3 animate-spin" />
      );
    }

    if (data !== undefined && data.length === 0) {
      return (
        <div className="text-muted-foreground px-4 py-3 text-sm">
          No recipes match that. Check the spelling or try one ingredient, like
          "chicken".
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-destructive px-4 py-3 text-sm">
          Search isn't available right now. Try again in a moment.
        </div>
      );
    }

    return (
      <>
        {data?.map((recipe) => (
          <Link
            key={recipe.id}
            href={`/recipe/${recipe.slug}`}
            className="hover:bg-accent focus-visible:bg-accent block rounded-xl px-3 py-2.5 text-sm"
          >
            {recipe.title}
          </Link>
        ))}
        <div className="mt-1 border-t pt-1">
          <Link
            href={getSearchPath(q)}
            className="text-primary hover:bg-accent focus-visible:bg-accent block rounded-xl px-3 py-2.5 text-sm font-medium"
          >
            See all results for "{q}"
          </Link>
        </div>
      </>
    );
  };

  return (
    // The slot keeps the header layout fixed; the form widens leftwards over the nav's free space.
    <div className="relative h-10 w-60 xl:w-72">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="absolute top-0 right-0 w-full focus-within:w-[calc(100%+3rem)] motion-safe:transition-[width] motion-safe:duration-200"
      >
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
        <Input
          type="search"
          aria-label="Search recipes"
          placeholder="Search recipes"
          className="peer/input bg-muted focus-visible:border-ring focus-visible:bg-card focus-visible:ring-primary/30 h-10 w-full rounded-full border-transparent pl-10 shadow-none transition-colors duration-150"
          value={query}
          onChange={(evt) => setQuery(evt.target.value)}
        />
        {query.trim().length >= MIN_SEARCH_LENGTH && (
          <div className="absolute top-full right-0 z-50 hidden w-80 peer-focus/input:block hover:block">
            <div className="bg-popover mt-2 max-h-80 overflow-auto rounded-2xl border p-1.5 shadow-lg">
              {renderResults()}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
