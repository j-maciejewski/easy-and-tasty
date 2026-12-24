import { Plus, X } from "lucide-react";
import { useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { COURSE_LABELS, COURSES, type Course } from "@/constants";

import { SortableList } from "../../SortableList";
import { FormSection } from "../shared";
import { type PickedRecipe, RecipePickerDialog } from "./RecipePickerDialog";
import type { MenuFormValues } from "./types";

interface RecipesFieldProps {
  /** The form keeps only ids and courses, so titles come from here and the picker */
  savedRecipes: PickedRecipe[];
}

export const RecipesField = ({ savedRecipes }: RecipesFieldProps) => {
  const form = useFormContext<MenuFormValues>();
  const recipes = useWatch({ control: form.control, name: "recipes" });
  const [pickedRecipes, setPickedRecipes] = useState<PickedRecipe[]>([]);
  const [isPickerOpen, setPickerOpen] = useState(false);
  const recipeById = new Map(
    [...pickedRecipes, ...savedRecipes].map((recipe) => [recipe.id, recipe]),
  );

  const setRecipes = (next: MenuFormValues["recipes"]) =>
    form.setValue("recipes", next, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

  const handleAdd = (recipe: PickedRecipe) => {
    setPickedRecipes((prev) => [...prev, recipe]);
    setRecipes([
      ...recipes,
      { id: recipe.id, course: recipes.at(-1)?.course ?? "starter" },
    ]);
  };

  const { errors } = form.formState;

  return (
    <FormSection
      title="Recipes"
      description="Shown grouped by course, in this order within each course"
      action={
        <Button
          type="button"
          variant="outline"
          onClick={() => setPickerOpen(true)}
        >
          <Plus />
          Add recipes
        </Button>
      }
    >
      <div className="space-y-2">
        {recipes.length > 0 ? (
          <SortableList
            items={recipes.map((recipe) => ({
              ...recipe,
              id: String(recipe.id),
            }))}
            onReorder={(items) =>
              setRecipes(
                items.map(({ id, course }) => ({ id: Number(id), course })),
              )
            }
            className="min-w-0 space-y-2 rounded-lg border p-3"
            itemClassName="bg-card rounded-md border"
            renderItem={({ course }, index, dragHandle) => {
              const { id } = recipes[index]!;
              const recipe = recipeById.get(id);
              const title = recipe?.title ?? `Recipe ${id}`;

              return (
                <div className="flex items-center gap-2 px-3 py-2">
                  {dragHandle}
                  <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{title}</p>
                      {recipe && !recipe.publishedAt && (
                        <p className="text-muted-foreground text-xs">
                          Draft, hidden on the site
                        </p>
                      )}
                    </div>
                    <Select
                      value={course}
                      onValueChange={(value) =>
                        setRecipes(
                          recipes.map((item) =>
                            item.id === id
                              ? { id, course: value as Course }
                              : item,
                          ),
                        )
                      }
                    >
                      <SelectTrigger
                        aria-label={`Course for ${title}`}
                        className="w-32 shrink-0"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {COURSES.map((option) => (
                          <SelectItem key={option} value={option}>
                            {COURSE_LABELS[option]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${title}`}
                    onClick={() =>
                      setRecipes(recipes.filter((item) => item.id !== id))
                    }
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              );
            }}
          />
        ) : (
          <p className="text-muted-foreground text-sm">No recipes added yet.</p>
        )}
        {(errors.recipes?.message ?? errors.recipes?.root?.message) && (
          <p role="alert" className="text-destructive text-sm">
            {errors.recipes?.message ?? errors.recipes?.root?.message}
          </p>
        )}
      </div>
      <RecipePickerDialog
        open={isPickerOpen}
        onOpenChange={setPickerOpen}
        addedIds={recipes.map(({ id }) => id)}
        onAdd={handleAdd}
      />
    </FormSection>
  );
};
