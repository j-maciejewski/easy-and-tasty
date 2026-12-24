import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Check, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";
import { useTRPC } from "@/trpc/react";

import { SearchBar } from "../../tables/shared/SearchBar";

export type PickedRecipe = {
  id: number;
  title: string;
  publishedAt: Date | null;
};

interface RecipePickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addedIds: number[];
  onAdd: (recipe: PickedRecipe) => void;
}

export const RecipePickerDialog = ({
  open,
  onOpenChange,
  addedIds,
  onAdd,
}: RecipePickerDialogProps) => {
  const api = useTRPC();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query.trim()), 300);

    return () => clearTimeout(handler);
  }, [query]);

  const { data, error } = useQuery(
    api.authorized.recipe.getRecipes.queryOptions(
      {
        title: debouncedQuery,
        status: "published",
        orderBy: "title",
        orderDir: "asc",
        limit: 20,
      },
      { enabled: open, placeholderData: keepPreviousData },
    ),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[calc(100%-4rem)] flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add recipes</DialogTitle>
          <DialogDescription>
            Published recipes. Search to narrow the list.
          </DialogDescription>
        </DialogHeader>
        <SearchBar
          placeholder="Search recipes"
          value={query}
          onChange={setQuery}
        />
        <ul className="h-80 space-y-1 overflow-y-auto">
          {data?.results.map(({ id, title, publishedAt }) => {
            const isAdded = addedIds.includes(id);

            return (
              <li key={id}>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full justify-between"
                  disabled={isAdded}
                  onClick={() => onAdd({ id, title, publishedAt })}
                >
                  <span className="truncate">{title}</span>
                  {isAdded ? <Check aria-label="Added" /> : <Plus />}
                </Button>
              </li>
            );
          })}
          {(error || data?.results.length === 0) && (
            <li className="text-muted-foreground p-3 text-sm">
              {error ? "Couldn't load recipes." : "No matching recipes."}
            </li>
          )}
        </ul>
        <Button type="button" onClick={() => onOpenChange(false)}>
          Done
        </Button>
      </DialogContent>
    </Dialog>
  );
};
