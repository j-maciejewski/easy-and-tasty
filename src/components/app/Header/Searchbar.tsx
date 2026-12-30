"use client";

import { LoaderCircle, Search } from "lucide-react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";

import { Input } from "@/components/ui";
import { getSearchPath, MAX_SEARCH_LENGTH, MIN_SEARCH_LENGTH } from "@/utils";

import { LoadFailed } from "../LoadFailed";
import { SearchResultItem } from "./SearchResultItem";

// Loaded on focus so pages that don't query anything skip the tRPC client
const loadSuggestions = () =>
  import("./SearchSuggestions").then(
    (m) => m.SearchSuggestions,
    () => LoadFailed,
  );
const SearchSuggestions = dynamic(loadSuggestions, {
  ssr: false,
  loading: () => (
    <LoaderCircle className="text-muted-foreground mx-auto my-3 animate-spin" />
  ),
});

// The panel stays open while focus is inside it, so a followed link has to let go too
const releaseFocus = () => {
  if (document.activeElement instanceof HTMLElement)
    document.activeElement.blur();
};

export const Searchbar = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (evt: SubmitEvent) => {
    evt.preventDefault();
    if (query.trim().length >= MIN_SEARCH_LENGTH) {
      router.push(getSearchPath(query));
      releaseFocus();
    }
  };

  return (
    // The slot keeps the header layout fixed; the form widens leftwards over the nav's free space.
    <div className="relative h-10 w-60 xl:w-72">
      <form
        role="search"
        onSubmit={handleSubmit}
        onKeyDown={(evt) => evt.key === "Escape" && releaseFocus()}
        className="group/search absolute top-0 right-0 w-full focus-within:w-[calc(100%+3rem)] motion-safe:transition-[width] motion-safe:duration-200"
      >
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
        <Input
          type="search"
          aria-label="Search recipes"
          placeholder="Search recipes"
          maxLength={MAX_SEARCH_LENGTH}
          className="bg-muted focus-visible:border-ring focus-visible:bg-card focus-visible:ring-primary/30 h-10 w-full rounded-xl border-transparent pl-10 shadow-none transition-colors duration-150"
          value={query}
          onFocus={() => void loadSuggestions()}
          onChange={(evt) => setQuery(evt.target.value)}
        />
        {query.trim().length >= MIN_SEARCH_LENGTH && (
          <div className="absolute top-full right-0 z-50 hidden w-80 group-focus-within/search:block hover:block">
            <div className="bg-popover mt-2 max-h-[28rem] overflow-auto rounded-2xl border p-1.5 shadow-lg">
              {/* Imported here, not in the lazy chunk: it keeps next/image in the layout's shared chunk,
                  otherwise every page bundles (and link prefetching downloads) its own copy */}
              <SearchSuggestions
                query={query}
                ResultItem={SearchResultItem}
                onNavigate={releaseFocus}
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
