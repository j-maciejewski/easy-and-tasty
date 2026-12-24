"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { redirect, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Resolver, useForm } from "react-hook-form";

import { EditorSkeleton } from "@/components/dashboard/Skeletons";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { getDashboardRecipePath, Path } from "@/config/paths";
import { recipeFormSchema } from "@/constants";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
import { slugify } from "@/utils";
import { useRecipesActions } from "@/utils/dashboard";

import {
  EditorLayout,
  FormSection,
  MarkdownEditor,
  useEditorSubmit,
} from "../shared";
import { PublishMediaSections, TextField } from "../shared/fields";
import { DetailsSection } from "./DetailsSection";
import { TaxonomySection } from "./TaxonomySection";
import type { RecipeFormValues } from "./types";

const toFormValues = (
  recipe: NonNullable<RouterOutputs["authorized"]["recipe"]["getRecipe"]>,
): RecipeFormValues => ({
  title: recipe.title,
  description: recipe.description,
  cuisines: recipe.cuisineIds,
  categories: recipe.categoryIds,
  content: recipe.content,
  difficulty: recipe.difficulty,
  diets: recipe.diets,
  budget: recipe.budget,
  time: recipe.time,
  prepTime: recipe.prepTime,
  cookTime: recipe.cookTime,
  servings: recipe.servings,
  image: recipe.image,
  published: Boolean(recipe.publishedAt),
});

export namespace RecipeForm {
  export interface Props {
    recipeId?: number;
    onSubmit?: () => void;
  }
}

export function RecipeForm({ recipeId, onSubmit }: RecipeForm.Props) {
  const api = useTRPC();
  const isEditMode = recipeId !== undefined;
  const { handleCreateRecipe, handleUpdateRecipe } = useRecipesActions();

  const { data, isLoading } = useQuery(
    api.authorized.recipe.getRecipe.queryOptions(recipeId!, {
      enabled: isEditMode,
    }),
  );

  const searchParams = useSearchParams();
  const duplicateId = isEditMode
    ? undefined
    : Number(searchParams.get("duplicate")) || undefined;
  const isDuplicate = duplicateId !== undefined;
  const [isPrefilled, setIsPrefilled] = useState(false);

  const { data: source, isLoading: sourceLoading } = useQuery(
    api.authorized.recipe.getRecipe.queryOptions(duplicateId!, {
      enabled: isDuplicate,
    }),
  );
  const copyTitle = source ? `${source.title} (copy)` : "";
  const { data: similarRecipes, error: similarRecipesError } = useQuery(
    api.authorized.recipe.getRecipes.queryOptions(
      { title: copyTitle, limit: 100 },
      { enabled: !!source },
    ),
  );

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema) as Resolver<RecipeFormValues>,
    // Keep unsaved edits, still marked as unsaved, when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true, keepDirty: true },
    ...(isEditMode
      ? {
          values: data
            ? toFormValues(data)
            : {
                title: "",
                description: "",
                cuisines: [],
                categories: [],
                diets: [],
                content: "",
                difficulty: "medium",
                budget: null,
                time: 0,
                prepTime: null,
                cookTime: null,
                servings: 0,
                image: "",
                published: false,
              },
        }
      : {
          defaultValues: {
            title: "",
            image: "",
            description: "",
            content: "",
            budget: null,
            time: 1,
            prepTime: null,
            cookTime: null,
            servings: 1,
            cuisines: [],
            categories: [],
            diets: [],
            published: false,
          },
        }),
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: prefill once when the source recipe and taken titles are loaded
  useEffect(() => {
    if (!source || isPrefilled) return;
    if (!similarRecipes && !similarRecipesError) return;

    const takenSlugs = new Set(
      similarRecipes?.results.map(({ title }) => slugify(title)),
    );
    let title = copyTitle;
    for (let n = 2; takenSlugs.has(slugify(title)); n++)
      title = `${copyTitle} ${n}`;

    form.reset(
      { ...toFormValues(source), title, published: false },
      // `keepDirty` from `resetOptions` would leave Create disabled.
      { keepDefaultValues: true, keepDirty: false },
    );
    setIsPrefilled(true);
  }, [source, similarRecipes, similarRecipesError]);

  const editor = useEditorSubmit({
    form,
    id: recipeId,
    updatedAt: data?.updatedAt,
    listPath: Path.DASHBOARD_RECIPES,
    getEditPath: getDashboardRecipePath,
    onCreate: handleCreateRecipe,
    onUpdate: handleUpdateRecipe,
    onSubmit,
  });

  if (
    (isEditMode && isLoading) ||
    (isDuplicate && !isPrefilled && (sourceLoading || !!source))
  )
    return <EditorSkeleton />;

  if (isEditMode && !data) redirect(Path.DASHBOARD_RECIPES);

  const isPublished = isEditMode ? Boolean(data?.publishedAt) : undefined;

  return (
    <Form {...form}>
      <EditorLayout
        title={
          isEditMode
            ? (data?.title ?? "Edit recipe")
            : isDuplicate
              ? "Duplicate recipe"
              : "New recipe"
        }
        isPublished={isPublished}
        viewHref={
          isPublished && data ? `${Path.RECIPE}/${data.slug}` : undefined
        }
        preview={
          isEditMode && data ? { type: "recipe", id: recipeId } : undefined
        }
        submitLabel={isEditMode ? "Save changes" : "Create recipe"}
        {...editor}
        sidebar={
          <>
            <PublishMediaSections
              control={form.control}
              alt="recipe"
              publishClassName="bg-input"
            />
            <DetailsSection />
            <TaxonomySection />
          </>
        }
      >
        <FormSection
          title="Basics"
          description="The title and short description shown on cards"
        >
          <TextField control={form.control} name="title" label="Title" />
          <TextField
            control={form.control}
            name="description"
            label="Description"
            multiline
          />
        </FormSection>

        <FormSection
          title="Ingredients & steps"
          description="Markdown content. Paste an image to upload it."
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Content</FormLabel>
                <FormControl>
                  <MarkdownEditor
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </FormSection>
      </EditorLayout>
    </Form>
  );
}
