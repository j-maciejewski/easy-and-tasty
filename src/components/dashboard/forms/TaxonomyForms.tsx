"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useDialogDirty } from "@/components/dashboard/modals";
import { FormSkeleton } from "@/components/dashboard/Skeletons";
import { Button, Form } from "@/components/ui";
import { Path } from "@/config/paths";
import { categoryFormSchema } from "@/constants";
import { useSlugAutofill } from "@/hooks";
import { useTRPC } from "@/trpc/react";
import { useCategoriesActions, useCuisinesActions } from "@/utils/dashboard";

import { PublishField, TextField } from "./shared/fields";

type TaxonomyFormValues = z.infer<typeof categoryFormSchema>;

interface TaxonomyFormProps {
  id?: number;
  query: {
    isLoading: boolean;
    data?: {
      name: string;
      slug: string;
      description: string;
      publishedAt: Date | null;
    } | null;
  };
  noun: "category" | "cuisine";
  listPath: string;
  onCreate: (values: TaxonomyFormValues, onSuccess?: () => void) => unknown;
  onUpdate: (
    id: number,
    values: TaxonomyFormValues,
    onSuccess?: () => void,
  ) => unknown;
  onSubmit?: () => void;
}

function TaxonomyForm({
  id,
  query: { data, isLoading },
  noun,
  listPath,
  onCreate,
  onUpdate,
  onSubmit,
}: TaxonomyFormProps) {
  const isEditMode = id !== undefined;

  const form = useForm<TaxonomyFormValues>({
    resolver: zodResolver(categoryFormSchema),
    // Keep unsaved edits when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true },
    values:
      isEditMode && data
        ? {
            name: data.name,
            slug: data.slug,
            description: data.description,
            published: Boolean(data.publishedAt),
          }
        : undefined,
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      published: false,
    },
  });

  const { isDirty, isSubmitting } = form.formState;
  useDialogDirty(isDirty);

  const handleSlugChange = useSlugAutofill(form, "name", !isEditMode);

  if (isEditMode && isLoading) {
    return <FormSkeleton fields={4} />;
  }

  if (isEditMode && !data) {
    redirect(listPath);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) =>
          isEditMode
            ? onUpdate(id, values, onSubmit)
            : onCreate(values, onSubmit),
        )}
        className="min-w-1 space-y-6"
      >
        <TextField control={form.control} name="name" label="Name" />
        <TextField
          control={form.control}
          name="slug"
          label="Slug"
          onChange={handleSlugChange}
        />
        <TextField
          control={form.control}
          name="description"
          label="Description"
          multiline
        />
        <PublishField control={form.control} name="published" />

        <Button
          type="submit"
          disabled={isSubmitting || (isEditMode && !isDirty)}
        >
          {isSubmitting && <LoaderCircle className="animate-spin" />}
          {isEditMode ? "Save changes" : `Create ${noun}`}
        </Button>
      </form>
    </Form>
  );
}

export namespace CategoryForm {
  export interface Props {
    categoryId?: number;
    onSubmit?: () => void;
  }
}

export function CategoryForm({ categoryId, onSubmit }: CategoryForm.Props) {
  const api = useTRPC();
  const { handleCreateCategory, handleUpdateCategory } = useCategoriesActions();
  const query = useQuery(
    api.authorized.category.getCategory.queryOptions(categoryId!, {
      enabled: categoryId !== undefined,
    }),
  );

  return (
    <TaxonomyForm
      id={categoryId}
      query={query}
      noun="category"
      listPath={Path.DASHBOARD_CATEGORIES}
      onCreate={handleCreateCategory}
      onUpdate={handleUpdateCategory}
      onSubmit={onSubmit}
    />
  );
}

export namespace CuisineForm {
  export interface Props {
    cuisineId?: number;
    onSubmit?: () => void;
  }
}

export function CuisineForm({ cuisineId, onSubmit }: CuisineForm.Props) {
  const api = useTRPC();
  const { handleCreateCuisine, handleUpdateCuisine } = useCuisinesActions();
  const query = useQuery(
    api.authorized.cuisine.getCuisine.queryOptions(cuisineId!, {
      enabled: cuisineId !== undefined,
    }),
  );

  return (
    <TaxonomyForm
      id={cuisineId}
      query={query}
      noun="cuisine"
      listPath={Path.DASHBOARD_CUISINES}
      onCreate={handleCreateCuisine}
      onUpdate={handleUpdateCuisine}
      onSubmit={onSubmit}
    />
  );
}
