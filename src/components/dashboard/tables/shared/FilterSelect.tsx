import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface FilterSelectProps<T extends string> {
  label: string;
  allLabel: string;
  options: readonly { value: T; label: string }[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  className?: string;
}

export const FilterSelect = <T extends string>({
  label,
  allLabel,
  options,
  value,
  onChange,
  className,
}: FilterSelectProps<T>) => (
  <Select
    value={value ?? "all"}
    onValueChange={(next) => onChange(next === "all" ? undefined : (next as T))}
  >
    <SelectTrigger className={cn("bg-card w-40", className)} aria-label={label}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent className="bg-card">
      <SelectItem value="all">{allLabel}</SelectItem>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
