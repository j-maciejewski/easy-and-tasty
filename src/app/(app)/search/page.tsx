import { Search } from "lucide-react";
import { Metadata } from "next";
import Form from "next/form";
import { Suspense } from "react";

import {
  Breadcrumbs,
  EmptyState,
  NoFilteredRecipes,
  PageHeading,
  RecipeFilters,
} from "@/components/app";
import { Button, Input } from "@/components/ui";
import { APP_NAME } from "@/consts";
import { parseMetadata } from "@/lib/metadata";
import { TRPCReactProvider } from "@/trpc/react";
import {
  type RecipeFilters as Filters,
  getRecipeFilterParams,
  getSearchPath,
  hasRecipeFilters,
  MAX_SEARCH_LENGTH,
  MIN_SEARCH_LENGTH,
  SEARCH_PATH,
} from "@/utils";

import { getSearch, SEARCH_PAGE_SIZE } from "./data";
import { SearchResults } from "./SearchResults";

type SearchPageProps = PageProps<"/search">;

const pluralize = (count: number) =>
  count === 1 ? "1 recipe" : `${count} recipes`;

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { query, results } = await getSearch(searchParams);

  // Blank and empty result pages are thin content, and every misspelling
  // would be its own URL: keep them out of the index, but let crawlers follow
  // the links out.
  if (!results?.total) {
    return {
      ...parseMetadata(
        results ? `No results for "${query}"` : "Search recipes",
        `Search every recipe on ${APP_NAME} by name, ingredient or method.`,
        SEARCH_PATH,
      ),
      robots: { index: false, follow: true },
    };
  }

  return parseMetadata(
    `${query.charAt(0).toUpperCase()}${query.slice(1)} recipes`,
    `${pluralize(results.total)} matching "${query}" on ${APP_NAME}, best matches first.`,
    getSearchPath(query),
  );
}

// The query is request data, so the page streams it into a prerendered shell
// that shows the empty search form.
export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={<SearchLayout query="" />}>
      <SearchContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchContent({
  searchParams,
}: Pick<SearchPageProps, "searchParams">) {
  const { query, filters, results } = await getSearch(searchParams);

  const renderResults = () => {
    if (!query) {
      return (
        <EmptyState
          icon={Search}
          title="What are you hungry for?"
          description="Search by dish, ingredient or technique, like “lemon chicken” or “no-knead bread”."
        />
      );
    }

    if (!results) {
      return (
        <EmptyState
          icon={Search}
          title="Keep typing"
          description={`Searches need at least ${MIN_SEARCH_LENGTH} letters.`}
        />
      );
    }

    if (!results.total && !hasRecipeFilters(filters)) {
      return (
        <EmptyState
          icon={Search}
          title={`No recipes for “${query}”`}
          description="Try fewer words, check the spelling, or search for a single ingredient, like “chicken”. Or just wander through everything we have."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      );
    }

    return (
      <>
        <h2 className="sr-only">Recipes</h2>
        <RecipeFilters />
        <p className="text-muted-foreground mb-6 text-sm" aria-live="polite">
          {pluralize(results.total ?? 0)}
          {!!results.total && ", best matches first"}
        </p>
        {results.total ? (
          <TRPCReactProvider>
            <SearchResults
              // Remount on a new search so the infinite list starts from its own
              // first page
              key={JSON.stringify([query, filters])}
              query={query}
              filters={filters}
              pageSize={SEARCH_PAGE_SIZE}
              initialPage={results}
            />
          </TRPCReactProvider>
        ) : (
          <NoFilteredRecipes />
        )}
      </>
    );
  };

  return (
    <SearchLayout query={query} filters={filters}>
      {renderResults()}
    </SearchLayout>
  );
}

const SearchLayout = ({
  query,
  filters = {},
  children,
}: React.PropsWithChildren<{ query: string; filters?: Filters }>) => (
  <div className="w-full">
    <Breadcrumbs
      paths={[{ label: "Search", href: SEARCH_PATH, active: true }]}
    />
    <PageHeading title={query ? `Results for “${query}”` : "Search recipes"} />
    <Form
      action={SEARCH_PATH}
      role="search"
      className="mb-10 flex max-w-xl gap-2"
    >
      <div className="relative grow">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
        <Input
          key={query}
          type="search"
          name="q"
          defaultValue={query}
          maxLength={MAX_SEARCH_LENGTH}
          aria-label="Search recipes"
          placeholder="Search recipes"
          enterKeyHint="search"
          className="bg-muted focus-visible:bg-card h-11 rounded-xl border-transparent pl-10 shadow-none"
        />
      </div>
      {getRecipeFilterParams(filters).map(([name, value]) => (
        <input key={value} type="hidden" name={name} value={value} />
      ))}
      <Button type="submit" size="lg" className="h-11 rounded-xl px-6">
        Search
      </Button>
    </Form>
    {children}
  </div>
);
