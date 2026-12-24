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

import { FormSection } from "../shared";
import type { RecipeFormValues } from "./types";

const numberFields = [
  { name: "time", label: "Time (min)" },
  { name: "servings", label: "Servings" },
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
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-2 gap-4">
        {numberFields.map(({ name, label }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    min={1}
                    step={1}
                    value={field.value}
                    onChange={(e) => field.onChange(Number(e.target.value))}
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
