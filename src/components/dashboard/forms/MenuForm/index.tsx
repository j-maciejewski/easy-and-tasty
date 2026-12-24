"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";

import { EditorSkeleton } from "@/components/dashboard/Skeletons";
import { Form } from "@/components/ui";
import { getDashboardMenuPath, Path } from "@/config/paths";
import { menuFormSchema } from "@/constants";
import { useSlugAutofill } from "@/hooks";
import { useTRPC } from "@/trpc/react";
import { useMenusActions } from "@/utils/dashboard";

import { EditorLayout, FormSection, useEditorSubmit } from "../shared";
import { PublishMediaSections, TextField } from "../shared/fields";
import { RecipesField } from "./RecipesField";
import type { MenuFormValues } from "./types";

export function MenuForm({ menuId }: { menuId?: number }) {
  const api = useTRPC();
  const { handleCreate, handleUpdate } = useMenusActions();
  const isEditMode = menuId !== undefined;

  const { data, isLoading } = useQuery(
    api.authorized.menu.getMenuById.queryOptions(menuId!, {
      enabled: isEditMode,
    }),
  );

  const form = useForm<MenuFormValues>({
    resolver: zodResolver(menuFormSchema),
    // Keep unsaved edits, still marked as unsaved, when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true, keepDirty: true },
    values:
      isEditMode && data
        ? {
            title: data.title,
            slug: data.slug,
            image: data.image,
            description: data.description,
            recipes: data.recipes.map(({ id, course }) => ({ id, course })),
            published: Boolean(data.publishedAt),
          }
        : undefined,
    defaultValues: {
      title: "",
      slug: "",
      image: "",
      description: "",
      recipes: [],
      published: false,
    },
  });

  const editor = useEditorSubmit({
    form,
    id: menuId,
    updatedAt: data?.updatedAt,
    listPath: Path.DASHBOARD_MENUS,
    getEditPath: getDashboardMenuPath,
    onCreate: handleCreate,
    onUpdate: handleUpdate,
  });

  const handleSlugChange = useSlugAutofill(form, "title", !isEditMode);

  if (isEditMode && isLoading) {
    return <EditorSkeleton />;
  }

  if (isEditMode && !data) {
    redirect(Path.DASHBOARD_MENUS);
  }

  const isPublished = isEditMode ? Boolean(data?.publishedAt) : undefined;

  return (
    <Form {...form}>
      <EditorLayout
        title={isEditMode ? (data?.title ?? "Edit menu") : "New menu"}
        isPublished={isPublished}
        viewHref={
          isPublished && data ? `${Path.MENUS}/${data.slug}` : undefined
        }
        submitLabel={isEditMode ? "Save changes" : "Create menu"}
        {...editor}
        sidebar={<PublishMediaSections control={form.control} alt="menu" />}
      >
        <FormSection title="Basics">
          <TextField control={form.control} name="title" label="Title" />
          <TextField
            control={form.control}
            name="slug"
            label="Slug"
            onChange={handleSlugChange}
            description={(slug) =>
              `The menu is served at ${Path.MENUS}/${slug || "…"}`
            }
          />
          <TextField
            control={form.control}
            name="description"
            label="Description"
            multiline
            description="Shown on the menu and its card, and used as the meta description."
          />
        </FormSection>
        <RecipesField savedRecipes={data?.recipes ?? []} />
      </EditorLayout>
    </Form>
  );
}
