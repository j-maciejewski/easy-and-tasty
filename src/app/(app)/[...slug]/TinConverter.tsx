"use client";

import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";

import { UnitSwitch } from "@/components/app";
import { Input, Label } from "@/components/ui";
import { useUnits } from "@/context";
import {
  convertTinSize,
  getTinFactor,
  parseNumber,
  parseTinParam,
  type TinShape,
  type Units,
} from "@/utils";

import { SelectField } from "./SelectField";

const SHAPES: Record<TinShape, string> = {
  round: "Round",
  square: "Square",
  rectangular: "Rectangular",
};

const SIZES = {
  metric: { unit: "cm", min: 5, max: 60 },
  us: { unit: "in", min: 2, max: 24 },
} as const;

/** What the reader typed, in the units it was typed in */
type TinFields = { shape: TinShape; width: string; length: string };
type Fields = { units: Units; recipe: TinFields; own: TinFields };

const convertFields = (fields: Fields, units: Units): Fields => {
  if (fields.units === units) return fields;
  const convertText = (text: string) => {
    const size = parseNumber(text);
    return size === null
      ? text
      : String(convertTinSize(size, SIZES[units].unit));
  };
  const convertTin = ({ shape, width, length }: TinFields) => ({
    shape,
    width: convertText(width),
    length: convertText(length),
  });
  return {
    units,
    recipe: convertTin(fields.recipe),
    own: convertTin(fields.own),
  };
};

const getInitialFields = (param: string | null): Fields => {
  const tin = parseTinParam(param);
  if (!tin) {
    return {
      units: "metric",
      recipe: { shape: "round", width: "20", length: "30" },
      own: { shape: "round", width: "23", length: "33" },
    };
  }
  const recipe = {
    shape: tin.shape,
    width: String(tin.width),
    length: tin.shape === "rectangular" ? String(tin.length) : "30",
  };
  return { units: "metric", recipe, own: recipe };
};

interface TinFieldsetProps {
  legend: string;
  tin: TinFields;
  unit: string;
  onChange: (tin: TinFields) => void;
}

const TinFieldset = ({ legend, tin, unit, onChange }: TinFieldsetProps) => {
  const id = useId();
  const sizes = {
    round: { width: "Diameter" },
    square: { width: "Side" },
    rectangular: { width: "Width", length: "Length" },
  }[tin.shape];

  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-medium">{legend}</legend>
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-full">
          <SelectField
            label="Shape"
            value={tin.shape}
            onChange={(shape) => onChange({ ...tin, shape: shape as TinShape })}
            options={SHAPES}
          />
        </div>
        {Object.entries(sizes).map(([side, label]) => (
          <div key={side} className="space-y-2">
            <Label htmlFor={`${id}-${side}`}>
              {label} ({unit})
            </Label>
            <Input
              id={`${id}-${side}`}
              value={tin[side as "width" | "length"]}
              onChange={(event) =>
                onChange({ ...tin, [side]: event.target.value })
              }
              inputMode="decimal"
              autoComplete="off"
              maxLength={6}
              className="h-11 md:text-base"
            />
          </div>
        ))}
      </div>
    </fieldset>
  );
};

const TinForm = ({ param }: { param: string | null }) => {
  const units = useUnits();
  const { unit, min, max } = SIZES[units];
  const [typed, setTyped] = useState(() => getInitialFields(param));
  const fields = convertFields(typed, units);

  const parseTin = ({ shape, width, length }: TinFields) => {
    const tin = {
      shape,
      width: parseNumber(width) ?? 0,
      length: parseNumber(length) ?? 0,
    };
    const sides =
      shape === "rectangular" ? [tin.width, tin.length] : [tin.width];
    return sides.every((side) => side >= min && side <= max) ? tin : null;
  };

  const getResult = () => {
    const recipe = parseTin(fields.recipe);
    const own = parseTin(fields.own);
    if (!recipe || !own) return `Enter sizes from ${min} to ${max} ${unit}`;
    const factor = getTinFactor(recipe, own);
    return factor === 1
      ? "Use the ingredients as they are"
      : `Use ${factor} times the ingredients`;
  };

  return (
    <div className="bg-muted max-w-[68ch] space-y-5 rounded-3xl p-5 text-lg md:p-6">
      {/* The switch has the panel's colour, so it needs its own edge here */}
      <UnitSwitch className="border-input-border w-fit border" />
      <div className="grid gap-6 sm:grid-cols-2">
        <TinFieldset
          legend="The recipe’s tin"
          tin={fields.recipe}
          unit={unit}
          onChange={(recipe) => setTyped({ ...fields, recipe })}
        />
        <TinFieldset
          legend="Your tin"
          tin={fields.own}
          unit={unit}
          onChange={(own) => setTyped({ ...fields, own })}
        />
      </div>
      <output className="font-display block text-3xl font-medium tracking-tight">
        {getResult()}
      </output>
      <p className="text-muted-foreground text-base">
        This fills your tin to the same depth. A deeper or shallower batter
        changes the baking time, so check earlier or later.
      </p>
    </div>
  );
};

export const TinConverter = () => {
  const param = useSearchParams().get("tin");
  // Keyed, so arriving from another recipe starts with that recipe's tin
  return <TinForm key={param} param={param} />;
};
