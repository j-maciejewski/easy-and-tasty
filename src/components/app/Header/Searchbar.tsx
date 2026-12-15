"use client";

import { LoaderCircle, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChangeEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Input } from "@/components/ui/input";
import { useSearchTracking } from "@/hooks/useSearchTracking";
import { api } from "@/trpc/react";
import { getSearchPath, MIN_SEARCH_LENGTH } from "@/utils/searchQuery";

export const Searchbar = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedValue, setDebouncedValue] = useState<string>(query);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(query);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  const handleChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setQuery(evt.target.value);
  };

  const handleSubmit = (evt: FormEvent) => {
    evt.preventDefault();
    if (query.trim().length >= MIN_SEARCH_LENGTH) {
      router.push(getSearchPath(query));
    }
  };
  const { data, error, isLoading } =
    api.public.recipe.getRecipesByQuery.useQuery(debouncedValue, {
      enabled: debouncedValue.length >= MIN_SEARCH_LENGTH,
    });

  useSearchTracking(debouncedValue, data?.length);

  const SearchResults = useMemo(() => {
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
            href={getSearchPath(debouncedValue)}
            className="text-primary hover:bg-accent focus-visible:bg-accent block rounded-xl px-3 py-2.5 text-sm font-medium"
          >
            See all results for "{debouncedValue.trim()}"
          </Link>
        </div>
      </>
    );
  }, [isLoading, data, error, query, debouncedValue]);

  return (
    <form role="search" onSubmit={handleSubmit} className="relative">
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
      <Input
        type="search"
        aria-label="Search recipes"
        placeholder="Search recipes"
        className="peer/input bg-muted focus-visible:border-ring focus-visible:bg-card focus-visible:ring-primary/30 h-10 w-60 rounded-full border-transparent pl-10 shadow-none transition-colors duration-150 xl:w-72"
        value={query}
        onChange={handleChange}
      />
      {query.length >= MIN_SEARCH_LENGTH && (
        <div className="absolute top-full right-0 z-50 hidden w-80 peer-focus/input:block hover:block">
          <div className="bg-popover mt-2 max-h-80 overflow-auto rounded-2xl border p-1.5 shadow-lg">
            {SearchResults}
          </div>
        </div>
      )}
    </form>
  );
};
