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
import type { taxonomyEnum } from "@/constants/homeSections";

import { HeadingFields } from "../../sections/editors";
import type { DraftEditorProps } from "../types";

export const TaxonomyGridFields = ({ draft, setDraft }: DraftEditorProps) => {
  const sourceId = useId();
  const limitId = useId();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={sourceId}>Source</Label>
        <Select
          value={draft.taxonomy ?? "categories"}
          onValueChange={(value) =>
            setDraft((prev) => ({
              ...prev!,
              taxonomy: value as (typeof taxonomyEnum.options)[number],
            }))
          }
        >
          <SelectTrigger id={sourceId}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="categories">Categories</SelectItem>
            <SelectItem value="cuisines">Cuisines</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor={limitId}>Items count</Label>
        <Input
          id={limitId}
          type="number"
          min={1}
          max={24}
          value={draft.limit ?? 6}
          onChange={(evt) =>
            setDraft((prev) => ({
              ...prev!,
              limit: Number(evt.target.value),
            }))
          }
        />
      </div>
      <HeadingFields draft={draft} setDraft={setDraft} />
    </>
  );
};
