import { Plus, X } from "lucide-react";

import { MultiSelect } from "@/components/dashboard/MultiSelect";
import { Badge } from "@/components/ui";

interface TaxonomyFieldProps
  extends Pick<
    React.HTMLAttributes<HTMLDivElement>,
    "id" | "aria-describedby" | "aria-invalid"
  > {
  label: string;
  options: { label: string; value: number }[];
  value: number[];
  onChange: (value: number[]) => void;
}

export const TaxonomyField = ({
  label,
  options,
  value,
  onChange,
  ...props
}: TaxonomyFieldProps) => {
  return (
    <div
      {...props}
      className="flex flex-wrap gap-2 [&>div:last-child]:inline-block"
    >
      {options
        .filter((option) => value.includes(option.value))
        .map((option) => (
          <Badge
            key={option.label}
            variant="outline"
            className="bg-input hover:bg-accent h-7 cursor-pointer gap-1.5 rounded-md px-2 text-sm font-normal text-nowrap transition-colors"
            asChild
          >
            <button
              type="button"
              aria-label={`Remove ${option.label}`}
              onClick={() => {
                onChange(value.filter((_value) => option.value !== _value));
              }}
            >
              {option.label}
              <X className="text-muted-foreground size-3.5!" />
            </button>
          </Badge>
        ))}
      <MultiSelect
        label={label}
        options={options.map((option) => ({
          ...option,
          checked: value.includes(option.value),
        }))}
        toggleOption={(toggled) => {
          if (value.includes(toggled)) {
            onChange(value.filter((_value) => toggled !== _value));
          } else {
            onChange(value.concat(toggled));
          }
        }}
      >
        <div
          role="button"
          tabIndex={0}
          aria-label={`Add ${label.toLowerCase()}`}
        >
          <Badge
            variant="outline"
            className="bg-input hover:bg-accent text-muted-foreground size-7 cursor-pointer rounded-md transition-colors"
          >
            <Plus className="size-3.5!" />
          </Badge>
        </div>
      </MultiSelect>
    </div>
  );
};
