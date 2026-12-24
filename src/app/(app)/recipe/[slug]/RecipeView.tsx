import Link from "next/link";
import { Suspense } from "react";

import {
  AlsoViewedRecipes,
  AvoidNotice,
  BackToTop,
  BookmarkButton,
  Breadcrumbs,
  CookModeButton,
  CopyIngredientsButton,
  createStepMatcher,
  FeaturedIn,
  getIngredientGroups,
  JsonLd,
  PreviewBanner,
  PrintButton,
  RecipeContent,
  RecipeFeedback,
  RecipeInformation,
  RecipesList,
  ReportMistake,
  ServingsProvider,
  ServingsStepper,
  ShareDialog,
  SharedHeroImage,
  Tracker,
  UnitSwitch,
} from "@/components/app";
import { Path } from "@/config/paths";
import { DIET_LABELS } from "@/constants";
import { env } from "@/env";
import {
  type getRecipe,
  type getSuggestedRecipes,
  SUGGESTED_RECIPES_COUNT,
} from "@/lib/data";
import { getRecipeStructuredData } from "@/lib/structuredData";
import { getImageTransitionName } from "@/lib/utils";
import { TRPCReactProvider } from "@/trpc/react";
import { findTin, formatTinParam, parseRecipeContent } from "@/utils";
import {
  getLinkedIngredients,
  matchRecipeIngredients,
} from "@/utils/matchRecipeIngredients";

interface RecipeViewProps {
  recipe: NonNullable<Awaited<ReturnType<typeof getRecipe>>>;
  suggestedRecipes: Awaited<ReturnType<typeof getSuggestedRecipes>>;
  preview?: boolean;
}

/** The recipe page, shared by the public route and the editor preview */
export const RecipeView = ({
  recipe,
  suggestedRecipes,
  preview = false,
}: RecipeViewProps) => {
  const recipes = suggestedRecipes
    .filter(({ id }) => id !== recipe.id)
    .slice(0, SUGGESTED_RECIPES_COUNT);

  const tin = findTin(recipe.content);
  const { instructions } = parseRecipeContent(recipe.content);
  const ingredientGroups = getIngredientGroups(recipe.content);
  const matchIngredients = createStepMatcher(ingredientGroups, instructions);

  const taxonomyLinks = [
    ...recipe.categories.map((item) => ({ ...item, base: "/categories" })),
    ...recipe.cuisines.map((item) => ({ ...item, base: "/cuisines" })),
    ...getLinkedIngredients(recipe).map((item) => ({
      ...item,
      base: "/ingredients",
    })),
  ];

  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

  // Publishing sets `updatedAt` too, so only a change on a later day counts
  const publicSince = recipe.publishedAt ?? recipe.createdAt;
  const wasUpdated =
    !!recipe.updatedAt &&
    recipe.updatedAt > publicSince &&
    formatDate(recipe.updatedAt) !== formatDate(publicSince);

  return (
    <TRPCReactProvider>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        {preview ? (
          <PreviewBanner
            type="recipe"
            isPublished={!!recipe.publishedAt}
            path={recipe.publishedAt ? `/recipe/${recipe.slug}` : "/"}
          />
        ) : (
          <>
            <Tracker entityType="recipe" entityId={recipe.id} />
            <JsonLd data={getRecipeStructuredData(recipe)} />
          </>
        )}
        <div className="min-w-0">
          <Breadcrumbs
            paths={[
              { label: "All recipes", href: "/all-recipes" },
              {
                label: recipe.title,
                href: `/recipe/${recipe.slug}`,
                active: true,
              },
            ]}
            structuredData={!preview}
          >
            <BookmarkButton recipeId={recipe.id} className="size-10" />
            <PrintButton type="recipe" />
            <ShareDialog
              shareConfig={{
                path: `/recipe/${recipe.slug}`,
                text: "A recipe from Easy and Tasty",
                type: "recipe",
                id: recipe.id,
              }}
            />
          </Breadcrumbs>
          <h1 className="font-display max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
            {recipe.title}
          </h1>
          {recipe.description && (
            <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
              {recipe.description}
            </p>
          )}
          {recipe.createdAt && (
            <p className="text-muted-foreground mt-3 text-sm">
              Added {formatDate(recipe.createdAt)}
              {wasUpdated && `, updated ${formatDate(recipe.updatedAt!)}`}
            </p>
          )}
          <SharedHeroImage
            name={getImageTransitionName(`recipe/${recipe.slug}`)}
            containerClassName="bg-muted mt-6 overflow-hidden rounded-3xl md:mt-8 print:mt-6 print:max-w-[12cm] print:rounded-xl"
            src={recipe.image}
            width={1200}
            height={800}
            alt={recipe.title}
            sizes="(min-width: 1280px) 872px, (min-width: 1024px) calc(100vw - 25.5rem), calc(100vw - 2rem)"
            preload
            fetchPriority="high"
            className="aspect-3/2 w-full object-cover"
          />
          <RecipeInformation recipe={recipe} className="mt-4" />
          {recipe.diets.length > 0 && (
            <ul aria-label="Diet" className="mt-4 flex flex-wrap gap-2 text-sm">
              {recipe.diets.map((diet) => (
                <li
                  key={diet}
                  className="bg-basil/10 text-basil dark:bg-leaf/15 dark:text-leaf rounded-full px-3.5 py-1.5 font-medium"
                >
                  {DIET_LABELS[diet]}
                </li>
              ))}
            </ul>
          )}
          <ServingsProvider baseServings={recipe.servings}>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 print:mt-0">
              {ingredientGroups.length > 0 && (
                <CopyIngredientsButton
                  title={recipe.title}
                  ingredientGroups={ingredientGroups}
                  className="md:order-2 print:hidden"
                />
              )}
              <div className="flex flex-wrap items-center gap-x-4 md:order-4 md:basis-full print:hidden">
                <UnitSwitch className="w-fit" />
                <Link
                  href={Path.KITCHEN_CONVERSIONS}
                  className="text-muted-foreground hover:text-foreground inline-flex min-h-10 items-center text-sm underline underline-offset-4"
                >
                  Conversions
                </Link>
                {tin && (
                  <Link
                    href={`${Path.KITCHEN_CONVERSIONS}?tin=${formatTinParam(tin)}#tins`}
                    className="text-muted-foreground hover:text-foreground inline-flex min-h-10 items-center text-sm underline underline-offset-4"
                  >
                    Use another tin
                  </Link>
                )}
              </div>
              {/* Phones: stays in thumb reach for as long as the recipe is on
                screen. Wider screens: part of the row above the recipe. */}
              <div className="bg-card sticky bottom-0 z-30 order-5 -mx-4 flex basis-[calc(100%+2rem)] items-center gap-3 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:contents print:hidden">
                <ServingsStepper className="max-md:gap-1 md:order-1 md:mr-auto" />
                {instructions.length > 0 && (
                  <CookModeButton
                    title={recipe.title}
                    steps={instructions.map((text) => ({
                      text,
                      mentions: matchIngredients(text),
                    }))}
                    ingredientGroups={ingredientGroups}
                    className="max-md:flex-1 max-md:px-3 md:order-3"
                  />
                )}
              </div>
              <div className="order-4 min-w-0 basis-full md:mt-6">
                <article className="prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-headings:font-medium prose-h3:text-2xl prose-h3:mt-12 prose-li:marker:text-muted-foreground prose-ol:marker:font-display prose-ol:marker:font-semibold prose-ol:marker:text-primary! print:prose-base max-w-[68ch] print:mt-6 print:max-w-none">
                  {/* Recipe markdown uses ### sections; keep the outline h1 > h2 > h3 */}
                  <h2 className="sr-only">Recipe</h2>
                  <RecipeContent
                    slug={recipe.slug}
                    matchIngredients={matchIngredients}
                    notice={
                      <AvoidNotice
                        ingredients={matchRecipeIngredients(recipe).map(
                          ({ ingredient }) => ingredient,
                        )}
                      />
                    }
                  >
                    {recipe.content}
                  </RecipeContent>
                </article>
              </div>
            </div>
          </ServingsProvider>
          {taxonomyLinks.length > 0 && (
            <ul
              aria-label="Categories, cuisines and ingredients"
              className="mt-10 flex flex-wrap gap-2 text-sm print:hidden"
            >
              {taxonomyLinks.map(({ base, name, slug }) => (
                <li key={`${base}/${slug}`}>
                  <Link
                    href={`${base}/${slug}`}
                    className="border-basil/30 text-basil dark:border-leaf/40 dark:text-leaf hover:bg-basil block rounded-full border px-3.5 py-1.5 font-medium transition-colors hover:text-white"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {!preview && (
            <>
              <ReportMistake recipeId={recipe.id} />
              <Suspense>
                <FeaturedIn recipe={recipe} className="mt-12 print:hidden" />
              </Suspense>
              <RecipeFeedback recipeId={recipe.id} />
            </>
          )}
          <p className="text-muted-foreground mt-8 hidden border-t pt-3 text-sm print:block">
            Find this recipe online at{" "}
            {`${env.NEXT_PUBLIC_APP_URL}/recipe/${recipe.slug}`.replace(
              /^https?:\/\//,
              "",
            )}
          </p>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start print:hidden">
          <RecipesList heading="Cook this next" recipes={recipes} />
          {!preview && (
            <Suspense>
              <AlsoViewedRecipes
                recipeId={recipe.id}
                slug={recipe.slug}
                className="mt-12"
              />
            </Suspense>
          )}
        </aside>
        {!preview && <BackToTop />}
      </div>
    </TRPCReactProvider>
  );
};
