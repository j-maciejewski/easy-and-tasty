import {
  type ComponentProps,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useId,
  useState,
} from "react";

import { ImageUploadField } from "@/components/dashboard/forms";
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components/ui";
import type {
  articleFeedModeEnum,
  calloutVariantEnum,
  recipeDifficultyEnum,
  recipeFeedModeEnum,
  taxonomyEnum,
} from "@/constants";
import { useCategories, useCuisines } from "@/context";

// Fields the shared section editors read and write. Both the page form and the
// home sections editor drafts are supersets of this shape.
export type SharedSectionDraft = {
  title?: string;
  text?: string;
  image?: string;
  href?: string;
  offset?: number;
  limit?: number;
  heading?: string;
  subheading?: string;
  recipeFeed?: {
    mode: (typeof recipeFeedModeEnum.options)[number];
    recipeIds: number[];
    limit: number;
    maxTime?: number;
    difficulty?: (typeof recipeDifficultyEnum.options)[number];
  };
  articleFeed?: {
    mode: (typeof articleFeedModeEnum.options)[number];
    articleIds: number[];
    limit: number;
  };
  taxonomy?: Taxonomy;
  slug?: string;
  items?: { question: string; answer: string }[];
  variant?: (typeof calloutVariantEnum.options)[number];
  url?: string;
};

type Taxonomy = (typeof taxonomyEnum.options)[number];

export interface SectionEditorProps<T extends SharedSectionDraft> {
  draft: T;
  setDraft: Dispatch<SetStateAction<T | null>>;
}

const parseIds = (value: string) =>
  value
    .split(",")
    .map((id) => Number(id.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);

// Keeps the raw text: re-rendering from the parsed ids would drop a trailing comma while typing.
const IdsField = ({
  label,
  ids,
  onChange,
}: {
  label: string;
  ids: number[];
  onChange: (ids: number[]) => void;
}) => {
  const [text, setText] = useState(ids.join(", "));
  return (
    <InputField
      label={label}
      value={text}
      onChange={(evt) => {
        setText(evt.target.value);
        onChange(parseIds(evt.target.value));
      }}
    />
  );
};

const Field = ({
  label,
  children,
}: {
  label: string;
  children: (id: string) => ReactNode;
}) => {
  const id = useId();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children(id)}
    </div>
  );
};

export const InputField = ({
  label,
  ...props
}: { label: string } & ComponentProps<typeof Input>) => (
  <Field label={label}>{(id) => <Input id={id} {...props} />}</Field>
);

export const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (readonly [value: string, label: string])[];
  placeholder?: string;
}) => (
  <Field label={label}>
    {(id) => (
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map(([optionValue, optionLabel]) => (
            <SelectItem key={optionValue} value={optionValue}>
              {optionLabel}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )}
  </Field>
);

export const draftPatcher =
  <T extends SharedSectionDraft>(setDraft: SectionEditorProps<T>["setDraft"]) =>
  (patch: Partial<SharedSectionDraft> | Partial<T>) =>
    setDraft((prev) => ({ ...prev!, ...patch }));

export const BannerFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <InputField
        label="Title"
        value={draft.title ?? ""}
        onChange={(evt) => patch({ title: evt.target.value })}
      />
      <Field label="Text">
        {(id) => (
          <Textarea
            id={id}
            value={draft.text ?? ""}
            onChange={(evt) => patch({ text: evt.target.value })}
          />
        )}
      </Field>
      <Field label="Image">
        {(id) => (
          <ImageUploadField
            value={draft.image}
            onChange={(value) => patch({ image: value })}
            alt="banner"
            inputId={id}
          />
        )}
      </Field>
      <InputField
        label="Link"
        value={draft.href ?? ""}
        onChange={(evt) => patch({ href: evt.target.value })}
      />
    </>
  );
};

export const HeadingFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <InputField
        label="Heading"
        value={draft.heading ?? ""}
        onChange={(evt) => patch({ heading: evt.target.value })}
      />
      <InputField
        label="Subheading"
        value={draft.subheading ?? ""}
        onChange={(evt) => patch({ subheading: evt.target.value })}
      />
    </>
  );
};

interface RecipeGridFieldsProps<T extends SharedSectionDraft>
  extends SectionEditorProps<T> {
  // Shown when the draft has no offset yet. Pages default to 0, the home
  // page to 1 (to skip the recipe already featured above the grid).
  defaultOffset?: number;
}

export const RecipeGridFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
  defaultOffset = 0,
}: RecipeGridFieldsProps<T>) => {
  const patch = draftPatcher(setDraft);

  return (
    <div className="grid grid-cols-2 gap-3">
      <InputField
        label="Offset (0-5)"
        type="number"
        value={draft.offset ?? defaultOffset}
        min={0}
        max={5}
        onChange={(evt) => patch({ offset: Number(evt.target.value) })}
      />
      <InputField
        label="Limit (1-3)"
        type="number"
        value={draft.limit ?? 3}
        min={1}
        max={3}
        onChange={(evt) => patch({ limit: Number(evt.target.value) })}
      />
    </div>
  );
};

const feeds = {
  recipe: {
    key: "recipeFeed",
    idsKey: "recipeIds",
    defaultMode: "random",
    options: [
      ["random", "Random"],
      ["most_recent", "Most recent"],
      ["most_liked", "Most liked"],
      ["most_viewed", "Most viewed"],
      ["most_bookmarked", "Most bookmarked"],
      ["trending", "Trending this week"],
      ["daily", "Recipe of the day"],
      ["specific", "Specific recipes"],
    ],
  },
  article: {
    key: "articleFeed",
    idsKey: "articleIds",
    defaultMode: "most_recent",
    options: [
      ["most_recent", "Most recent"],
      ["specific", "Specific articles"],
    ],
  },
} as const;

type AnyFeed = { mode: string; limit: number } & Partial<
  Record<"recipeIds" | "articleIds", number[]>
>;

const FeedFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
  type,
}: SectionEditorProps<T> & { type: keyof typeof feeds }) => {
  const { key, idsKey, defaultMode, options } = feeds[type];
  const feed = draft[key] as AnyFeed | undefined;

  const update = (next: Partial<AnyFeed>, fallbackMode: string) =>
    setDraft((prev) => {
      const current = prev?.[key] as AnyFeed | undefined;
      return {
        ...prev!,
        [key]: {
          mode: current?.mode ?? fallbackMode,
          [idsKey]: current?.[idsKey] ?? [],
          limit: current?.limit ?? 6,
          ...next,
        },
      };
    });

  return (
    <>
      <SelectField
        label={`${type === "recipe" ? "Recipe" : "Article"} source`}
        value={feed?.mode ?? defaultMode}
        options={options}
        onChange={(mode) => update({ mode }, mode)}
      />
      {feed?.mode === "specific" ? (
        <IdsField
          label={`${type === "recipe" ? "Recipe" : "Article"} IDs (comma-separated)`}
          ids={feed[idsKey] ?? []}
          onChange={(ids) => update({ [idsKey]: ids }, "specific")}
        />
      ) : (
        <>
          <InputField
            label={`Fetched ${type}s count`}
            type="number"
            min={1}
            max={24}
            value={feed?.limit ?? 6}
            onChange={(evt) =>
              update({ limit: Number(evt.target.value) }, defaultMode)
            }
          />
          {type === "recipe" && (
            <RecipeFilterFields
              feed={draft.recipeFeed}
              onChange={(next) => update(next, defaultMode)}
            />
          )}
        </>
      )}
    </>
  );
};

const difficultyOptions = [
  ["any", "Any"],
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;

const RecipeFilterFields = ({
  feed,
  onChange,
}: {
  feed: SharedSectionDraft["recipeFeed"];
  onChange: (
    next: Partial<NonNullable<SharedSectionDraft["recipeFeed"]>>,
  ) => void;
}) => (
  <div className="grid grid-cols-2 gap-3">
    <InputField
      label="Max time (min, optional)"
      type="number"
      min={1}
      max={1440}
      value={feed?.maxTime ?? ""}
      onChange={(evt) =>
        onChange({ maxTime: Number(evt.target.value) || undefined })
      }
    />
    <SelectField
      label="Difficulty"
      value={feed?.difficulty ?? "any"}
      options={difficultyOptions}
      onChange={(value) =>
        onChange({
          difficulty:
            value === "any"
              ? undefined
              : (value as NonNullable<typeof feed>["difficulty"]),
        })
      }
    />
  </div>
);

export const RecipeFeedFields = <T extends SharedSectionDraft>(
  props: SectionEditorProps<T>,
) => <FeedFields {...props} type="recipe" />;

export const ArticleFeedFields = <T extends SharedSectionDraft>(
  props: SectionEditorProps<T>,
) => <FeedFields {...props} type="article" />;

const taxonomyOptions = [
  ["categories", "Categories"],
  ["cuisines", "Cuisines"],
] as const;

export const TaxonomyGridFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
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
    </>
  );
};

export const RecipesGroupFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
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

export const FaqFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const patch = draftPatcher(setDraft);
  const items = draft.items ?? [];
  const setItem = (index: number, next: Partial<(typeof items)[number]>) =>
    patch({
      items: items.map((item, i) =>
        i === index ? { ...item, ...next } : item,
      ),
    });

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="space-y-2 rounded-lg border p-3">
          <InputField
            label={`Question ${index + 1}`}
            value={item.question}
            onChange={(evt) => setItem(index, { question: evt.target.value })}
          />
          <Field label="Answer">
            {(id) => (
              <Textarea
                id={id}
                value={item.answer}
                onChange={(evt) => setItem(index, { answer: evt.target.value })}
              />
            )}
          </Field>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              patch({ items: items.filter((_, i) => i !== index) })
            }
          >
            Remove question
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          patch({ items: [...items, { question: "", answer: "" }] })
        }
      >
        Add question
      </Button>
    </div>
  );
};

const calloutOptions = [
  ["tip", "Tip"],
  ["note", "Note"],
  ["warning", "Warning"],
] as const;

export const CalloutFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <SelectField
        label="Variant"
        value={draft.variant ?? "tip"}
        options={calloutOptions}
        onChange={(variant) =>
          patch({ variant: variant as SharedSectionDraft["variant"] })
        }
      />
      <InputField
        label="Title (optional)"
        value={draft.title ?? ""}
        onChange={(evt) => patch({ title: evt.target.value })}
      />
      <Field label="Text">
        {(id) => (
          <Textarea
            id={id}
            value={draft.text ?? ""}
            onChange={(evt) => patch({ text: evt.target.value })}
          />
        )}
      </Field>
    </>
  );
};

export const VideoFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const patch = draftPatcher(setDraft);

  return (
    <>
      <InputField
        label="YouTube link"
        value={draft.url ?? ""}
        onChange={(evt) => patch({ url: evt.target.value })}
      />
      <InputField
        label="Caption"
        value={draft.title ?? ""}
        onChange={(evt) => patch({ title: evt.target.value })}
      />
    </>
  );
};
