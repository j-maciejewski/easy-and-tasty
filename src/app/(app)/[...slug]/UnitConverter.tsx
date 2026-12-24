"use client";

import { useId, useState } from "react";

import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import {
  convertMeasure,
  convertOven,
  DENSITIES,
  formatFraction,
  type OvenScale,
  parseNumber,
} from "@/utils";

const VOLUMES = {
  tsp: "Teaspoons",
  tbsp: "Tablespoons",
  cup: "Cups",
  "fl oz": "Fluid ounces",
  ml: "Millilitres",
  l: "Litres",
};
const WEIGHTS = {
  g: "Grams",
  kg: "Kilograms",
  oz: "Ounces",
  lb: "Pounds",
};
const OVEN_SCALES = {
  "°C": "°C",
  "°C fan": "°C fan",
  "°F": "°F",
  "gas mark": "Gas mark",
} satisfies Record<OvenScale, string>;
const MEASURES = { ...VOLUMES, ...WEIGHTS };

const isOven = (unit: string): unit is OvenScale => unit in OVEN_SCALES;

const formatOven = (value: number, scale: string) =>
  scale === "gas mark"
    ? `Gas mark ${formatFraction(value)}`
    : `${Math.round(value)}${scale}`;

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Labels by value */
  options: Record<string, string>;
}

const SelectField = ({ label, value, onChange, options }: SelectFieldProps) => {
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

const INGREDIENTS = Object.fromEntries(
  DENSITIES.map(({ name }) => [name, name]),
);

export const UnitConverter = () => {
  const amountId = useId();
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("cup");
  const [to, setTo] = useState("g");
  const [ingredient, setIngredient] = useState(DENSITIES[0]!.name);

  const needsIngredient = !isOven(from) && from in VOLUMES !== to in VOLUMES;
  const value = parseNumber(amount);

  const changeFrom = (unit: string) => {
    setFrom(unit);
    if (isOven(unit) !== isOven(to)) {
      setTo(isOven(unit) ? (unit === "°C" ? "°F" : "°C") : "g");
    }
  };

  const getResult = () => {
    if (!value) return "Enter an amount";
    if (isOven(from) && isOven(to)) {
      const result = convertOven(value, from, to);
      return result === null ? "No such gas mark" : formatOven(result, to);
    }
    const { density } = DENSITIES.find(({ name }) => name === ingredient)!;
    return convertMeasure(value, from, to, density);
  };

  return (
    <section
      aria-label="Unit converter"
      className="bg-muted max-w-[68ch] rounded-3xl p-5 text-lg md:p-6 print:hidden"
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="space-y-2 max-sm:col-span-2">
          <Label htmlFor={amountId}>Amount</Label>
          <Input
            id={amountId}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            inputMode="decimal"
            autoComplete="off"
            maxLength={12}
            className="h-11 md:text-base"
          />
        </div>
        <SelectField
          label="From"
          value={from}
          onChange={changeFrom}
          options={{ ...MEASURES, ...OVEN_SCALES }}
        />
        <SelectField
          label="To"
          value={to}
          onChange={setTo}
          options={isOven(from) ? OVEN_SCALES : MEASURES}
        />
        {needsIngredient && (
          <div className="col-span-full">
            <SelectField
              label="Ingredient"
              value={ingredient}
              onChange={setIngredient}
              options={INGREDIENTS}
            />
          </div>
        )}
      </div>
      <output className="font-display mt-5 block text-3xl font-medium tracking-tight">
        {getResult()}
      </output>
    </section>
  );
};
