"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";

import { Form } from "@/components/ui";
import { getDashboardArticlePath, Path } from "@/config/paths";
import { pageFormSchema, parsePageSections } from "@/constants";
import { useSlugAutofill } from "@/hooks";
import { api } from "@/trpc/react";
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
  const { handleCreateArticle, handleUpdateArticle } = useArticlesActions();
  const isEditMode = pageId !== undefined;

  const { data, isLoading } = api.authorized.article.getArticleById.useQuery(
    pageId!,
    {
      enabled: isEditMode,
    },
  );

  const form = useForm<PageFormValues>({
    resolver: zodResolver(pageFormSchema),
    // Keep unsaved edits when a background refetch updates `values`.
    resetOptions: { keepDirtyValues: true },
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
    listPath: Path.DASHBOARD_ARTICLES,
    getEditPath: getDashboardArticlePath,
    onCreate: handleCreateArticle,
    onUpdate: handleUpdateArticle,
    onSubmit,
  });

  const handleSlugChange = useSlugAutofill(form, "title", !isEditMode);

  if (isEditMode && isLoading) {
    return (
      <LoaderCircle className="text-muted-foreground mx-auto my-8 animate-spin" />
    );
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
