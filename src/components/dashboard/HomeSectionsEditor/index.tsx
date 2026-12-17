"use client";

import { Plus, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui";
import {
  defaultHomeSections,
  type HomeSection,
  homeSectionSchema,
  homeSectionTypeEnum,
  randomRecipeFeed,
} from "@/constants";
import { api } from "@/trpc/react";

import { useSyncedState } from "../forms/shared";
import {
  createSectionFactory,
  getSectionSummary,
  moveItem,
  SectionDialog,
  SectionRow,
  sharedSectionDefaults,
  useSectionDraft,
} from "../forms/shared/sections";
import { SortableList } from "../SortableList";
import {
  CtaFields,
  type HomeSectionDraft,
  RecipesGroupFields,
  TaxonomyGridFields,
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
  taxonomy_grid: {
    heading: "Browse by category",
    subheading: "Pick a meal type or occasion",
    taxonomy: "categories",
    limit: 6,
  },
  recipes_group: { taxonomy: "cuisines", slug: "" },
}));

function getHomeSectionSummary(section: HomeSection) {
  return section.type === "recipe_carousel"
    ? `${section.recipeFeed?.mode ?? "random"} | Featured recipes carousel`
    : getSectionSummary(section);
}

export namespace HomeSectionsEditor {
  export interface Props {
    inModal?: boolean;
  }
}

export function HomeSectionsEditor({ inModal }: HomeSectionsEditor.Props) {
  const utils = api.useUtils();
  const { data, isLoading } = api.authorized.home.getSections.useQuery();
  const updateSections = api.authorized.home.updateSections.useMutation();

  const [sections, setSections, sectionsChanged] = useSyncedState<
    HomeSection[]
  >(data ?? defaultHomeSections);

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
      utils.authorized.home.getSections.setData(undefined, savedSections);
      toast.success("Home sections saved.");
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to save sections.");
    }
  }

  if (isLoading)
    return <p className="text-muted-foreground text-sm">Loading...</p>;

  const addButton = (
    <Button variant="outline" onClick={openAdd}>
      <Plus />
      Add section
    </Button>
  );

  return (
    <div className="min-w-0 space-y-4">
      {inModal ? (
        <div className="flex justify-end">{addButton}</div>
      ) : (
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Home Sections</h1>
            <p className="text-foreground/70 text-sm">
              Build the homepage by combining banners, cards, carousels, and
              other section blocks.
            </p>
          </div>
          {addButton}
        </div>
      )}

      {sections.length === 0 ? (
        <p className="bg-background text-foreground/70 rounded-lg border p-4 text-sm italic">
          No sections yet. Add your first section.
        </p>
      ) : (
        <SortableList
          items={sections}
          onReorder={setSections}
          className="bg-background divide-y rounded-lg border"
          itemClassName="bg-background first:rounded-t-lg last:rounded-b-lg"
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

      <Button disabled={!sectionsChanged} onClick={handleSaveSections}>
        <Save />
        Save sections
      </Button>

      <SectionDialog
        {...dialogProps}
        types={homeSectionTypeEnum.options}
        gridDefaultOffset={1}
      >
        {draft?.type === "cta" && (
          <CtaFields draft={draft} setDraft={setDraft} />
        )}
        {draft?.type === "taxonomy_grid" && (
          <TaxonomyGridFields draft={draft} setDraft={setDraft} />
        )}
        {draft?.type === "recipes_group" && (
          <RecipesGroupFields draft={draft} setDraft={setDraft} />
        )}
      </SectionDialog>
    </div>
  );
}
