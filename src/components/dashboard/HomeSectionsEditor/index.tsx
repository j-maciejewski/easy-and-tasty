"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { ListSkeleton } from "@/components/dashboard/Skeletons";
import { AddButton } from "@/components/dashboard/tables/shared";
import { Button } from "@/components/ui";
import {
  defaultHomeSections,
  type HomeSection,
  homeSectionSchema,
  homeSectionTypeEnum,
  randomRecipeFeed,
} from "@/constants";
import { useTRPC } from "@/trpc/react";

import { useLeaveGuard, useSyncedState } from "../forms/shared";
import {
  createSectionFactory,
  getSectionSummary,
  moveItem,
  SectionDialog,
  SectionRow,
  sharedSectionDefaults,
  useSectionDraft,
} from "../forms/shared/sections";
import { PageHeader } from "../PageHeader";
import { SortableList } from "../SortableList";
import {
  CtaFields,
  type HomeSectionDraft,
  RecentCommentsFields,
} from "./editors";

const createDefaultSection = createSectionFactory<HomeSection>(() => ({
  ...sharedSectionDefaults(),
  recipe_grid: { offset: 1, limit: 3, recipeFeed: randomRecipeFeed() },
  recipes_list: {
    heading: "All recipes",
    subheading: "Browse every recipe in one place",
    recipeFeed: randomRecipeFeed(),
  },
  cta: {
    title: "Explore more recipes",
    subtitle: "Find your next favorite dish",
    tone: "tomato",
  },
  recent_comments: {
    heading: "What people are cooking",
    subheading: "Fresh notes from our community",
    limit: 6,
  },
}));

function getHomeSectionSummary(section: HomeSection) {
  return section.type === "recipe_carousel"
    ? `${section.recipeFeed?.mode ?? "random"} | Featured recipes carousel`
    : getSectionSummary(section);
}

export function HomeSectionsEditor() {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery(
    api.authorized.home.getSections.queryOptions(),
  );
  const updateSections = useMutation(
    api.authorized.home.updateSections.mutationOptions(),
  );

  const [sections, setSections, sectionsChanged] = useSyncedState<
    HomeSection[]
  >(data ?? defaultHomeSections);
  const { leaveModal } = useLeaveGuard(sectionsChanged);

  const { openAdd, openEdit, dialogProps } = useSectionDraft<
    HomeSectionDraft,
    HomeSection
  >({
    schema: homeSectionSchema,
    createDefault: createDefaultSection,
    defaultType: "banner",
    onSave: (section, editingId) =>
      setSections((prev) =>
        editingId
          ? prev.map((item) => (item.id === editingId ? section : item))
          : [...prev, section],
      ),
    onError: (message) => toast.error(message),
  });
  const { draft, setDraft } = dialogProps;

  async function handleSaveSections() {
    try {
      const savedSections = sections;
      await updateSections.mutateAsync(savedSections);
      queryClient.setQueryData(
        api.authorized.home.getSections.queryKey(),
        savedSections,
      );
      toast.success("Home sections saved.");
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to save sections.");
    }
  }

  return (
    <div className="min-w-0">
      <PageHeader
        title="Home sections"
        description="Blocks shown on the home page. Drag to reorder, then save."
      >
        <AddButton onClick={openAdd} label="New section" />
        <Button
          disabled={!data || !sectionsChanged || updateSections.isPending}
          onClick={handleSaveSections}
        >
          {updateSections.isPending && (
            <LoaderCircle className="animate-spin" />
          )}
          Save
        </Button>
      </PageHeader>

      {isLoading ? (
        <ListSkeleton />
      ) : !data ? (
        <p className="text-destructive rounded-lg border border-dashed p-6 text-center text-sm">
          Couldn't load home sections. Reload the page to try again.
        </p>
      ) : sections.length === 0 ? (
        <p className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">
          No sections yet.
        </p>
      ) : (
        <SortableList
          items={sections}
          onReorder={setSections}
          className="bg-card divide-y rounded-lg border"
          itemClassName="bg-card first:rounded-t-lg last:rounded-b-lg"
          renderItem={(section, index, dragHandle) => (
            <SectionRow
              section={section}
              summary={getHomeSectionSummary(section)}
              dragHandle={dragHandle}
              isFirst={index === 0}
              isLast={index === sections.length - 1}
              onMove={(offset) =>
                setSections((prev) => moveItem(prev, index, offset))
              }
              onEdit={() => openEdit(section)}
              onDelete={() =>
                setSections((prev) =>
                  prev.filter((item) => item.id !== section.id),
                )
              }
              className="gap-3 p-4"
              actionsClassName="gap-1"
            />
          )}
        />
      )}

      <SectionDialog
        {...dialogProps}
        types={homeSectionTypeEnum.options}
        gridDefaultOffset={1}
      >
        {draft?.type === "cta" && (
          <CtaFields draft={draft} setDraft={setDraft} />
        )}
        {draft?.type === "recent_comments" && (
          <RecentCommentsFields draft={draft} setDraft={setDraft} />
        )}
      </SectionDialog>
      {leaveModal}
    </div>
  );
}
