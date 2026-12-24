import { describe, expect, it } from "vitest";

import { matchRecipeIngredients } from "@/utils/matchRecipeIngredients";

import { getCoveredIngredients, INGREDIENTS } from "./ingredients";

const slugsOf = (...lines: string[]) =>
  matchRecipeIngredients({
    title: "Dinner",
    content: `### Ingredients\n\n${lines.map((line) => `- ${line}`).join("\n")}`,
  }).map(({ ingredient }) => ingredient);

describe("avoiding a broad ingredient", () => {
  it.each([
    ["fish", "1 salmon fillet"],
    ["fish", "2 tbsp fish sauce"],
    ["fish", "1 tsp Worcestershire sauce, optional"],
    ["milk", "50 g cheddar, plus extra to serve"],
    ["milk", "1 knob of butter"],
    ["chicken", "500 ml chicken stock"],
    ["nuts", "2 tbsp peanut butter"],
  ])("%s is stored for %s", (broad, line) => {
    expect(slugsOf(line)).toContain(broad);
  });

  it("finds everything the picker says is covered", () => {
    for (const broad of Object.keys(INGREDIENTS)) {
      for (const slug of getCoveredIngredients(broad)) {
        const name = INGREDIENTS[slug]!.name ?? slug.replaceAll("-", " ");
        expect(slugsOf(`1 ${name}`), `${name} as ${broad}`).toContain(broad);
      }
    }
  });

  it("leaves lookalikes alone", () => {
    expect(getCoveredIngredients("milk")).not.toContain("coconut-milk");
    expect(slugsOf("400 ml coconut milk")).not.toContain("milk");
  });
});
