import { describe, expect, it } from "vitest";

import {
  convertIngredient,
  convertMeasure,
  convertOven,
  convertTemperatures,
  DENSITIES,
  findTemperatures,
  leadingAmountEnd,
} from "./convertUnits";
import { scaleIngredient } from "./scaleIngredient";

describe("convertIngredient to US", () => {
  it.each([
    // Weights
    ["30 g Parmesan", "1 oz Parmesan"],
    ["100 g Parmesan", "3½ oz Parmesan"],
    ["200 g spaghetti", "7 oz spaghetti"],
    ["200g spaghetti", "7 oz spaghetti"],
    ["250 g strong white bread flour", "9 oz strong white bread flour"],
    ["450 g beef mince", "1 lb beef mince"],
    ["500 g beef mince", "1 lb 2 oz beef mince"],
    ["600 g beef mince", "1 lb 5 oz beef mince"],
    ["1 kg potatoes", "2¼ lb potatoes"],
    ["1.5 kg pork shoulder", "3¼ lb pork shoulder"],
    // Volumes
    ["2.5 ml almond extract", "½ tsp almond extract"],
    ["10 ml vinegar", "2 tsp vinegar"],
    ["15 ml vinegar", "1 tbsp vinegar"],
    ["20 ml vinegar", "1 tbsp + 1 tsp vinegar"],
    ["50 ml milk", "3½ tbsp milk"],
    ["60 ml milk", "¼ cup milk"],
    ["100 ml milk", "⅓ cup + 1 tbsp milk"],
    ["200 ml milk", "¾ cup + 1 tbsp milk"],
    ["250 ml milk", "1 cup milk"],
    ["2 dl milk", "¾ cup + 1 tbsp milk"],
    ["350 ml milk", "1½ cups milk"],
    ["1 litre water", "4¼ cups water"],
    ["2 litres water", "2 quarts water"],
    // Small weights with a known density
    ["7 g fast-action dried yeast", "2¼ tsp fast-action dried yeast"],
    ["15 g butter, melted", "1 tbsp butter, melted"],
    ["25 g caster sugar", "2 tbsp caster sugar"],
    ["10 g kombu", "0.35 oz kombu"],
    // Ranges
    ["100–150 g rice", "3½–5¼ oz rice"],
    ["1-1.5 kg chicken", "2¼–3¼ lb chicken"],
    ["15–30 ml milk", "1–2 tbsp milk"],
    // Amounts that aren't first
    ["About 500 ml oil, for frying", "About 2 cups oil, for frying"],
    ["1 onion (about 150 g), diced", "1 onion (about 5¼ oz), diced"],
    ["4 thighs (about 150 g each)", "4 thighs (about 5¼ oz each)"],
    ["2 x 200 g salmon fillets", "2 x 7 oz salmon fillets"],
    [
      "60 g butter, plus 15 g for the tin",
      "2 oz butter, plus ½ oz for the tin",
    ],
    [
      "190 ml warm water (about 38°C)",
      "¾ cup + 1 tbsp warm water (about 100°F)",
    ],
  ])("%s → %s", (text, expected) => {
    expect(convertIngredient(text, "us")).toBe(expected);
  });

  it("keeps the equivalent that already fits instead of converting", () => {
    expect(convertIngredient("200 g (7 oz) feta", "us")).toBe("7 oz feta");
    expect(convertIngredient("250 g / 9 oz flour", "us")).toBe("9 oz flour");
    expect(convertIngredient("2 tbsp (30 ml) olive oil", "us")).toBe(
      "2 tbsp olive oil",
    );
    expect(convertIngredient("1 tbsp (about 10 g) ginger", "us")).toBe(
      "1 tbsp ginger",
    );
    expect(convertIngredient("10 g (2 tsp) fine salt", "us")).toBe(
      "2 tsp fine salt",
    );
    expect(
      convertIngredient("1 tsp amchur (or 1 tbsp / 15 ml lemon juice)", "us"),
    ).toBe("1 tsp amchur (or 1 tbsp lemon juice)");
  });

  it.each([
    "2 eggs",
    "1/2 lemon",
    "2–3 cloves garlic",
    "1 1/2 tbsp soy sauce",
    "¼ tsp salt",
    "A pinch of salt",
    "Salt, to taste",
    "1 cup flour",
    "1 lb 2 oz beef",
    "3 cm piece of ginger",
    "10 x 10 cm piece of kelp",
    "100% cocoa",
    "500 grapes",
    "2 large glasses",
    "150-100 g rice",
    "Large pinch (about 0.3 g) of saffron",
    // Pack and tin sizes
    "400 g tin chopped tomatoes",
    "2 x 400 g tins black beans, drained",
    "400 ml can coconut milk",
    "7 g sachet fast-action dried yeast",
    "1 tin (397 g) condensed milk",
    "2 bottles (750 ml each) red wine",
    "1 (400 g) tin chickpeas",
  ])("leaves %s as written", (text) => {
    expect(convertIngredient(text, "us")).toBe(text);
  });
});

describe("convertIngredient to metric", () => {
  it.each([
    ["8 oz cheddar", "225 g cheddar"],
    ["8-ounce steak", "225 g steak"],
    ["1 lb 2 oz beef", "510 g beef"],
    ["2 pounds potatoes", "905 g potatoes"],
    ["3 lbs potatoes", "1.35 kg potatoes"],
    ["1/2 cup milk", "120 ml milk"],
    ["1 1/2 cups milk", "360 ml milk"],
    ["2–3 cups stock", "480–720 ml stock"],
    ["4 fl oz cream", "120 ml cream"],
    ["1 quart stock", "960 ml stock"],
    ["1 cup all-purpose flour, sifted", "125 g all-purpose flour, sifted"],
    ["1 cup packed brown sugar", "215 g packed brown sugar"],
    ["½ cup unsalted butter", "115 g unsalted butter"],
    ["200 g (7 oz) feta", "200 g feta"],
    ["1 cup (240 ml) milk", "240 ml milk"],
  ])("%s → %s", (text, expected) => {
    expect(convertIngredient(text, "metric")).toBe(expected);
  });

  it("only uses a density for exactly that ingredient", () => {
    expect(convertIngredient("1 cup butter beans", "metric")).toBe(
      "240 ml butter beans",
    );
    expect(convertIngredient("1 cup rice vinegar", "metric")).toBe(
      "240 ml rice vinegar",
    );
    expect(convertIngredient("1 cup rice flour", "metric")).toBe(
      "240 ml rice flour",
    );
  });

  it.each([
    "200 g spaghetti",
    "2 tbsp (30 ml) olive oil",
    "1 onion (about 150 g), diced",
    "1 (14 oz) can tomatoes",
    "190 ml warm water (about 38°C)",
  ])("leaves %s as written", (text) => {
    expect(convertIngredient(text, "metric")).toBe(text);
  });
});

it("converts what scaling returns", () => {
  const scaled = (text: string, factor: number) =>
    convertIngredient(scaleIngredient(text, factor), "us");
  expect(scaled("200 g spaghetti", 2)).toBe("14 oz spaghetti");
  expect(scaled("750 g potatoes", 2)).toBe("3¼ lb potatoes");
  expect(scaled("2 tbsp (30 ml) olive oil", 2)).toBe("4 tbsp olive oil");
  expect(scaled("400 g tin tomatoes", 1)).toBe("400 g tin tomatoes");
});

it("finds the end of the leading amount in either system", () => {
  const amount = (text: string) => text.slice(0, leadingAmountEnd(text));
  expect(amount("200 g spaghetti")).toBe("200 g");
  expect(amount("7 oz spaghetti")).toBe("7 oz");
  expect(amount("1 lb 2 oz beef")).toBe("1 lb 2 oz");
  expect(amount("¾ cup + 1 tbsp milk")).toBe("¾ cup + 1 tbsp");
  expect(amount("1 tbsp + 1 tsp vinegar")).toBe("1 tbsp + 1 tsp");
  expect(amount("3½–5¼ oz rice")).toBe("3½–5¼ oz");
  expect(amount("2 eggs")).toBe("2");
  expect(amount("Salt")).toBe("");
});

describe("convertTemperatures", () => {
  it.each([
    // Oven dials
    [
      "Heat the oven to 180°C (160°C fan).",
      "Heat the oven to 350°F (325°F fan).",
    ],
    ["Bake at 200 °C.", "Bake at 400°F."],
    ["Preheat the oven to 220 degrees C", "Preheat the oven to 425°F"],
    ["Bake at 180C for 20 minutes", "Bake at 350°F for 20 minutes"],
    ["Keep warm in a 100°C oven.", "Keep warm in a 200°F oven."],
    // Thermometers
    ["Heat the oil to 170°C.", "Heat the oil to 340°F."],
    ["Keep the oil at 175–180°C.", "Keep the oil at 345–355°F."],
    ["until the centre reaches 74°C", "until the centre reaches 165°F"],
    ["Bake until 71°C inside", "Bake until 160°F inside"],
    ["until the syrup reaches 100°C", "until the syrup reaches 212°F"],
    ["Medium-rare is 52–54°C", "Medium-rare is 126–129°F"],
    ["frozen at -20°C", "frozen at -4°F"],
    // Differences
    ["lower the oven by 20°C", "lower the oven by 36°F"],
    ["will rise by about 3–5°C", "will rise by about 5–9°F"],
    // Already in both
    ["Bake at 180°C (350°F).", "Bake at 350°F."],
    ["Bake at 180°C/350°F.", "Bake at 350°F."],
    // Not temperatures
    [
      "Bake for 20 minutes in a 23 cm tin",
      "Bake for 20 minutes in a 23 cm tin",
    ],
    ["Add 200 g carrots and 2 Cs", "Add 200 g carrots and 2 Cs"],
  ])("%s → %s", (text, expected) => {
    expect(convertTemperatures(text, "us")).toBe(expected);
  });

  it.each([
    ["Bake at 350°F.", "Bake at 180°C."],
    ["Bake at 425°F for 10 minutes", "Bake at 220°C for 10 minutes"],
    ["Fry at 350°F", "Fry at 175°C"],
    ["until 165°F inside", "until 74°C inside"],
    ["Bake at 350°F (180°C).", "Bake at 180°C."],
    [
      "Heat the oven to 180°C (160°C fan).",
      "Heat the oven to 180°C (160°C fan).",
    ],
  ])("%s → %s", (text, expected) => {
    expect(convertTemperatures(text, "metric")).toBe(expected);
  });

  it("reports where each temperature is", () => {
    expect(findTemperatures("Oven at 180°C.")).toMatchObject([
      { start: 8, end: 13, metric: "180°C", us: "350°F" },
    ]);
  });
});

describe("convertMeasure", () => {
  it.each([
    [1, "cup", "g", 0.52, "125 g"],
    [1, "tbsp", "g", 1.42, "21 g"],
    [125, "g", "cup", 0.52, "1 cup"],
    [100, "g", "cup", 0.52, "0.8 cup"],
    [500, "g", "cup", 0.52, "4 cups"],
    [1.5, "tbsp", "tsp", 1, "4½ tsp"],
    [1, "tsp", "tbsp", 1, "⅓ tbsp"],
    [1, "cup", "ml", 1, "240 ml"],
    [1, "l", "cup", 1, "4¼ cups"],
    [250, "ml", "fl oz", 1, "8⅓ fl oz"],
    [1, "oz", "g", 1, "28 g"],
    [1, "lb", "g", 1, "454 g"],
    [1, "lb", "kg", 1, "0.454 kg"],
    [100, "g", "oz", 1, "3.5 oz"],
    [2, "lb", "oz", 1, "32 oz"],
  ] as const)(
    "%s %s in %s at %s → %s",
    (amount, from, to, density, expected) => {
      expect(convertMeasure(amount, from, to, density)).toBe(expected);
    },
  );

  it("agrees with the recipe unit switch", () => {
    for (const { name, density, pattern } of DENSITIES) {
      if (!pattern) continue;
      const line = name.replace(/^(.+) or caster/, "$1").toLowerCase();
      expect(convertIngredient(`1 cup ${line}`, "metric")).toBe(
        `${convertMeasure(1, "cup", "g", density)} ${line}`,
      );
    }
  });
});

describe("convertOven", () => {
  it.each([
    [180, "°C", "°F", 350],
    [160, "°C fan", "°F", 350],
    [180, "°C", "°C fan", 160],
    [180, "°C", "gas mark", 4],
    [120, "°C", "gas mark", 0.5],
    [425, "°F", "°C", 220],
    [425, "°F", "°C fan", 200],
    [475, "°F", "gas mark", 9],
    [6, "gas mark", "°C", 200],
    [6, "gas mark", "°F", 400],
    [12, "gas mark", "°C", null],
    [300, "°C", "gas mark", null],
  ] as const)("%s %s in %s → %s", (value, from, to, expected) => {
    expect(convertOven(value, from, to)).toBe(expected);
  });
});
