import { describe, expect, it } from "vitest";

import { type PageSection, randomRecipeFeed } from "@/constants";

import { getMentionedRecipes } from "./contentLinks";

const mentions = (content: string | PageSection[]) =>
  getMentionedRecipes(
    {
      slug: "soups",
      content: typeof content === "string" ? content : JSON.stringify(content),
    },
    "https://site.test",
  );

describe("getMentionedRecipes", () => {
  it("reads whole slugs, so a longer slug doesn't mention a shorter one", () => {
    expect(mentions("[a](/recipe/pho-ga)").recipeSlugs).toEqual(["pho-ga"]);
  });

  it("finds every form of a link to a recipe", () => {
    expect(
      mentions(
        '[a](/recipe/one/) [b](/recipe/two?x=1#steps) [c](https://site.test/recipe/three "t") <a href="/recipe/four">d</a>',
      ).recipeSlugs,
    ).toEqual(["one", "two", "three", "four"]);
  });

  it("ignores other sites, other pages, plain text and invalid links", () => {
    expect(
      mentions(
        "[a](https://other.test/recipe/pho) [b](/categories/pho) [c](/recipes/pho) [d](/recipe/%E0%A4%A) /recipe/pho",
      ).recipeSlugs,
    ).toEqual([]);
  });

  it("counts banners and hand-picked lists, but not lists that fill themselves", () => {
    expect(
      mentions([
        {
          id: "a",
          type: "banner",
          title: "Pho",
          image: "/a.webp",
          href: "/recipe/pho",
        },
        {
          id: "b",
          type: "recipe_carousel",
          recipeFeed: { mode: "specific", recipeIds: [1, 2], limit: 6 },
        },
        {
          id: "c",
          type: "recipe_carousel",
          // Switching a list back to automatic keeps the old picks
          recipeFeed: { ...randomRecipeFeed(), recipeIds: [3] },
        },
        { id: "d", type: "recipe_carousel" },
      ]),
    ).toEqual({ recipeSlugs: ["pho"], recipeIds: [1, 2] });
  });
});
