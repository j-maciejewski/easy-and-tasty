import type { Course } from "@/constants/courses";

type SeedMenu = {
  title: string;
  slug: string;
  description: string;
  /** The recipe whose photo the menu uses */
  cover: string;
  recipes: [slug: string, course: Course][];
};

/** Production gets the same menus from the set_menus data migration */
export const MENUS: SeedMenu[] = [
  {
    title: "Christmas Dinner",
    slug: "christmas-dinner",
    description:
      "Beef Wellington as the centrepiece, a smooth squash soup to start and two very British puddings, with mulled wine from the first knock on the door.",
    cover: "beef-wellington",
    recipes: [
      ["butternut-squash-soup", "starter"],
      ["beef-wellington", "main"],
      ["sticky-toffee-pudding", "dessert"],
      ["mince-pies", "dessert"],
      ["mulled-wine", "drink"],
    ],
  },
  {
    title: "Swedish Christmas Table",
    slug: "swedish-christmas-table",
    description:
      "A small julbord: cured salmon, meatballs and a creamy potato gratin, then biscuits with a warm spiced glass. The salmon needs two days to cure.",
    cover: "janssons-frestelse",
    recipes: [
      ["gravlax", "starter"],
      ["kottbullar", "main"],
      ["janssons-frestelse", "side"],
      ["gingerbread-biscuits", "dessert"],
      ["hallongrottor", "dessert"],
      ["mulled-wine", "drink"],
    ],
  },
  {
    title: "Polish Sunday Lunch",
    slug: "polish-sunday-lunch",
    description:
      "The meal half of Poland sits down to on a Sunday: clear chicken broth with noodles, a crisp breaded pork cutlet and a slice of baked cheesecake.",
    cover: "kotlet-schabowy",
    recipes: [
      ["rosol", "starter"],
      ["kotlet-schabowy", "main"],
      ["sernik", "dessert"],
    ],
  },
  {
    title: "Italian Dinner",
    slug: "italian-dinner",
    description:
      "Tomatoes and mozzarella first, then a proper lasagne with rosemary focaccia for the sauce, and tiramisu waiting in the fridge.",
    cover: "lasagne",
    recipes: [
      ["caprese-salad", "starter"],
      ["lasagne", "main"],
      ["focaccia", "side"],
      ["tiramisu", "dessert"],
    ],
  },
  {
    title: "Mezze Table",
    slug: "mezze-table",
    description:
      "Three dips, hot falafel and a sharp herb salad to share from the middle of the table, with baklava and mint tea to finish. No meat anywhere.",
    cover: "falafel",
    recipes: [
      ["hummus", "starter"],
      ["baba-ganoush", "starter"],
      ["muhammara", "starter"],
      ["falafel", "main"],
      ["tabbouleh", "side"],
      ["baklava", "dessert"],
      ["moroccan-mint-tea", "drink"],
    ],
  },
  {
    title: "Indian Dinner",
    slug: "indian-dinner",
    description:
      "Samosas to start, one chicken curry and one with paneer so everyone is covered, and naan to scoop up both. Mango lassi cools things down.",
    cover: "chicken-tikka-masala",
    recipes: [
      ["samosas", "starter"],
      ["chicken-tikka-masala", "main"],
      ["palak-paneer", "main"],
      ["naan", "side"],
      ["mango-lassi", "drink"],
    ],
  },
  {
    title: "Tapas Night",
    slug: "tapas-night",
    description:
      "Cold gazpacho and sizzling garlic prawns, then meatballs, tortilla and crisp potatoes to share, with a dark-topped cheesecake at the end.",
    cover: "gambas-al-ajillo",
    recipes: [
      ["gazpacho", "starter"],
      ["gambas-al-ajillo", "starter"],
      ["albondigas", "main"],
      ["tortilla-espanola", "main"],
      ["patatas-bravas", "side"],
      ["basque-cheesecake", "dessert"],
    ],
  },
  {
    title: "Georgian Supra",
    slug: "georgian-supra",
    description:
      "A Georgian feast puts everything out at once: walnut-stuffed aubergine, spinach pkhali, garlicky chicken, bean stew and cheese bread to tear.",
    cover: "khachapuri",
    recipes: [
      ["badrijani-nigvzit", "starter"],
      ["pkhali", "starter"],
      ["shkmeruli", "main"],
      ["lobio", "main"],
      ["khachapuri", "side"],
    ],
  },
];
