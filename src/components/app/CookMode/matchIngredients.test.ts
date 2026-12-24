import { describe, expect, it } from "vitest";

import { createStepMatcher } from "./matchIngredients";

/** Each mention as "written name: line | line" */
const match = (
  items: string[] | Record<string, string[]>,
  step: string,
  otherSteps: string[] = [],
) => {
  const groups = Array.isArray(items)
    ? [{ title: null, items }]
    : Object.entries(items).map(([title, list]) => ({ title, items: list }));
  return createStepMatcher(groups, [step, ...otherSteps])(step).map(
    ({ start, end, ingredients }) =>
      `${step.slice(start, end)}: ${ingredients
        .map(({ text, group, isTotal }) =>
          [group && `[${group}]`, text, isTotal && "(total)"]
            .filter(Boolean)
            .join(" "),
        )
        .join(" | ")}`,
  );
};

describe("createStepMatcher", () => {
  it("finds the ingredients a step names", () => {
    expect(
      match(
        ["1 large onion (about 200 g), diced", "3 garlic cloves, crushed"],
        "Add the onion and garlic and cook for 5 minutes.",
      ),
    ).toEqual([
      "onion: 1 large onion (about 200 g), diced",
      "garlic: 3 garlic cloves, crushed",
    ]);
  });

  it.each([
    [
      "600 g boneless, skinless chicken thighs",
      "Brown the chicken.",
      "chicken",
    ],
    ["600 g chicken thighs", "Brown the chicken thighs.", "chicken thighs"],
    ["1.2 kg bone-in, skin-on chicken thighs", "Add the thighs.", "thighs"],
    ["2 tomatoes", "Add the tomato.", "tomato"],
    ["1 potato", "Mash the potatoes.", "potatoes"],
    ["2 bay leaves", "Discard the bay leaf.", "bay leaf"],
    ["2 tbsp (30 ml) olive oil", "Heat the oil in a pan.", "oil"],
    ["400 g tin chopped tomatoes", "Pour in the tomatoes.", "tomatoes"],
    ["A handful of basil leaves", "Scatter with basil.", "basil"],
    ["80 ml ghee or neutral oil", "Heat the oil.", "oil"],
    ["200 ml water", "Pour in the water and stir.", "water"],
    ["Juice and zest of 1 lemon", "Add the lemon juice.", "lemon juice"],
    ["1 onion, diced", "Fry the diced onion.", "onion"],
  ])("matches %s in %s", (item, step, name) => {
    expect(match([item], step)).toEqual([`${name}: ${item}`]);
  });

  it.each([
    ["200 ml milk", "Pour in the coconut milk."],
    ["400 ml coconut milk", "Pour in the milk."],
    ["1 lemon", "Add the lemon juice."],
    ["500 ml chicken stock", "Brown the chicken."],
    ["400 ml hot lamb or chicken stock", "Rest the lamb."],
    ["3 tbsp soy sauce", "Pour the sauce over the rice."],
    ["2 garlic cloves", "Stir in the garlic oil."],
    ["1 onion", "Stir the onion mixture."],
    ["1 onion", "Stir in the onion and spice mixture."],
    ["1 egg", "Whisk the egg white."],
    ["4 lime leaves", "Squeeze over the lime."],
    ["50 g butter", "Butter the tin and butter a dish."],
    ["1 red pepper", "Season with the salt and pepper."],
    ["1/2 tsp black pepper", "Roast the peppers."],
    ["1 red onion", "Add the white onion."],
    ["250 ml water", "Rinse until the water runs clear."],
    ["250 ml water", "Bring a pot of water to the boil."],
    ["200 g rice", "Add the rice-wine vinegar."],
    ["200 g oats", "Eat the goats."],
  ])("doesn't match %s in %s", (item, step) => {
    expect(match([item], step)).toEqual([]);
  });

  it.each([
    "Add 1 tbsp of the butter.",
    "Add 20 g butter.",
    "Add the remaining butter.",
    "Add half the butter.",
    "Add a little butter.",
    "Taste and add the butter.",
    "Add the butter as needed.",
    "Whisk in the rest of the sugar and butter.",
  ])("leaves a step with its own amount alone: %s", (step) => {
    expect(match(["80 g butter", "50 g sugar"], step)).toEqual([]);
  });

  it("says when other steps use part of an ingredient", () => {
    expect(
      match(["80 g butter"], "Melt the butter.", ["Add 1 tbsp of the butter."]),
    ).toEqual(["butter: 80 g butter (total)"]);
    expect(match(["80 g butter, divided"], "Melt the butter.")).toEqual([
      "butter: 80 g butter, divided (total)",
    ]);
  });

  it("shows every ingredient an ambiguous name fits, with its group", () => {
    expect(
      match(["200 g plain flour", "50 g rye flour"], "Sift in the flour."),
    ).toEqual(["flour: 200 g plain flour | 50 g rye flour"]);
    expect(
      match(
        { "For the sauce": ["2 garlic cloves"], Marinade: ["1 garlic clove"] },
        "Add the garlic.",
      ),
    ).toEqual([
      "garlic: [For the sauce] 2 garlic cloves | [Marinade] 1 garlic clove",
    ]);
  });

  it("gives up when a name fits too many ingredients", () => {
    expect(
      match(["1 g salt", "2 g salt", "3 g salt", "4 g salt"], "Add the salt."),
    ).toEqual([]);
  });

  it("prefers the longer name, and narrows by the words around it", () => {
    const onions = ["1 red onion, sliced", "2 white onions, diced"];
    expect(match(onions, "Add the red onion.")).toEqual([
      "red onion: 1 red onion, sliced",
    ]);
    expect(match(onions, "Add the diced onion.")).toEqual([
      "onion: 2 white onions, diced",
    ]);
    expect(
      match(["200 ml milk", "400 ml coconut milk"], "Add the coconut milk."),
    ).toEqual(["coconut milk: 400 ml coconut milk"]);
  });

  it("marks only the first mention in a step", () => {
    const step = "Add the onion. Stir until the onion is soft.";
    expect(
      createStepMatcher([{ title: null, items: ["1 onion"] }], [step])(step),
    ).toHaveLength(1);
  });

  it("ignores ingredients without an amount", () => {
    expect(match(["Salt and black pepper"], "Add the salt.")).toEqual([]);
  });
});
