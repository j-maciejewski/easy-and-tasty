"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";

import { EditorSkeleton } from "@/components/dashboard/Skeletons";
import { Form } from "@/components/ui";
import { getDashboardArticlePath, Path } from "@/config/paths";
import { pageFormSchema, parsePageSections } from "@/constants";
import { useSlugAutofill } from "@/hooks";
import { useTRPC } from "@/trpc/react";
import { useArticlesActions } from "@/utils/dashboard";

import { EditorLayout, FormSection, useEditorSubmit } from "../shared";
import { PublishMediaSections, TextField } from "../shared/fields";
import { createDefaultSection, SectionsField } from "./SectionsField";
import type { PageFormValues } from "./types";

export namespace PageForm {
  export interface Props {
    pageId?: number;
    onSubmit?: () => void;
  }
}

export function PageForm({ pageId, onSubmit }: PageForm.Props) {
  const api = useTRPC();
  const { handleCreateArticle, handleUpdateArticle } = useArticlesActions();
  const isEditMode = pageId !== undefined;

  const { data, isLoading } = useQuery(
    api.authorized.article.getArticleById.queryOptions(pageId!, {
      enabled: isEditMode,
    }),
  );

  const form = useForm<PageFormValues>({
    resolver: zodResolver(pageFormSchema),
    // Keep unsaved edits, still marked as unsaved, when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true, keepDirty: true },
    values:
      isEditMode && data
        ? {
            title: data.title,
            slug: data.slug,
            image: data.image ?? "",
            description: data.description,
            sections: parsePageSections(data.content),
            published: Boolean(data.publishedAt),
          }
        : undefined,
    defaultValues: {
      title: "",
      slug: "",
      image: "",
      description: "",
      sections: [createDefaultSection("markdown")],
      published: false,
    },
  });

  const editor = useEditorSubmit({
    form,
    id: pageId,
    updatedAt: data?.updatedAt,
    listPath: Path.DASHBOARD_ARTICLES,
    getEditPath: getDashboardArticlePath,
    onCreate: handleCreateArticle,
    onUpdate: handleUpdateArticle,
    onSubmit,
  });

  const handleSlugChange = useSlugAutofill(form, "title", !isEditMode);

  if (isEditMode && isLoading) {
    return <EditorSkeleton />;
  }

  if (isEditMode && !data) {
    redirect(Path.DASHBOARD_ARTICLES);
  }

  const isPublished = isEditMode ? Boolean(data?.publishedAt) : undefined;

  return (
    <Form {...form}>
      <EditorLayout
        title={isEditMode ? (data?.title ?? "Edit article") : "New article"}
        isPublished={isPublished}
        viewHref={isPublished && data ? `/${data.slug}` : undefined}
        preview={
          isEditMode && data ? { type: "article", id: pageId } : undefined
        }
        submitLabel={isEditMode ? "Save changes" : "Create article"}
        {...editor}
        sidebar={
          <>
            <PublishMediaSections control={form.control} alt="page" />
            <FormSection title="SEO">
              <TextField
                control={form.control}
                name="slug"
                label="Slug"
                onChange={handleSlugChange}
                description={(slug) =>
                  `The article is served at /${slug || "…"}`
                }
              />
              <TextField
                control={form.control}
                name="description"
                label="Description"
                multiline
                description="Used on article cards and as the meta description."
              />
            </FormSection>
          </>
        }
      >
        <FormSection title="Basics">
          <TextField control={form.control} name="title" label="Title" />
        </FormSection>
        <SectionsField />
      </EditorLayout>
    </Form>
  );
}
