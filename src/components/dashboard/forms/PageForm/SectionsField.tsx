"use client";

import { Plus } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button, FormItem, FormMessage, Label } from "@/components/ui";
import {
  type PageSection,
  pageSectionSchema,
  pageSectionTypeEnum,
  randomRecipeFeed,
} from "@/constants";
import { cn } from "@/lib/utils";

import { SortableList } from "../../SortableList";
import { FormSection, MarkdownEditor } from "../shared";
import {
  createSectionFactory,
  moveItem,
  SectionDialog,
  SectionRow,
  sharedSectionDefaults,
  useSectionDraft,
} from "../shared/sections";
import type { PageFormValues, PageSectionDraft } from "./types";

export const createDefaultSection = createSectionFactory<PageSection>(() => ({
  ...sharedSectionDefaults(),
  markdown: { content: "## New section\n\nStart writing here." },
  recipe_grid: { offset: 0, limit: 3, recipeFeed: randomRecipeFeed() },
  recipes_list: {
    heading: "More recipes",
    subheading: "Browse related recipes",
    recipeFeed: randomRecipeFeed(),
  },
}));

export const SectionsField = () => {
  const form = useFormContext<PageFormValues>();
  const sections = useWatch({ control: form.control, name: "sections" });
  const [isSplit, setIsSplit] = useState(false);
  const contentId = useId();

  function setSections(nextSections: PageSection[]) {
    form.setValue("sections", nextSections, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  }

  const { openAdd, openEdit, dialogProps } = useSectionDraft<
    PageSectionDraft,
    PageSection
  >({
    schema: pageSectionSchema,
    createDefault: createDefaultSection,
    defaultType: "markdown",
    onSave: (section, editingId) =>
      setSections(
        editingId
          ? sections.map((item) => (item.id === editingId ? section : item))
          : [...sections, section],
      ),
    onError: (message) => toast.error(message),
  });
  const { draft, setDraft, open } = dialogProps;
  const isMarkdown = draft?.type === "markdown";

  // The editor remounts in write mode when the dialog reopens or the type
  // changes, so drop the widened layout with it.
  useEffect(() => {
    if (!open || !isMarkdown) setIsSplit(false);
  }, [open, isMarkdown]);

  return (
    <FormSection
      title="Sections"
      description="Build the article body from reorderable blocks"
      action={
        <Button type="button" variant="outline" onClick={openAdd}>
          <Plus />
          Add section
        </Button>
      }
    >
      <FormItem>
        <SortableList
          items={sections}
          onReorder={setSections}
          className="min-w-0 space-y-2 rounded-lg border p-3"
          itemClassName="bg-card rounded-md border"
          renderItem={(section, index, dragHandle) => (
            <SectionRow
              section={section}
              dragHandle={dragHandle}
              isFirst={index === 0}
              isLast={index === sections.length - 1}
              canDelete={sections.length > 1}
              onMove={(offset) =>
                setSections(moveItem(sections, index, offset))
              }
              onEdit={() => openEdit(section)}
              onDelete={() =>
                setSections(sections.filter((item) => item.id !== section.id))
              }
              className="gap-1 px-3 py-2 sm:gap-2"
              actionsClassName="gap-1 sm:gap-2"
            />
          )}
        />
        <FormMessage>{form.formState.errors.sections?.message}</FormMessage>
      </FormItem>

      <SectionDialog
        {...dialogProps}
        types={pageSectionTypeEnum.options}
        className={cn(
          isMarkdown && "sm:max-w-3xl",
          isMarkdown && isSplit && "sm:max-w-6xl",
        )}
      >
        {draft?.type === "markdown" && (
          <div className="space-y-2">
            <Label htmlFor={contentId}>Content</Label>
            <MarkdownEditor
              id={contentId}
              height="360px"
              onModeChange={(mode) => setIsSplit(mode === "split")}
              value={draft.content ?? ""}
              onChange={(content) =>
                setDraft((prev) => ({ ...prev!, content }))
              }
            />
          </div>
        )}
      </SectionDialog>
    </FormSection>
  );
};
