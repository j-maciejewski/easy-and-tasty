import { useFormContext } from "react-hook-form";

import {
  Checkbox,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { DIET_LABELS, DIETS, normalizeDiets, VEGAN_IMPLIES } from "@/constants";
import { BUDGETS, DIFFICULTIES } from "@/constants/recipeEnums";
import { capitalize } from "@/utils/dashboard";

import { FormSection } from "../shared";
import type { RecipeFormValues } from "./types";

const numberFields = [
  { name: "servings", label: "Servings", min: 1, optional: false },
  { name: "time", label: "Total time (min)", min: 1, optional: false },
  { name: "prepTime", label: "Prep time (min)", min: 1, optional: true },
  { name: "cookTime", label: "Cook time (min)", min: 0, optional: true },
] as const;

export const DetailsSection = () => {
  const form = useFormContext<RecipeFormValues>();

  return (
    <FormSection title="Details">
      <FormField
        control={form.control}
        name="difficulty"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Difficulty</FormLabel>
            <Select
              onValueChange={(val) => {
                if (!val) return;
                field.onChange(val);
              }}
              value={field.value}
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {DIFFICULTIES.map((value) => (
                  <SelectItem key={value} value={value}>
                    {capitalize(value)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="budget"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Budget (optional)</FormLabel>
            <Select
              onValueChange={(val) => {
                if (!val) return;
                field.onChange(val === "none" ? null : val);
              }}
              value={field.value ?? "none"}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="none">Not set</SelectItem>
                {BUDGETS.map((value) => (
                  <SelectItem key={value} value={value}>
                    {capitalize(value)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-2 gap-4">
        {numberFields.map(({ name, label, min, optional }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            // The total carries the "shorter than prep and cook" error
            rules={{ deps: ["time"] }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    min={min}
                    step={1}
                    value={field.value ?? ""}
                    onChange={({ target }) =>
                      field.onChange(
                        target.value === "" && optional
                          ? null
                          : Number(target.value),
                      )
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
      </div>
      <FormField
        control={form.control}
        name="diets"
        render={({ field }) => (
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm leading-none font-medium">
              Diet
            </legend>
            {DIETS.map((diet) => (
              <div key={diet} className="flex items-center gap-2">
                <Checkbox
                  id={`diet-${diet}`}
                  checked={field.value.includes(diet)}
                  disabled={
                    field.value.includes("vegan") &&
                    VEGAN_IMPLIES.includes(diet)
                  }
                  onCheckedChange={(checked) =>
                    field.onChange(
                      normalizeDiets(
                        checked
                          ? [...field.value, diet]
                          : field.value.filter((value) => value !== diet),
                      ),
                    )
                  }
                />
                <Label htmlFor={`diet-${diet}`} className="font-normal">
                  {DIET_LABELS[diet]}
                </Label>
              </div>
            ))}
          </fieldset>
        )}
      />
    </FormSection>
  );
};
