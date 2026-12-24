import { useId } from "react";

import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Labels by value */
  options: Record<string, string>;
}

export const SelectField = ({
  label,
  value,
  onChange,
  options,
}: SelectFieldProps) => {
  const id = useId();

  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="h-11! w-full text-base">
          {/* Given here because Radix only knows it once the list has mounted */}
          <SelectValue>{options[value]}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {Object.entries(options).map(([option, text]) => (
            <SelectItem key={option} value={option} className="min-h-10">
              {text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
