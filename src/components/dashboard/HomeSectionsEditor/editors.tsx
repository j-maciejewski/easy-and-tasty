import type { HomeSection } from "@/constants";

import {
  draftPatcher,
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
};

type EditorProps = SectionEditorProps<HomeSectionDraft>;

const toneOptions = [
  ["tomato", "Tomato"],
  ["sage", "Sage"],
  ["amber", "Amber"],
] as const;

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

export const RecentCommentsFields = ({ draft, setDraft }: EditorProps) => (
  <InputField
    label="Comments count"
    type="number"
    min={1}
    max={12}
    value={draft.limit ?? 6}
    onChange={(evt) =>
      draftPatcher(setDraft)({ limit: Number(evt.target.value) })
    }
  />
);
