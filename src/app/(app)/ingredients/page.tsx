import Link from "next/link";

import { Breadcrumbs, EmptyState, PageHeading } from "@/components/app";
import { getListedIngredients } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";

const title = "Ingredients";
const description = "Find a recipe for what you already have or feel like";

export const generateMetadata = () =>
  parseMetadata(title, description, "/ingredients");

export default async function () {
  const ingredients = await getListedIngredients();
  const letters = [...new Set(ingredients.map(({ name }) => name.charAt(0)))];

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: title, href: "/ingredients", active: true }]}
      />
      <PageHeading title={title} description={description} />
      {ingredients.length === 0 && (
        <EmptyState
          title="No ingredients here yet"
          description="Browse everything we have in the meantime."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      )}
      <div className="columns-2 gap-8 md:columns-3 lg:columns-4">
        {letters.map((letter) => (
          <section
            key={letter}
            aria-labelledby={`letter-${letter}`}
            className="mb-8 break-inside-avoid"
          >
            <h2
              id={`letter-${letter}`}
              className="font-display text-primary border-b pb-2 text-xl font-medium"
            >
              {letter}
            </h2>
            <ul className="mt-1">
              {ingredients
                .filter(({ name }) => name.startsWith(letter))
                .map(({ slug, name, recipesCount }) => (
                  <li key={slug}>
                    <Link
                      href={`/ingredients/${slug}`}
                      className="hover:text-primary flex min-h-10 items-center justify-between gap-3 py-1.5 outline-offset-2 transition-colors"
                    >
                      {name}
                      <span className="text-muted-foreground text-sm tabular-nums">
                        <span aria-hidden>{recipesCount}</span>
                        <span className="sr-only">
                          , {recipesCount} recipes
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
