import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { cn } from "@/lib/utils";

import type { FilterSelectProps } from "./FilterSelect";

export const FilterSelectMenu = ({
  label,
  prefix,
  value,
  text,
  options,
  onChange,
  className,
}: FilterSelectProps) => (
  <Select defaultOpen value={value} onValueChange={onChange}>
    <SelectTrigger
      aria-label={label}
      className={cn(
        "bg-muted rounded-xl border-transparent px-4 data-[size=default]:h-10",
        className,
      )}
    >
      {prefix && <span className="text-muted-foreground">{prefix}</span>}
      <SelectValue>{text}</SelectValue>
    </SelectTrigger>
    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
