import type { HomeSection, taxonomyEnum } from "@/constants";
import { useCategories, useCuisines } from "@/context";

import {
  draftPatcher,
  HeadingFields,
  InputField,
  type SectionEditorProps,
  SelectField,
  type SharedSectionDraft,
} from "../sections/editors";

export type HomeSectionDraft = SharedSectionDraft & {
  id: string;
  type: HomeSection["type"];
  subtitle?: string;
  tone?: "tomato" | "sage" | "amber";
  taxonomy?: "categories" | "cuisines";
  slug?: string;
};

type EditorProps = SectionEditorProps<HomeSectionDraft>;

const taxonomyOptions = [
  ["categories", "Categories"],
  ["cuisines", "Cuisines"],
] as const;

const toneOptions = [
  ["tomato", "Tomato"],
  ["sage", "Sage"],
  ["amber", "Amber"],
] as const;

type Taxonomy = (typeof taxonomyEnum.options)[number];

export const CtaFields = ({ draft, setDraft }: EditorProps) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <InputField
        label="Title"
        value={draft.title ?? ""}
        onChange={(evt) => patch({ title: evt.target.value })}
      />
      <InputField
        label="Subtitle"
        value={draft.subtitle ?? ""}
        onChange={(evt) => patch({ subtitle: evt.target.value })}
      />
      <SelectField
        label="Tone"
        value={draft.tone ?? "tomato"}
        options={toneOptions}
        onChange={(tone) => patch({ tone: tone as HomeSectionDraft["tone"] })}
      />
    </>
  );
};

export const TaxonomyGridFields = ({ draft, setDraft }: EditorProps) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <SelectField
        label="Source"
        value={draft.taxonomy ?? "categories"}
        options={taxonomyOptions}
        onChange={(taxonomy) => patch({ taxonomy: taxonomy as Taxonomy })}
      />
      <InputField
        label="Items count"
        type="number"
        min={1}
        max={24}
        value={draft.limit ?? 6}
        onChange={(evt) => patch({ limit: Number(evt.target.value) })}
      />
      <HeadingFields draft={draft} setDraft={setDraft} />
    </>
  );
};

export const RecipesGroupFields = ({ draft, setDraft }: EditorProps) => {
  const patch = draftPatcher(setDraft);
  const { categories } = useCategories();
  const { cuisines } = useCuisines();
  const options = [
    ...(draft.taxonomy === "categories" ? categories : cuisines).values(),
  ]
    .filter(({ publishedAt }) => publishedAt !== null)
    .map(({ name, slug }) => [slug, name] as const);

  return (
    <>
      <SelectField
        label="Source"
        value={draft.taxonomy ?? "categories"}
        options={taxonomyOptions}
        onChange={(taxonomy) =>
          patch({ taxonomy: taxonomy as Taxonomy, slug: "" })
        }
      />
      <SelectField
        label={draft.taxonomy === "categories" ? "Category" : "Cuisine"}
        value={draft.slug ?? ""}
        options={options}
        placeholder="Select"
        onChange={(slug) => patch({ slug })}
      />
    </>
  );
};
