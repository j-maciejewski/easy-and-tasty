import type { HomeSection } from "@/constants/homeSections";

import { recipesBySlug } from "./articles";
import { hasSeedImage, seedImage } from "./images";
import { hasRecipes } from "./recipes";

export const NAVIGATION: HeaderNavigation = [
  {
    label: "Recipes",
    sublinks: [
      { label: "All recipes", href: "/all-recipes" },
      { label: "Quick and easy", href: "/quick-and-easy" },
      { label: "Vegetarian", href: "/vegetarian" },
      { label: "Baking", href: "/baking" },
      { label: "Categories", href: "/categories" },
      { label: "Ingredients", href: "/ingredients" },
    ],
  },
  {
    label: "Cuisines",
    sublinks: [
      { label: "Cook around the world", href: "/around-the-world" },
      { label: "All cuisines", href: "/cuisines" },
      { label: "Italian", href: "/cuisines/italian" },
      { label: "Indian", href: "/cuisines/indian" },
      { label: "Polish", href: "/cuisines/polish" },
    ],
  },
  {
    label: "Guides",
    sublinks: [
      { label: "New to cooking? Start here", href: "/start-here" },
      { label: "Kitchen conversions", href: "/kitchen-conversions" },
      { label: "Cooking temperatures", href: "/cooking-temperatures" },
      { label: "How to cook rice", href: "/how-to-cook-rice" },
      { label: "Freezing and reheating", href: "/freezing-and-reheating" },
    ],
  },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
];

const bannerImage = (image: string, fallback: string) =>
  seedImage(hasSeedImage(image) ? image : fallback);

export const HOME_SECTIONS: HomeSection[] = (
  [
    {
      id: "banner-main",
      type: "banner",
      title: "Soup weather",
      text: "Eight soups for cold evenings, from a 40-minute red lentil soup to slow Polish rosół, and how to season, thicken and freeze them.",
      image: bannerImage(
        "articles/soup-banner.webp",
        "occasions/comfort-food-banner.webp",
      ),
      href: "/winter-soups",
    },
    {
      id: "featured-grid",
      type: "recipe_grid",
      offset: 0,
      limit: 3,
      recipeFeed: recipesBySlug("lasagne", "banh-mi", "chana-masala"),
    },
    {
      id: "featured-card",
      type: "recipe_full_card",
      recipeFeed: recipesBySlug("moqueca"),
    },
    {
      id: "latest-articles-list",
      type: "articles_list",
      heading: "Menus and guides",
      subheading: "Plans for a full table, and basics worth knowing",
      articleFeed: { mode: "most_recent", articleIds: [], limit: 6 },
    },
    {
      id: "quick-scroll",
      type: "scrollable_recipes",
      heading: "Ready in 30 minutes",
      subheading: "Easy recipes for a weeknight",
      recipeFeed: {
        mode: "random",
        recipeIds: [],
        limit: 10,
        maxTime: 30,
        difficulty: "easy",
      },
    },
    {
      id: "categories-grid",
      type: "taxonomy_grid",
      heading: "Browse by category",
      subheading: "Pick a meal type or a main ingredient",
      taxonomy: "categories",
      limit: 12,
    },
    {
      id: "banner-baking",
      type: "banner",
      title: "Bake something",
      text: "Bread, biscuits, pies and cakes, sorted by how much time and nerve they ask for.",
      image: bannerImage(
        "articles/baking-banner.webp",
        "occasions/holiday-feasts.webp",
      ),
      href: "/baking",
    },
    {
      id: "baking-carousel",
      type: "recipe_carousel",
      recipeFeed: recipesBySlug(
        "kanelbullar",
        "apple-pie",
        "chocolate-chip-cookies",
        "focaccia",
        "pasteis-de-nata",
        "carrot-cake",
      ),
    },
    {
      id: "italian-group",
      type: "recipes_group",
      taxonomy: "cuisines",
      slug: "italian",
    },
    {
      id: "home-cta",
      type: "cta",
      title: "Not sure what to cook?",
      subtitle: "Browse every recipe, newest first or from A to Z",
      tone: "sage",
    },
    {
      id: "cuisines-grid",
      type: "taxonomy_grid",
      heading: "Explore cuisines",
      subheading: "Dishes from around the world",
      taxonomy: "cuisines",
      limit: 12,
    },
  ] satisfies HomeSection[]
).filter(hasRecipes);
