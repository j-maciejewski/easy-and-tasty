import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { SectionEditorProps, SharedSectionDraft } from "./types";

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
  const offsetId = useId();
  const limitId = useId();

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-2">
        <Label htmlFor={offsetId}>Offset (0-5)</Label>
        <Input
          id={offsetId}
          type="number"
          value={draft.offset ?? defaultOffset}
          min={0}
          max={5}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              offset: Number(evt.target.value),
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={limitId}>Limit (1-3)</Label>
        <Input
          id={limitId}
          type="number"
          value={draft.limit ?? 3}
          min={1}
          max={3}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              limit: Number(evt.target.value),
            }))
          }
        />
      </div>
    </div>
  );
};
