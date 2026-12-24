"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useRecipeSuggestions } from "@/hooks";
import { TRPCReactProvider } from "@/trpc/react";
import { getSearchPath } from "@/utils";

import { HiddenRecipesLine } from "../AvoidedIngredients/HiddenRecipesLine";
import type { SearchResultItem } from "./SearchResultItem";

interface SearchSuggestionsProps {
  query: string;
  ResultItem: typeof SearchResultItem;
}

// The panel stays open while focus is inside it, so a followed link has to let go
const releaseFocus = () => {
  if (document.activeElement instanceof HTMLElement)
    document.activeElement.blur();
};

const Suggestions = ({ query, ResultItem }: SearchSuggestionsProps) => {
  const [debouncedValue, setDebouncedValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(query), 300);
    return () => clearTimeout(handler);
  }, [query]);

  const q = debouncedValue.trim();
  const { data, error, isLoading } = useRecipeSuggestions(q);

  if (isLoading || query !== debouncedValue) {
    return (
      <LoaderCircle className="text-muted-foreground mx-auto my-3 animate-spin" />
    );
  }

  if (data !== undefined && data.length === 0) {
    return (
      <div role="status" className="text-muted-foreground px-4 py-3 text-sm">
        No recipes match that. Check the spelling or try one ingredient, like
        "chicken".
        <HiddenRecipesLine />
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="text-destructive px-4 py-3 text-sm">
        Search isn't available right now. Try again in a moment.
      </div>
    );
  }

  return (
    <>
      <HiddenRecipesLine className="px-3" />
      {data?.map((recipe) => (
        <ResultItem
          key={recipe.id}
          recipe={recipe}
          query={q}
          compact
          onClick={releaseFocus}
        />
      ))}
      <div className="mt-1 border-t pt-1">
        <Link
          href={getSearchPath(q)}
          onClick={releaseFocus}
          className="text-primary hover:bg-accent focus-visible:bg-accent block rounded-xl px-3 py-2.5 text-sm font-medium"
        >
          See all results for "{q}"
        </Link>
      </div>
    </>
  );
};

export const SearchSuggestions = (props: SearchSuggestionsProps) => (
  <TRPCReactProvider>
    <Suggestions {...props} />
  </TRPCReactProvider>
);
