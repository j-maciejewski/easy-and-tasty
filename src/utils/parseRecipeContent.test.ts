import { describe, expect, it } from "vitest";

import { parseRecipeContent } from "./parseRecipeContent";

const md = (...lines: string[]) => lines.join("\n");

describe("parseRecipeContent", () => {
  it("collects ingredients and instructions from a typical recipe", () => {
    const content = md(
      "Creamy and quick weeknight pasta.",
      "",
      "### Ingredients:",
      "",
      "* 200 g spaghetti",
      "* 2 eggs",
      "* 50 g pecorino",
      "",
      "### Instructions:",
      "",
      "1. Boil the pasta in salted water.",
      "2. Whisk the eggs with the cheese.",
      "3. Toss everything together off the heat.",
    );

    expect(parseRecipeContent(content)).toEqual({
      ingredients: ["200 g spaghetti", "2 eggs", "50 g pecorino"],
      instructions: [
        "Boil the pasta in salted water.",
        "Whisk the eggs with the cheese.",
        "Toss everything together off the heat.",
      ],
    });
  });

  it("returns empty lists for content without recognised sections", () => {
    expect(parseRecipeContent("")).toEqual({
      ingredients: [],
      instructions: [],
    });
    expect(parseRecipeContent("Just a paragraph\n\n* a stray list")).toEqual({
      ingredients: [],
      instructions: [],
    });
  });

  it.each([
    "# Ingredients",
    "###### Ingredients",
    "## ingredients",
    "## INGREDIENT",
    "## Ingredients:",
    "## Ingredients (serves 4)",
    "## Ingredients (serves 4):",
    "## **Ingredients**",
    "## Ingredients ##",
    "   ## Ingredients",
  ])("recognises the ingredients heading %j", (heading) => {
    expect(parseRecipeContent(md(heading, "- salt")).ingredients).toEqual([
      "salt",
    ]);
  });

  it.each([
    "Instructions",
    "Instruction",
    "Directions",
    "Direction",
    "Method",
    "Steps",
    "Step",
  ])("recognises %j as an instructions heading", (title) => {
    expect(
      parseRecipeContent(md(`## ${title}`, "1. Stir")).instructions,
    ).toEqual(["Stir"]);
  });

  it.each([
    ["no space after the hashes", "##Ingredients"],
    ["more than six hashes", "####### Ingredients"],
    ["four spaces of indentation (a code block)", "    ## Ingredients"],
    ["a bold paragraph instead of a heading", "**Ingredients:**"],
    ["a heading that only contains the word", "## Ingredients for the sauce"],
  ])("does not start a section for %s", (_, heading) => {
    expect(parseRecipeContent(md(heading, "- salt")).ingredients).toEqual([]);
  });

  it("ends a section at the next heading, whatever it is", () => {
    const content = md(
      "## Ingredients",
      "- flour",
      "## Tips",
      "- sift the flour first",
      "## Steps",
      "1. Mix",
      "## Storage",
      "1. Keeps for 3 days",
    );

    expect(parseRecipeContent(content)).toEqual({
      ingredients: ["flour"],
      instructions: ["Mix"],
    });
  });

  it("keeps deeper sub-headings inside a section", () => {
    const content = md(
      "### Instructions",
      "#### Dough",
      "1. Mix",
      "#### Sauce",
      "2. Simmer",
      "### Notes",
      "- Freezes well",
    );

    expect(parseRecipeContent(content).instructions).toEqual(["Mix", "Simmer"]);
  });

  it("recognises headings decorated with emoji", () => {
    const content = md(
      "## 🥕 Ingredients",
      "- carrot",
      "## 🍳 Steps",
      "1. Peel",
    );

    expect(parseRecipeContent(content)).toEqual({
      ingredients: ["carrot"],
      instructions: ["Peel"],
    });
  });

  it("appends to the same list when a section appears twice", () => {
    const content = md(
      "## Ingredients",
      "- rice",
      "## Steps",
      "1. Cook rice",
      "## Ingredients",
      "- soy sauce",
    );

    expect(parseRecipeContent(content).ingredients).toEqual([
      "rice",
      "soy sauce",
    ]);
  });

  it("accepts every list marker", () => {
    const content = md(
      "## Ingredients",
      "* star",
      "- dash",
      "+ plus",
      "1. dot",
      "2) paren",
      "10. two digits",
    );

    expect(parseRecipeContent(content).ingredients).toEqual([
      "star",
      "dash",
      "plus",
      "dot",
      "paren",
      "two digits",
    ]);
  });

  it("skips prose and bold sub-headings inside a section", () => {
    const content = md(
      "### Ingredients:",
      "",
      "You will need:",
      "",
      "**For the sauce:**",
      "",
      "* 2 tbsp fish sauce",
      "",
      "**For the noodles:**",
      "",
      "* 200 g rice noodles",
    );

    expect(parseRecipeContent(content).ingredients).toEqual([
      "2 tbsp fish sauce",
      "200 g rice noodles",
    ]);
  });

  it("does not treat numbers or markers without a following space as list items", () => {
    const content = md("## Ingredients", "250 ml milk", "-1 egg", "2.5 g salt");

    expect(parseRecipeContent(content).ingredients).toEqual([]);
  });

  it("collects nested list items as their own entries", () => {
    const content = md(
      "## Ingredients",
      "- Spice mix:",
      "  - 1 tsp cumin",
      "  - 1 tsp coriander",
    );

    expect(parseRecipeContent(content).ingredients).toEqual([
      "Spice mix:",
      "1 tsp cumin",
      "1 tsp coriander",
    ]);
  });

  it("joins items nested under an instruction onto that step", () => {
    const content = md(
      "## Method (30 minutes)",
      "1. Add the spices:",
      "   - cumin",
      "   - coriander",
      "2. Make the sauce.",
      "\t- Whisk.",
      "\t- Simmer.",
      "  3. Serve.",
    );

    expect(parseRecipeContent(content).instructions).toEqual([
      "Add the spices: cumin, coriander",
      "Make the sauce. Whisk. Simmer.",
      "Serve.",
    ]);
  });

  it.each(["- - -", "* * *", "---"])("skips the divider %j", (divider) => {
    const content = md("## Ingredients", "- salt", divider, "- pepper");

    expect(parseRecipeContent(content).ingredients).toEqual(["salt", "pepper"]);
  });

  it("joins indented continuation lines onto the previous item", () => {
    const content = md(
      "## Steps",
      "1. Bring a large pot of water",
      "   to a rolling boil,",
      "",
      "   then salt it generously.",
      "2. Add the pasta.",
    );

    expect(parseRecipeContent(content).instructions).toEqual([
      "Bring a large pot of water to a rolling boil, then salt it generously.",
      "Add the pasta.",
    ]);
  });

  it("does not join an indented line after unindented prose", () => {
    const content = md("## Steps", "1. Stir", "A note.", "  indented aside");

    expect(parseRecipeContent(content).instructions).toEqual(["Stir"]);
  });

  it("does not join an indented line directly under a heading", () => {
    const content = md("## Steps", "  indented intro", "1. Stir");

    expect(parseRecipeContent(content).instructions).toEqual(["Stir"]);
  });

  it("strips inline markdown down to plain text", () => {
    const content = md(
      "## Ingredients",
      "* **200 g** spaghetti",
      "* __2__ eggs",
      "* *fresh* basil",
      "* _ripe_ tomatoes",
      "* `00` flour",
      "* [Guanciale](/recipe/guanciale) or pancetta",
      "* ![photo](/img.jpg) pecorino",
    );

    expect(parseRecipeContent(content).ingredients).toEqual([
      "200 g spaghetti",
      "2 eggs",
      "fresh basil",
      "ripe tomatoes",
      "00 flour",
      "Guanciale or pancetta",
      "photo pecorino",
    ]);
  });

  it("collapses whitespace and drops items that are empty after cleanup", () => {
    const content = md(
      "## Ingredients",
      "*   lots   of\tspace  ",
      "- ",
      "* **  **",
    );

    expect(parseRecipeContent(content).ingredients).toEqual(["lots of space"]);
  });

  it("handles Windows line endings", () => {
    const content = "## Ingredients\r\n- salt\r\n- pepper\r\n";

    expect(parseRecipeContent(content).ingredients).toEqual(["salt", "pepper"]);
  });

  it("returns fresh arrays on every call", () => {
    const first = parseRecipeContent("## Ingredients\n- salt");
    first.ingredients.push("mutated");

    expect(parseRecipeContent("## Ingredients\n- salt").ingredients).toEqual([
      "salt",
    ]);
  });

  it("leaves photos out of the steps", () => {
    expect(
      parseRecipeContent(
        "### Instructions:\n\n1. Knead for 8 minutes. ![Dough](/a.webp)\n2. Rest.\n\n   ![Risen dough](/b.webp)\n3. Bake.",
      ).instructions,
    ).toEqual(["Knead for 8 minutes.", "Rest.", "Bake."]);
  });
});
