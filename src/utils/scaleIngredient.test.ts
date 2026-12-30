import { describe, expect, it } from "vitest";

import {
  formatFraction,
  parseNumber,
  parseQuantity,
  pluralize,
  scaleIngredient,
  singularize,
} from "@/utils/scaleIngredient";

describe("parseNumber", () => {
  it.each([
    ["2", 2],
    ["1.5", 1.5],
    ["1,5", 1.5],
    ["1,000", 1000],
    ["0,250", 0.25],
    ["1/2", 0.5],
    ["3 / 4", 0.75],
    ["1 1/2", 1.5],
    ["½", 0.5],
    ["1½", 1.5],
    ["1 ¼", 1.25],
    ["1⁄3", 1 / 3],
  ])("reads %s", (text, value) => {
    expect(parseNumber(text)).toBeCloseTo(value);
  });

  it("rejects zero denominators and words", () => {
    expect(parseNumber("1/0")).toBeNull();
    expect(parseNumber("1 1/0")).toBeNull();
    expect(parseNumber("some")).toBeNull();
  });
});

describe("parseQuantity", () => {
  it("reads a metric quantity and where it ends", () => {
    expect(parseQuantity("200 g spaghetti")).toEqual({
      min: 200,
      max: null,
      unit: "g",
      end: 5,
    });
  });

  it("reads units glued to the number and spelled out", () => {
    expect(parseQuantity("200g butter")?.unit).toBe("g");
    expect(parseQuantity("2 litres stock")?.unit).toBe("l");
    expect(parseQuantity("1.5 L water")?.unit).toBe("l");
    expect(parseQuantity("3 kilograms potatoes")?.unit).toBe("kg");
  });

  it("reads ranges", () => {
    expect(parseQuantity("2-3 cloves")).toMatchObject({ min: 2, max: 3 });
    expect(parseQuantity("2–3 cloves")).toMatchObject({ min: 2, max: 3 });
    expect(parseQuantity("2 to 3 cloves")).toMatchObject({ min: 2, max: 3 });
  });

  it("treats non-metric words as part of the name", () => {
    expect(parseQuantity("2 large eggs")).toMatchObject({ min: 2, unit: null });
    expect(parseQuantity("1 lemon")).toMatchObject({ unit: null, end: 1 });
    expect(parseQuantity("2 tomatoes")).toMatchObject({ max: null });
  });

  it("returns null without a leading quantity or with a reversed range", () => {
    expect(parseQuantity("Salt to taste")).toBeNull();
    expect(parseQuantity("A pinch of salt")).toBeNull();
    expect(parseQuantity("3-2 eggs")).toBeNull();
  });
});

describe("formatFraction", () => {
  it.each([
    [0.5, "½"],
    [1.5, "1½"],
    [0.3, "⅓"],
    [0.7, "⅔"],
    [2.75, "2¾"],
    [0.1, "⅛"],
    [0.01, "⅛"],
    [3, "3"],
    [2.95, "3"],
    [12.4, "12"],
  ])("formats %s as %s", (value, text) => {
    expect(formatFraction(value)).toBe(text);
  });
});

describe("pluralize and singularize", () => {
  it.each([
    ["egg", "eggs"],
    ["onion", "onions"],
    ["pinch", "pinches"],
    ["glass", "glasses"],
    ["berry", "berries"],
    ["tomato", "tomatoes"],
    ["leaf", "leaves"],
    ["chilli", "chillies"],
  ])("%s ↔ %s", (singular, plural) => {
    expect(pluralize(singular)).toBe(plural);
    expect(singularize(plural)).toBe(singular);
  });

  it("leaves words already ending in s alone when pluralising", () => {
    expect(pluralize("asparagus")).toBe("asparagus");
  });
});

describe("scaleIngredient", () => {
  it("returns the line unchanged at factor 1 or for invalid factors", () => {
    expect(scaleIngredient("1 1/2 tbsp oil", 1)).toBe("1 1/2 tbsp oil");
    expect(scaleIngredient("200 g flour", 0)).toBe("200 g flour");
    expect(scaleIngredient("200 g flour", Number.NaN)).toBe("200 g flour");
  });

  it("leaves lines without a quantity unchanged", () => {
    expect(scaleIngredient("Salt to taste", 2)).toBe("Salt to taste");
  });

  it("scales grams and normalises to kilograms", () => {
    expect(scaleIngredient("200 g spaghetti", 2.5)).toBe("500 g spaghetti");
    expect(scaleIngredient("600 g flour", 2)).toBe("1.2 kg flour");
    expect(scaleIngredient("1 kg potatoes", 0.5)).toBe("500 g potatoes");
    expect(scaleIngredient("333 g flour", 3)).toBe("1 kg flour");
    expect(scaleIngredient("0,250 kg flour", 2)).toBe("500 g flour");
    expect(scaleIngredient("200g butter", 2)).toBe("400 g butter");
  });

  it("scales millilitres and normalises to litres", () => {
    expect(scaleIngredient("750 ml stock", 2)).toBe("1.5 l stock");
    expect(scaleIngredient("1,5 l water", 0.5)).toBe("750 ml water");
    expect(scaleIngredient("2 dl cream", 2)).toBe("400 ml cream");
    expect(scaleIngredient("5 cl rum", 3)).toBe("150 ml rum");
  });

  it("rounds metric amounts to kitchen precision", () => {
    expect(scaleIngredient("5 g yeast", 1.5)).toBe("7.5 g yeast");
    expect(scaleIngredient("7 g yeast", 1.5)).toBe("11 g yeast");
    expect(scaleIngredient("3 g salt", 1.25)).toBe("4 g salt");
    expect(scaleIngredient("45 g sugar", 1.5)).toBe("68 g sugar");
    expect(scaleIngredient("250 ml milk", 0.75)).toBe("190 ml milk");
    expect(scaleIngredient("750 ml stock", 1.5)).toBe("1.15 l stock");
    expect(scaleIngredient("0.5 g saffron", 0.25)).toBe("0.1 g saffron");
  });

  it("keeps milligrams below a gram when the recipe used them", () => {
    expect(scaleIngredient("5 mg saffron", 2)).toBe("10 mg saffron");
    expect(scaleIngredient("800 mg salt", 2)).toBe("1.5 g salt");
  });

  it("scales fractions, mixed numbers and spoon measures", () => {
    expect(scaleIngredient("1 1/2 tbsp oil", 2)).toBe("3 tbsp oil");
    expect(scaleIngredient("½ tsp salt", 3)).toBe("1½ tsp salt");
    expect(scaleIngredient("1/2 lemon", 0.5)).toBe("¼ lemon");
    expect(scaleIngredient("1½ cups flour", 2)).toBe("3 cups flour");
  });

  it("scales both ends of a range", () => {
    expect(scaleIngredient("2-3 cloves garlic", 2)).toBe("4–6 cloves garlic");
    expect(scaleIngredient("100-150 g rice", 10)).toBe("1–1.5 kg rice");
    expect(scaleIngredient("1-2 pinches salt", 0.1)).toBe("⅛–¼ pinch salt");
    // Ends that round to the same amount collapse into one
    expect(scaleIngredient("1-2 pinches salt", 0.05)).toBe("⅛ pinch salt");
  });

  it("scales unitless counts and inflects the counted noun", () => {
    expect(scaleIngredient("2 eggs", 1.5)).toBe("3 eggs");
    expect(scaleIngredient("2 eggs", 0.5)).toBe("1 egg");
    expect(scaleIngredient("1 onion, diced", 2)).toBe("2 onions, diced");
    expect(scaleIngredient("1 large onion, finely chopped", 2)).toBe(
      "2 large onions, finely chopped",
    );
    expect(scaleIngredient("1 garlic clove, crushed", 2)).toBe(
      "2 garlic cloves, crushed",
    );
    expect(scaleIngredient("3 cloves garlic", 0.25)).toBe("¾ clove garlic");
    expect(scaleIngredient("1 cup flour", 2)).toBe("2 cups flour");
    expect(scaleIngredient("1 pinch of salt", 2)).toBe("2 pinches of salt");
    expect(scaleIngredient("1 tin of tomatoes", 2)).toBe("2 tins of tomatoes");
    expect(scaleIngredient("4 tomatoes", 0.25)).toBe("1 tomato");
    expect(scaleIngredient("1 can tomatoes", 2)).toBe("2 cans tomatoes");
    expect(scaleIngredient("1 pack pasta", 2)).toBe("2 packs pasta");
    expect(scaleIngredient("1 small bunch parsley", 2)).toBe(
      "2 small bunches parsley",
    );
    expect(scaleIngredient("1 pound butter", 2)).toBe("2 pounds butter");
  });

  it("follows the rounded number, not the exact one", () => {
    expect(scaleIngredient("1 onion", 11 / 10)).toBe("1 onion");
    expect(scaleIngredient("2 onions", 11 / 20)).toBe("1 onion");
    expect(scaleIngredient("1 onion", 12 / 10)).toBe("1¼ onions");
  });

  it("doesn't inflect the ingredient after an imperial abbreviation", () => {
    expect(scaleIngredient("1 lb butter", 2)).toBe("2 lb butter");
    expect(scaleIngredient("1 oz cheese", 3)).toBe("3 oz cheese");
  });

  it("only scales the count of a multiplied pack", () => {
    expect(scaleIngredient("1 x 400 g tin tomatoes", 2)).toBe(
      "2 x 400 g tins tomatoes",
    );
  });

  it("doesn't inflect abbreviations, capitalised words or long names", () => {
    expect(scaleIngredient("1 tbsp sugar", 2)).toBe("2 tbsp sugar");
    expect(scaleIngredient("1 Granny Smith", 2)).toBe("2 Granny Smith");
    expect(scaleIngredient("1 very ripe sweet mango", 2)).toBe(
      "2 very ripe sweet mango",
    );
  });

  it("scales a secondary amount in parentheses or after a slash", () => {
    expect(scaleIngredient("1 cup (240 ml) milk", 2)).toBe(
      "2 cups (480 ml) milk",
    );
    expect(scaleIngredient("250 g / 9 oz flour", 2)).toBe(
      "500 g / 18 oz flour",
    );
    expect(scaleIngredient("250 g (9 oz) flour", 0.5)).toBe(
      "125 g (4½ oz) flour",
    );
    expect(scaleIngredient("2 tbsp / 30 ml oil", 2)).toBe("4 tbsp / 60 ml oil");
  });

  it("leaves per-item sizes in parentheses alone", () => {
    expect(scaleIngredient("1 (14 oz) can tomatoes", 2)).toBe(
      "2 (14 oz) can tomatoes",
    );
    expect(scaleIngredient("1 can (400 g) tomatoes", 2)).toBe(
      "2 cans (400 g) tomatoes",
    );
    expect(scaleIngredient("1 cup (packed) brown sugar", 2)).toBe(
      "2 cups (packed) brown sugar",
    );
  });

  it("doesn't read percentages or hyphenated words as amounts", () => {
    expect(scaleIngredient("2% milk", 2)).toBe("2% milk");
    expect(scaleIngredient("1-inch piece ginger", 2)).toBe(
      "1-inch piece ginger",
    );
    expect(scaleIngredient("3-ingredient sauce", 2)).toBe("3-ingredient sauce");
    expect(scaleIngredient("12-inch tortillas", 2)).toBe("12-inch tortillas");
    expect(scaleIngredient("2-3 cups flour", 2)).toBe("4–6 cups flour");
  });

  it.each([
    ["1 onion (about 150 g), diced", "2 onions (about 300 g), diced"],
    ["3 tbsp (about 40 g) sugar", "6 tbsp (about 80 g) sugar"],
    [
      "150 ml lime juice (from about 6 limes)",
      "300 ml lime juice (from about 12 limes)",
    ],
    [
      "2 tbsp (30 ml) lemon juice (from 1 lemon)",
      "4 tbsp (60 ml) lemon juice (from 2 lemons)",
    ],
    ["1 tbsp (15 ml) oil or 15 g lard", "2 tbsp (30 ml) oil or 30 g lard"],
    [
      "60 g butter, plus 15 g for the pan",
      "120 g butter, plus 30 g for the pan",
    ],
    ["2 large eggs, plus 1 egg yolk", "4 large eggs, plus 2 egg yolks"],
    ["3 sprigs thyme and 2 bay leaves", "6 sprigs thyme and 4 bay leaves"],
    ["1 whole chicken, about 1.6 kg", "2 whole chickens, about 3.2 kg"],
    [
      "6 lemons, plus 1 extra for slicing",
      "12 lemons, plus 2 extra for slicing",
    ],
  ])("scales every amount in %s", (line, scaled) => {
    expect(scaleIngredient(line, 2)).toBe(scaled);
  });

  it.each([
    ["Juice of 1 lime (about 30 ml)", "Juice of 2 limes (about 60 ml)"],
    ["Finely grated zest of 1/2 lemon", "Finely grated zest of 1 lemon"],
    ["About 300 ml pasta water", "About 600 ml pasta water"],
    ["A handful (about 20 g) basil", "A handful (about 40 g) basil"],
  ])("scales an amount that isn't first: %s", (line, scaled) => {
    expect(scaleIngredient(line, 2)).toBe(scaled);
  });

  it.each([
    [
      "2 steaks (about 250 g each, 2 cm thick)",
      "4 steaks (about 250 g each, 2 cm thick)",
    ],
    [
      "2 tins (400 g each) chickpeas, drained (about 480 g drained)",
      "4 tins (400 g each) chickpeas, drained (about 960 g drained)",
    ],
    ["2 (6 oz) fillets", "4 (6 oz) fillets"],
    ["2 x 400 g tins tomatoes", "4 x 400 g tins tomatoes"],
    ["500 g ice (about 250 g per glass)", "1 kg ice (about 250 g per glass)"],
    [
      "2 onions, 1 halved and 1 finely chopped",
      "4 onions, 1 halved and 1 finely chopped",
    ],
    ["400 g cabbage, cut into 4 wedges", "800 g cabbage, cut into 4 wedges"],
    [
      "270 g filo (about 8 sheets, 30 x 40 cm)",
      "540 g filo (about 16 sheets, 30 x 40 cm)",
    ],
    [
      "1 bouquet garni (2 thyme sprigs, 2 bay leaves)",
      "2 bouquet garnis (2 thyme sprigs, 2 bay leaves)",
    ],
    ["6 chillies, soaked for 15 minutes", "12 chillies, soaked for 15 minutes"],
  ])(
    "leaves sizes, times and shares of the count alone: %s",
    (line, scaled) => {
      expect(scaleIngredient(line, 2)).toBe(scaled);
    },
  );

  it("inflects the noun that is counted, not a word before it", () => {
    expect(scaleIngredient("1 green or yellow pepper", 2)).toBe(
      "2 green or yellow peppers",
    );
    expect(scaleIngredient("1 thick slice sourdough bread", 2)).toBe(
      "2 thick slices sourdough bread",
    );
    expect(scaleIngredient("1 large egg plus 1 egg yolk", 2)).toBe(
      "2 large eggs plus 2 egg yolks",
    );
    expect(scaleIngredient("500 g tomatoes (about 1 medium)", 2)).toBe(
      "1 kg tomatoes (about 2 medium)",
    );
  });

  it.each([
    ["2 x 400 ml tins coconut milk", 0.5, "1 x 400 ml tin coconut milk"],
    ["2 cod or haddock fillets", 0.5, "1 cod or haddock fillet"],
    [
      "1 boneless, skinless chicken breast",
      2,
      "2 boneless, skinless chicken breasts",
    ],
    ["1 strip lemon zest", 2, "2 strips lemon zest"],
    ["2 cups fish or chicken fillets", 0.5, "1 cup fish or chicken fillets"],
  ])("inflects the counted noun of %s", (line, factor, expected) => {
    expect(scaleIngredient(line, factor)).toBe(expected);
  });

  it("leaves an amount per item alone, but not one per weight", () => {
    expect(scaleIngredient("1 tsp (6 g) salt per steak", 2)).toBe(
      "1 tsp (6 g) salt per steak",
    );
    expect(scaleIngredient("1 tsp salt per 500 g flour", 2)).toBe(
      "2 tsp salt per 1 kg flour",
    );
  });

  it("keeps leading whitespace", () => {
    expect(scaleIngredient("  2 eggs", 2)).toBe("  4 eggs");
  });
});
