import {
  type Dispatch,
  type SetStateAction,
  useEffect,
  useId,
  useState,
} from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  type PageSection,
  pageSectionTypeEnum,
} from "@/constants/pageSections";
import { cn } from "@/lib/utils";

import {
  ArticleFeedFields,
  BannerFields,
  HeadingFields,
  RecipeFeedFields,
  RecipeGridFields,
} from "../../sections/editors";
import { MarkdownFields } from "./editors";
import { sectionLabels } from "./helpers";
import type { SectionDraft } from "./types";

const recipeFeedTypes: PageSection["type"][] = [
  "recipe_full_card",
  "recipe_grid",
  "recipe_carousel",
  "scrollable_recipes",
  "recipes_list",
];

const headingTypes: PageSection["type"][] = [
  "scrollable_recipes",
  "recipes_list",
  "articles_list",
];

interface SectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditing: boolean;
  draft: SectionDraft | null;
  setDraft: Dispatch<SetStateAction<SectionDraft | null>>;
  onTypeChange: (type: PageSection["type"]) => void;
  onSave: () => void;
}

export const SectionDialog = ({
  open,
  onOpenChange,
  isEditing,
  draft,
  setDraft,
  onTypeChange,
  onSave,
}: SectionDialogProps) => {
  const [isSplit, setIsSplit] = useState(false);
  const typeId = useId();
  const isMarkdown = draft?.type === "markdown";

  // The editor remounts in write mode when the dialog reopens or the type
  // changes, so drop the widened layout with it.
  useEffect(() => {
    if (!open || !isMarkdown) setIsSplit(false);
  }, [open, isMarkdown]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[calc(100%-4rem)] overflow-auto sm:max-w-xl",
          isMarkdown && "sm:max-w-3xl",
          isMarkdown && isSplit && "sm:max-w-6xl",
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
                onValueChange={(value) =>
                  onTypeChange(value as PageSection["type"])
                }
              >
                <SelectTrigger id={typeId}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pageSectionTypeEnum.options.map((type) => (
                    <SelectItem key={type} value={type}>
                      {sectionLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {draft.type === "markdown" && (
              <MarkdownFields
                draft={draft}
                setDraft={setDraft}
                onModeChange={(mode) => setIsSplit(mode === "split")}
              />
            )}
            {draft.type === "banner" && (
              <BannerFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "recipe_grid" && (
              <RecipeGridFields draft={draft} setDraft={setDraft} />
            )}
            {recipeFeedTypes.includes(draft.type) && (
              <RecipeFeedFields draft={draft} setDraft={setDraft} />
            )}
            {draft.type === "articles_list" && (
              <ArticleFeedFields draft={draft} setDraft={setDraft} />
            )}
            {headingTypes.includes(draft.type) && (
              <HeadingFields draft={draft} setDraft={setDraft} />
            )}
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="button" onClick={onSave}>
            Save section
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
