import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import {
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useId,
  useState,
} from "react";
import type { z } from "zod";

import {
  GenericConfirmModal,
  GuardedDialog,
} from "@/components/dashboard/modals";
import {
  Button,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import {
  type HomeSection,
  type PageSection,
  randomRecipeFeed,
} from "@/constants";
import { cn } from "@/lib/utils";

import {
  ArticleFeedFields,
  BannerFields,
  CalloutFields,
  FaqFields,
  HeadingFields,
  RecipeFeedFields,
  RecipeGridFields,
  RecipesGroupFields,
  type SharedSectionDraft,
  TaxonomyGridFields,
  VideoFields,
} from "../../sections/editors";

type AnySection = HomeSection | PageSection;
type SectionType = AnySection["type"];

export type SectionDraftBase = SharedSectionDraft & {
  id: string;
  type: SectionType;
};

const sectionLabels: Record<SectionType, string> = {
  markdown: "Markdown",
  banner: "Banner",
  recipe_full_card: "Recipe Full Card",
  recipe_grid: "Recipe Grid",
  recipe_carousel: "Recipe Carousel",
  articles_list: "Articles List",
  cta: "Call To Action",
  scrollable_recipes: "Scrollable Recipes",
  separator: "Separator",
  recipes_list: "Recipes List",
  taxonomy_grid: "Categories / Cuisines Grid",
  recipes_group: "Category / Cuisine Recipes",
  faq: "FAQ",
  callout: "Callout",
  video: "Video",
  recent_comments: "Recent Comments",
};

export type SectionDefaults<S extends AnySection> = {
  [K in S["type"]]: Omit<Extract<S, { type: K }>, "id" | "type">;
};

export const sharedSectionDefaults = () => ({
  banner: {
    title: "New banner title",
    text: "Banner description",
    image:
      "https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjVtPEHCMkIGATz6aB7yRwcsp9XHvtgVCQZxU",
    href: "/",
  },
  recipe_full_card: { recipeFeed: randomRecipeFeed() },
  recipe_carousel: { recipeFeed: randomRecipeFeed() },
  articles_list: {
    heading: "Latest articles",
    subheading: "Stay up to date with our latest posts",
    articleFeed: { mode: "most_recent" as const, articleIds: [], limit: 6 },
  },
  scrollable_recipes: {
    heading: "Featured recipes",
    subheading: "Curated picks from the latest additions",
    recipeFeed: randomRecipeFeed(),
  },
  separator: {},
  taxonomy_grid: {
    heading: "Browse by category",
    subheading: "Pick a meal type or occasion",
    taxonomy: "categories" as const,
    limit: 6,
  },
  recipes_group: { taxonomy: "cuisines" as const, slug: "" },
  faq: {
    heading: "Frequently asked questions",
    subheading: "",
    items: [{ question: "", answer: "" }],
  },
  callout: { variant: "tip" as const, title: "", text: "" },
  video: { title: "", url: "" },
});

export const createSectionFactory =
  <S extends AnySection>(defaults: () => SectionDefaults<S>) =>
  (type: S["type"]) =>
    ({ id: crypto.randomUUID(), type, ...defaults()[type] }) as unknown as S;

export function getSectionSummary(section: AnySection) {
  const recipeMode =
    ("recipeFeed" in section && section.recipeFeed?.mode) || "random";

  switch (section.type) {
    case "markdown":
      return section.content.slice(0, 80);
    case "banner":
      return `${section.title} -> ${section.href}`;
    case "recipe_full_card":
      return `${recipeMode} | Full cards from fetched recipes`;
    case "recipe_grid":
      return `${recipeMode} | From index ${section.offset}, show ${section.limit}`;
    case "recipe_carousel":
      return `${recipeMode} | Featured carousel`;
    case "articles_list":
      return `${section.articleFeed?.mode ?? "most_recent"} | ${section.heading}`;
    case "cta":
      return `${section.title} (${section.tone})`;
    case "scrollable_recipes":
    case "recipes_list":
      return `${recipeMode} | ${section.heading}`;
    case "separator":
      return "Horizontal divider";
    case "taxonomy_grid":
      return `${section.taxonomy} | ${section.heading}`;
    case "recipes_group":
      return `${section.taxonomy} | ${section.slug}`;
    case "faq":
      return `${section.items.length} questions | ${section.heading}`;
    case "callout":
      return `${section.variant} | ${section.title || section.text.slice(0, 60)}`;
    case "video":
      return `${section.title} -> ${section.url}`;
    case "recent_comments":
      return `${section.limit} comments | ${section.heading}`;
  }
}

export function moveItem<T>(items: T[], index: number, offset: -1 | 1) {
  const nextIndex = index + offset;
  if (nextIndex < 0 || nextIndex >= items.length) return items;

  const clone = [...items];
  [clone[index], clone[nextIndex]] = [clone[nextIndex]!, clone[index]!];

  return clone;
}

interface SectionRowProps {
  section: AnySection;
  summary?: string;
  dragHandle: ReactNode;
  isFirst: boolean;
  isLast: boolean;
  canDelete?: boolean;
  onMove: (offset: -1 | 1) => void;
  onEdit: () => void;
  onDelete: () => void;
  className: string;
  actionsClassName: string;
}

export const SectionRow = ({
  section,
  summary = getSectionSummary(section),
  dragHandle,
  isFirst,
  isLast,
  canDelete = true,
  onMove,
  onEdit,
  onDelete,
  className,
  actionsClassName,
}: SectionRowProps) => {
  const actions = [
    {
      label: "Move section up",
      icon: ArrowUp,
      onClick: () => onMove(-1),
      disabled: isFirst,
    },
    {
      label: "Move section down",
      icon: ArrowDown,
      onClick: () => onMove(1),
      disabled: isLast,
    },
    { label: "Edit section", icon: Pencil, onClick: onEdit, disabled: false },
    {
      label: "Delete section",
      icon: Trash2,
      onClick: onDelete,
      disabled: !canDelete,
    },
  ];

  return (
    <div className={cn("flex items-center", className)}>
      {dragHandle}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">
          {sectionLabels[section.type]}
        </p>
        <p className="text-foreground/70 truncate text-xs">{summary}</p>
      </div>
      <div className={cn("flex items-center", actionsClassName)}>
        {actions.map(({ label, icon: Icon, onClick, disabled }) => (
          <Button
            key={label}
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onClick}
            aria-label={label}
          >
            <Icon className="size-4" />
          </Button>
        ))}
      </div>
    </div>
  );
};

const isSame = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);

interface UseSectionDraftOptions<D extends SectionDraftBase, S extends D> {
  schema: z.ZodType<S>;
  createDefault: (type: D["type"]) => S;
  defaultType: D["type"];
  onSave: (section: S, editingId: string | null) => void;
  onError: (message: string) => void;
}

export function useSectionDraft<D extends SectionDraftBase, S extends D>({
  schema,
  createDefault,
  defaultType,
  onSave,
  onError,
}: UseSectionDraftOptions<D, S>) {
  const [draft, setDraft] = useState<D | null>(null);
  const [openedDraft, setOpenedDraft] = useState<D | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  function openDialog(nextDraft: D, id: string | null) {
    setDraft(nextDraft);
    setOpenedDraft(nextDraft);
    setEditingId(id);
    setOpen(true);
  }

  function onSaveDraft() {
    if (!draft) return;

    const parsed = schema.safeParse(draft);

    if (!parsed.success) {
      onError(parsed.error.issues[0]?.message ?? "Invalid section data.");
      return;
    }

    onSave(parsed.data, editingId);
    setOpen(false);
    setEditingId(null);
    setDraft(null);
  }

  const hasContent =
    !!draft && !isSame(draft, { ...createDefault(draft.type), id: draft.id });

  return {
    openAdd: () => openDialog(createDefault(defaultType), null),
    openEdit: (section: S) => openDialog({ ...section }, section.id),
    dialogProps: {
      open,
      onOpenChange: setOpen,
      isEditing: !!editingId,
      isDirty: editingId ? !isSame(draft, openedDraft) : hasContent,
      hasContent,
      draft,
      setDraft,
      onTypeChange: (type: D["type"]) =>
        draft && setDraft({ ...createDefault(type), id: draft.id }),
      onSave: onSaveDraft,
    },
  };
}

const recipeFeedTypes: SectionType[] = [
  "recipe_full_card",
  "recipe_grid",
  "recipe_carousel",
  "scrollable_recipes",
  "recipes_list",
];

const headingTypes: SectionType[] = [
  "scrollable_recipes",
  "recipes_list",
  "articles_list",
  "taxonomy_grid",
  "faq",
  "recent_comments",
];

interface SectionDialogProps<D extends SectionDraftBase> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditing: boolean;
  isDirty: boolean;
  /** The draft differs from the defaults of its type, so changing the type loses content. */
  hasContent: boolean;
  draft: D | null;
  setDraft: Dispatch<SetStateAction<D | null>>;
  types: readonly D["type"][];
  onTypeChange: (type: D["type"]) => void;
  onSave: () => void;
  className?: string;
  gridDefaultOffset?: number;
  // Fields for section types that only one of the editors supports
  children?: ReactNode;
}

export const SectionDialog = <D extends SectionDraftBase>({
  open,
  onOpenChange,
  isEditing,
  isDirty,
  hasContent,
  draft,
  setDraft,
  types,
  onTypeChange,
  onSave,
  className,
  gridDefaultOffset,
  children,
}: SectionDialogProps<D>) => {
  const typeId = useId();
  const [pendingType, setPendingType] = useState<D["type"] | null>(null);

  return (
    <GuardedDialog open={open} onOpenChange={onOpenChange} isDirty={isDirty}>
      <DialogContent
        className={cn(
          "max-h-[calc(100%-4rem)] overflow-auto sm:max-w-xl",
          className,
        )}
      >
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit section" : "Add section"}
          </DialogTitle>
          <DialogDescription>
            Choose a section type and fill in its content.
          </DialogDescription>
        </DialogHeader>

        {draft && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={typeId}>Section type</Label>
              <Select
                value={draft.type}
                onValueChange={(value) => {
                  if (hasContent) setPendingType(value as D["type"]);
                  else onTypeChange(value as D["type"]);
                }}
              >
                <SelectTrigger id={typeId}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {sectionLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {children}
            {draft.type === "banner" && (
              <BannerFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "recipe_grid" && (
              <RecipeGridFields
                draft={draft}
                setDraft={setDraft}
                defaultOffset={gridDefaultOffset}
              />
            )}
            {recipeFeedTypes.includes(draft.type) && (
              <RecipeFeedFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "articles_list" && (
              <ArticleFeedFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "taxonomy_grid" && (
              <TaxonomyGridFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "recipes_group" && (
              <RecipesGroupFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "callout" && (
              <CalloutFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "video" && (
              <VideoFields draft={draft} setDraft={setDraft} />
            )}
            {headingTypes.includes(draft.type) && (
              <HeadingFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "faq" && (
              <FaqFields draft={draft} setDraft={setDraft} />
            )}
          </div>
        )}

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={onSave}>
            Save section
          </Button>
        </DialogFooter>
      </DialogContent>
      <GenericConfirmModal
        title="Change section type?"
        description="The content of this section will be replaced with the defaults of the new type."
        confirmText="Change type"
        open={pendingType !== null}
        handleClose={() => setPendingType(null)}
        handleConfirm={() => pendingType && onTypeChange(pendingType)}
      />
    </GuardedDialog>
  );
};
