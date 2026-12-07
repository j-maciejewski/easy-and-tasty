import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { recipeFeedModeEnum } from "@/constants/homeSections";

import { parseIds } from "./helpers";
import type { SectionEditorProps, SharedSectionDraft } from "./types";

export const RecipeFeedFields = <T extends SharedSectionDraft>({
  draft,
  setDraft,
}: SectionEditorProps<T>) => {
  const sourceId = useId();
  const recipeIdsId = useId();
  const limitId = useId();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={sourceId}>Recipe source</Label>
        <Select
          value={draft.recipeFeed?.mode ?? "random"}
          onValueChange={(value) =>
            setDraft((prev) => ({
              ...prev!,
              recipeFeed: {
                mode: value as (typeof recipeFeedModeEnum.options)[number],
                recipeIds: prev?.recipeFeed?.recipeIds ?? [],
                limit: prev?.recipeFeed?.limit ?? 6,
              },
            }))
          }
        >
          <SelectTrigger id={sourceId}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="random">Random</SelectItem>
            <SelectItem value="most_recent">Most recent</SelectItem>
            <SelectItem value="most_liked">Most liked</SelectItem>
            <SelectItem value="most_viewed">Most viewed</SelectItem>
            <SelectItem value="most_bookmarked">Most bookmarked</SelectItem>
            <SelectItem value="trending">Trending this week</SelectItem>
            <SelectItem value="specific">Specific recipes</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {draft.recipeFeed?.mode === "specific" ? (
        <div className="space-y-2">
          <Label htmlFor={recipeIdsId}>Recipe IDs (comma-separated)</Label>
          <Input
            id={recipeIdsId}
            value={(draft.recipeFeed.recipeIds ?? []).join(", ")}
            onChange={(evt) =>
              setDraft((prev) => ({
                ...prev!,
                recipeFeed: {
                  mode: prev?.recipeFeed?.mode ?? "specific",
                  recipeIds: parseIds(evt.target.value),
                  limit: prev?.recipeFeed?.limit ?? 6,
                },
              }))
            }
          />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor={limitId}>Fetched recipes count</Label>
          <Input
            id={limitId}
            type="number"
            min={1}
            max={24}
            value={draft.recipeFeed?.limit ?? 6}
            onChange={(evt) =>
              setDraft((prev) => ({
                ...prev!,
                recipeFeed: {
                  mode: prev?.recipeFeed?.mode ?? "random",
                  recipeIds: prev?.recipeFeed?.recipeIds ?? [],
                  limit: Number(evt.target.value),
                },
              }))
            }
          />
        </div>
      )}
    </>
  );
};
