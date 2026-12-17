import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";
import { useCategories, useCuisines } from "@/context";

import { FormSection } from "../shared";
import { TaxonomyField } from "./TaxonomyField";
import type { RecipeFormValues } from "./types";

const toOptions = (items: Map<number, { id: number; name: string }>) =>
  [...items.values()].map(({ id, name }) => ({ label: name, value: id }));

export const TaxonomySection = () => {
  const form = useFormContext<RecipeFormValues>();
  const { categories } = useCategories();
  const { cuisines } = useCuisines();

  const fields = [
    { name: "cuisines", label: "Cuisines", options: toOptions(cuisines) },
    { name: "categories", label: "Categories", options: toOptions(categories) },
  ] as const;

  return (
    <FormSection title="Taxonomy">
      {fields.map(({ name, label, options }) => (
        <FormField
          key={name}
          control={form.control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              <FormControl>
                <TaxonomyField
                  label={label}
                  options={options}
                  value={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
    </FormSection>
  );
};
