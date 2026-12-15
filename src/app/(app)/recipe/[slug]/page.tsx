import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { AlsoViewedRecipes } from "@/components/app/AlsoViewedRecipes";
import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { CookModeButton } from "@/components/app/CookMode/CookModeButton";
import { RecipeContent } from "@/components/app/CookMode/RecipeContent";
import {
  ServingsProvider,
  ServingsStepper,
} from "@/components/app/CookMode/Servings";
import { getIngredientGroups } from "@/components/app/CookMode/splitIngredientsSection";
import { JsonLd } from "@/components/app/JsonLd";
import { PreviewBanner } from "@/components/app/PreviewBanner";
import { RateRecipe } from "@/components/app/RateRecipe";
import { RecipeComments } from "@/components/app/RecipeComments";
import { RecipeInformation } from "@/components/app/RecipeInformation";
import { RecipesList } from "@/components/app/RecipesList";
import { SharedHeroImage } from "@/components/app/SharedImage";
import { Tracker } from "@/components/app/Tracker";
import { env } from "@/env";
import {
  getRecipe,
  getSuggestedRecipes,
  SUGGESTED_RECIPES_COUNT,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { getPagePreview, getPreviewPath } from "@/lib/preview";
import { getRecipeStructuredData } from "@/lib/structuredData";
import { getImageTransitionName } from "@/lib/utils";
import { api } from "@/trpc/server";
import { parseRecipeContent } from "@/utils/parseRecipeContent";

type RecipePageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const loadRecipe = async ({ params, searchParams }: RecipePageProps) => {
  const preview = await getPagePreview(searchParams, "recipe");
  const recipe = preview
    ? await api.public.recipe.getRecipePreview(preview.token)
    : null;

  if (preview && recipe) return { recipe, preview };

  return { recipe: await getRecipe((await params).slug), preview: null };
};

export async function generateMetadata(
  props: RecipePageProps,
): Promise<Metadata> {
  const { recipe, preview } = await loadRecipe(props);

  if (!recipe) return {};

  const metadata = parseMetadata(
    recipe.title,
    recipe.description,
    `/recipe/${recipe.slug}`,
    recipe.image,
    "article",
  );

  return preview
    ? { ...metadata, robots: { index: false, follow: false } }
    : metadata;
}

export async function generateStaticParams() {
  return await api.public.recipe.getRecipesSlugs();
}

export default async function (props: RecipePageProps) {
  const [{ recipe, preview }, suggestedRecipes] = await Promise.all([
    loadRecipe(props),
    getSuggestedRecipes("recipe-page"),
  ]);

  if (!recipe) {
    notFound();
  }

  const recipes = suggestedRecipes
    .filter(({ id }) => id !== recipe.id)
    .slice(0, SUGGESTED_RECIPES_COUNT);

  if (
    preview &&
    decodeURIComponent((await props.params).slug) !== recipe.slug
  ) {
    redirect(getPreviewPath("recipe", recipe.slug, preview.token));
  }

  const { instructions } = parseRecipeContent(recipe.content);
  const ingredientGroups = getIngredientGroups(recipe.content);

  // Dates are objects, so `!==` would compare references and always differ
  const wasUpdated =
    !!recipe.updatedAt &&
    recipe.updatedAt.getTime() !== recipe.createdAt.getTime();

  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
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
          shareConfig={{
            path: `/recipe/${recipe.slug}`,
            text: "A recipe from Easy and Tasty",
            type: "recipe",
            id: recipe.id,
          }}
          recipeId={recipe.id}
          printable
          structuredData={!preview}
        />
        <h1 className="font-display max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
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
          containerClassName="bg-muted mt-8 overflow-hidden rounded-3xl print:mt-6 print:max-w-[12cm] print:rounded-xl"
          src={recipe.image}
          width={1200}
          height={800}
          alt={recipe.title}
          sizes="(max-width: 1024px) 100vw, 900px"
          preload
          fetchPriority="high"
          className="aspect-3/2 w-full object-cover"
        />
        <RecipeInformation recipe={recipe} className="mt-4 print:border" />
        <ServingsProvider baseServings={recipe.servings}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <ServingsStepper />
            {instructions.length > 0 && (
              <CookModeButton
                title={recipe.title}
                steps={instructions}
                ingredientGroups={ingredientGroups}
              />
            )}
          </div>
          <article className="prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-headings:font-medium prose-h3:text-2xl prose-h3:mt-12 prose-li:marker:text-muted-foreground prose-ol:marker:font-mono print:prose-base mt-10 max-w-[68ch] print:mt-6 print:max-w-none">
            {/* Recipe markdown uses ### sections; keep the outline h1 > h2 > h3 */}
            <h2 className="sr-only">Recipe</h2>
            <RecipeContent>{recipe.content}</RecipeContent>
          </article>
        </ServingsProvider>
        {(recipe.categories.length > 0 || recipe.cuisines.length > 0) && (
          <ul
            aria-label="Categories and cuisines"
            className="mt-10 flex flex-wrap gap-2 text-sm print:hidden"
          >
            {recipe.categories.map((category) => (
              <li key={category.name}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="border-basil/30 text-basil hover:bg-basil block rounded-full border px-3.5 py-1.5 font-medium transition-colors hover:text-white"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            {recipe.cuisines.map((cuisine) => (
              <li key={cuisine.name}>
                <Link
                  href={`/cuisines/${cuisine.slug}`}
                  className="border-basil/30 text-basil hover:bg-basil block rounded-full border px-3.5 py-1.5 font-medium transition-colors hover:text-white"
                >
                  {cuisine.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!preview && (
          <div className="print:hidden">
            <RateRecipe recipeId={recipe.id} />
            <RecipeComments recipeId={recipe.id} />
          </div>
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
    </div>
  );
}
