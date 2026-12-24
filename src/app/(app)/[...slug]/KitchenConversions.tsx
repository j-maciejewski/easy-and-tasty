import { type ReactNode, Suspense } from "react";

import {
  convertMeasure,
  convertOven,
  DENSITIES,
  formatFraction,
} from "@/utils";

import { LazyTinConverter, LazyUnitConverter } from "./LazyConverters";

const INGREDIENT_MEASURES = [
  ["1 cup", 1, "cup"],
  ["½ cup", 1 / 2, "cup"],
  ["1 tbsp", 1, "tbsp"],
  ["1 tsp", 1, "tsp"],
] as const;

const VOLUMES = [
  ["1 teaspoon", 1, "tsp"],
  ["1 tablespoon", 1, "tbsp"],
  ["1 Australian tablespoon", 4, "tsp"],
  ["1 US fluid ounce", 1, "fl oz"],
  ["¼ cup", 1 / 4, "cup"],
  ["⅓ cup", 1 / 3, "cup"],
  ["½ cup", 1 / 2, "cup"],
  ["1 cup", 1, "cup"],
  ["1 US pint", 1, "pint"],
  ["1 US quart", 1, "quart"],
] as const;

const WEIGHTS = [
  ["1 ounce", 1, "oz"],
  ["4 ounces", 4, "oz"],
  ["8 ounces", 8, "oz"],
  ["1 pound", 1, "lb"],
  ["2 pounds", 2, "lb"],
  ["1 stick of butter", 1 / 4, "lb"],
] as const;

const OVEN_SETTINGS = [
  [110, "Drying, slow-roast tomatoes"],
  [120, "Pavlova"],
  [140, "Meringues"],
  [150, "Slow braises, custard"],
  [160, "Shortbread, fruit cake"],
  [180, "Cakes, cookies"],
  [190, "Pies, lasagne"],
  [200, "Roast vegetables"],
  [220, "Roast potatoes, bread"],
  [230, "Flatbreads"],
  [250, "Pizza"],
] as const;

interface ConversionTableProps {
  heading: string;
  intro?: string;
  columns: string[];
  rows: ReactNode[][];
}

const ConversionTable = ({
  heading,
  intro,
  columns,
  rows,
}: ConversionTableProps) => (
  <section>
    <h2>{heading}</h2>
    {intro && <p>{intro}</p>}
    <table className="text-sm sm:text-base print:text-xs">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={String(name)}>
            <th scope="row" className="font-sans! font-normal!">
              {name}
            </th>
            {cells.map((cell, index) => (
              <td
                key={columns[index + 1]}
                className="align-middle whitespace-nowrap"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

/** The converter and tables of the kitchen conversions page, computed with the factors recipes use */
export const KitchenConversions = () => (
  <>
    <LazyUnitConverter />
    <div className="prose prose-lg prose-stone prose-headings:font-display prose-headings:tracking-tight prose-headings:font-medium max-sm:prose-td:px-1.5 max-sm:prose-th:px-1.5 print:prose-sm max-w-[68ch] print:max-w-none">
      <ConversionTable
        heading="Cups to grams"
        intro="A cup is 240 ml. What it weighs depends on what is in it."
        columns={["Ingredient", ...INGREDIENT_MEASURES.map(([label]) => label)]}
        rows={DENSITIES.map(({ name, density }) => [
          name,
          ...INGREDIENT_MEASURES.map(([, amount, unit]) =>
            convertMeasure(amount, unit, "g", density),
          ),
        ])}
      />
      <ConversionTable
        heading="Oven temperatures"
        columns={["°C", "°C fan", "°F", "Gas mark", "Often used for"]}
        rows={OVEN_SETTINGS.map(([celsius, use]) => [
          celsius,
          convertOven(celsius, "°C", "°C fan"),
          convertOven(celsius, "°C", "°F"),
          formatFraction(convertOven(celsius, "°C", "gas mark")!),
          <span key="use" className="whitespace-normal">
            {use}
          </span>,
        ])}
      />
      <ConversionTable
        heading="Spoons and cups to millilitres"
        columns={["Measure", "Metric"]}
        rows={VOLUMES.map(([label, amount, unit]) => [
          label,
          convertMeasure(amount, unit, "ml", 1),
        ])}
      />
      <ConversionTable
        heading="Ounces and pounds to grams"
        columns={["Measure", "Metric"]}
        rows={WEIGHTS.map(([label, amount, unit]) => [
          label,
          convertMeasure(amount, unit, "g", 1),
        ])}
      />
    </div>
    <section
      id="tins"
      aria-labelledby="tins-heading"
      className="scroll-mt-24 space-y-6 print:hidden"
    >
      <h2
        id="tins-heading"
        className="font-display text-3xl font-medium tracking-tight"
      >
        Baking tin converter
      </h2>
      {/* Reads the recipe's tin from the URL, so it only renders in the browser */}
      <Suspense
        fallback={
          <div className="bg-muted h-174 max-w-[68ch] rounded-3xl sm:h-108" />
        }
      >
        <LazyTinConverter />
      </Suspense>
    </section>
  </>
);
