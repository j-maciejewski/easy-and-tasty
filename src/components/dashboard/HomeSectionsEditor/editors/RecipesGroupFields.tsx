import { useId } from "react";

import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import type { taxonomyEnum } from "@/constants";
import { useCategories, useCuisines } from "@/context";

import type { DraftEditorProps } from "../types";

export const RecipesGroupFields = ({ draft, setDraft }: DraftEditorProps) => {
  const sourceId = useId();
  const slugId = useId();
  const { categories } = useCategories();
  const { cuisines } = useCuisines();
  const taxonomyOptions = [
    ...(draft.taxonomy === "categories" ? categories : cuisines).values(),
  ].filter(({ publishedAt }) => publishedAt !== null);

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
              slug: "",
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
        <Label htmlFor={slugId}>
          {draft.taxonomy === "categories" ? "Category" : "Cuisine"}
        </Label>
        <Select
          value={draft.slug ?? ""}
          onValueChange={(value) =>
            setDraft((prev) => ({
              ...prev!,
              slug: value,
            }))
          }
        >
          <SelectTrigger id={slugId}>
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {taxonomyOptions.map(({ name, slug }) => (
              <SelectItem key={slug} value={slug}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  );
};
