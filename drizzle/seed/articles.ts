import type { PageSection } from "@/constants/pageSections";

import { RECIPES } from "./data";
import { hasSeedImage, seedImage } from "./images";
import {
  hasRecipes,
  isPendingRecipe,
  MORE_RECIPES,
  unlinkPendingRecipes,
} from "./recipes";

const recipeIdBySlug = new Map<string, number>([
  ...RECIPES.map(({ slug, id }) => [slug, id] as const),
  ...MORE_RECIPES.map(({ slug }, i) => [slug, RECIPES.length + i + 1] as const),
]);

/** A feed of exactly these recipes, in this order */
export const recipesBySlug = (...slugs: string[]) => {
  const recipeIds = slugs.flatMap((slug) => {
    const id = recipeIdBySlug.get(slug);
    if (id) return [id];
    if (isPendingRecipe(slug)) return [];
    throw new Error(`No seeded recipe with the slug "${slug}"`);
  });
  return { mode: "specific" as const, recipeIds, limit: recipeIds.length };
};

type SeedArticle = {
  title: string;
  slug: string;
  description: string;
  date: string;
  sections: PageSection[];
};

/** Images live in mock/articles/<slug>.webp */
const articles: SeedArticle[] = [
  {
    title: "A Christmas Baking Day, Hour by Hour",
    slug: "christmas-baking-day",
    description:
      "Gingerbread, shortbread, mince pies and a pan of mulled wine from one kitchen in one afternoon, with a plan that keeps the oven busy.",
    date: "2026-12-18",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content: `Baking four things for Christmas sounds like four days of work. Most of that time is dough sitting in the fridge, though, and doughs can rest at the same moment. With the plan below one person finishes in about five hours, with a proper break in the middle.

Everything here keeps for at least five days in a tin, so you can do it the weekend before.`,
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "gingerbread-biscuits",
          "shortbread",
          "mince-pies",
        ),
      },
      {
        id: "plan",
        type: "markdown",
        content: `## The plan

| Time | What to do | Oven |
| --- | --- | --- |
| 13:00 | Make the gingerbread dough and chill it | Off |
| 13:20 | Make the mince pie pastry and chill it | Off |
| 13:40 | Press the shortbread into its tin and chill | Heat to 160 °C |
| 14:00 | Bake the shortbread, wash up, have some tea | 160 °C |
| 14:45 | Roll and cut the gingerbread | Raise to 180 °C |
| 15:00 | Bake the gingerbread in two batches | 180 °C |
| 15:30 | Roll, fill and top the mince pies | Raise to 190 °C |
| 16:00 | Bake the mince pies | 190 °C |
| 16:30 | Ice the gingerbread and start the mulled wine | Off |

The order matters. The oven only ever gets hotter, so you never wait for it to cool down.

## What to buy

For all three bakes you need about 1 kg plain flour, 600 g butter, 60 g fine semolina, 110 g caster sugar, 150 g dark brown sugar, 300 g icing sugar, 3 eggs, 80 g golden syrup, a 400 g jar of mincemeat, 1 orange, 1 lemon, 1 apple, ground ginger, cinnamon and cloves.`,
      },
      {
        id: "tip",
        type: "callout",
        variant: "tip",
        title: "Baking with children",
        text: "Give them the gingerbread. The dough does not mind being handled, the cutters are fun, and icing keeps everyone busy while the pies are in the oven.",
      },
      {
        id: "gifts",
        type: "markdown",
        content: `## Packing it as a present

* Let everything cool completely first. Warm biscuits make the box damp and go soft.
* Pack gingerbread and shortbread separately. Shortbread picks up the smell of spice within a day.
* Line a tin or box with baking paper and put the heaviest things at the bottom.
* Add a note with the date and the allergens. All three contain wheat and milk; the gingerbread and mince pies also contain egg.`,
      },
      {
        id: "drinks",
        type: "scrollable_recipes",
        heading: "Something warm to go with it",
        recipeFeed: recipesBySlug(
          "mulled-wine",
          "hot-chocolate",
          "masala-chai",
          "kanelbullar",
        ),
      },
    ],
  },
  {
    title: "Winter Soups Worth Making a Big Pot Of",
    slug: "winter-soups",
    description:
      "Eight soups for cold evenings, how to thicken and season them, and which ones freeze well.",
    date: "2026-12-10",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Soup is the most forgiving thing you can cook. It takes tired vegetables, it scales up without extra work, and most of it can go in the freezer. The recipes below go from a 40-minute lentil soup to a broth that simmers all afternoon.",
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "butternut-squash-soup",
          "mercimek-corbasi",
          "caldo-verde",
        ),
      },
      {
        id: "method",
        type: "markdown",
        content: `## Four things that improve any soup

1. **Cook the onions longer than you think.** Ten minutes over medium heat gives sweetness you cannot add later.
2. **Salt in stages.** A little with the onions and the rest at the end. Soup reduces as it simmers, so salt added early becomes stronger.
3. **Finish with acid.** If a soup tastes flat but salty enough, it needs lemon juice or vinegar. Start with 1 teaspoon per litre.
4. **Add contrast on top.** Toasted seeds, croutons, herbs or a spoonful of yoghurt make a smooth soup far less dull.

## How to thicken it

* **Blend a third of it** and stir that back in. This works for any soup with potato, beans or lentils.
* **Simmer it without a lid** for 10 minutes more.
* **Add a potato at the start.** One medium potato thickens about 1.5 litres.

## What freezes and what does not

Lentil, bean and blended vegetable soups freeze for 3 months. Leave out cream, pasta and fresh herbs, and add them when you reheat: cream can split, and pasta turns to mush.`,
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "More for the soup pot",
        recipeFeed: recipesBySlug(
          "french-onion-soup",
          "borscht",
          "zurek",
          "rosol",
          "harira",
        ),
      },
    ],
  },
  {
    title: "Lunches That Survive the Trip",
    slug: "lunches-that-travel",
    description:
      "Packed lunches that still taste good at noon: what to cook, what to keep apart, and how to keep it cold.",
    date: "2026-12-03",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "The problem with most packed lunches is water. Dressing wilts the leaves, tomato soaks the bread and hot rice steams in its box. Choose food that is happy to sit for a few hours, keep the wet parts separate, and lunch is something to look forward to.",
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "tortilla-espanola",
          "salade-nicoise",
          "banh-mi",
        ),
      },
      {
        id: "rules",
        type: "markdown",
        content: `## Pack it in the right order

* **Dressing goes at the bottom or in its own jar.** Then sturdy things such as beans, potatoes or grains. Leaves go on top.
* **Dry the bread's inside.** A layer of butter, mayonnaise or cheese keeps tomato and pickles from soaking in.
* **Cool cooked food before closing the lid.** Trapped steam makes everything soggy, and warm boxes let bacteria grow.

## Cook once on Sunday

| Make | Use it for | Keeps in the fridge |
| --- | --- | --- |
| A tortilla | Wedges with salad, or a sandwich filling | 3 days |
| Tabbouleh without the dressing | Side dish, wrap filling | 2 days |
| Chana masala | Hot lunch in a flask | 3 days |
| Hummus | Dip, or spread under roast vegetables | 4 days |`,
      },
      {
        id: "safety",
        type: "callout",
        variant: "warning",
        title: "Keep it below 5 °C",
        text: "Meat, fish, eggs, rice and dairy need an ice pack if there is no fridge at work. For a hot lunch, fill the flask with boiling water for 5 minutes first, empty it, then add the food while it is steaming.",
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "More to pack",
        recipeFeed: recipesBySlug(
          "tabbouleh",
          "chana-masala",
          "falafel",
          "quiche-lorraine",
          "granola",
        ),
      },
    ],
  },
  {
    title: "How to Plan a Sunday Roast",
    slug: "sunday-roast",
    description:
      "Timings, temperatures and a simple schedule, so the meat, potatoes and gravy are all hot at the same time.",
    date: "2026-11-26",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Nothing in a roast dinner is hard on its own. Getting it to the table together is the skill, and that comes down to one habit: decide when you want to eat, then work backwards.",
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "roast-leg-of-lamb",
          "roast-chicken",
          "beef-wellington",
        ),
      },
      {
        id: "schedule",
        type: "markdown",
        content: `## A schedule for lunch at 14:00

This one is for a 2 kg leg of lamb, cooked pink.

| Time | Step |
| --- | --- |
| 11:00 | Take the lamb out of the fridge. Peel the potatoes |
| 11:45 | Oven on at 220 °C |
| 12:00 | Lamb in. After 20 minutes, turn down to 180 °C |
| 12:35 | Boil the potatoes for 8 minutes, drain, shake to roughen the edges |
| 12:50 | Potatoes into hot fat, on the shelf above the lamb |
| 13:20 | Check the lamb: take it out at 55 °C and cover loosely with foil |
| 13:25 | Oven up to 220 °C to crisp the potatoes |
| 13:35 | Make the gravy in the roasting tin and steam the greens |
| 13:55 | Carve |

The resting time is what makes it work. It frees the oven for the potatoes and leaves the hob clear for gravy.

## Roast potatoes that crunch

Use a floury variety such as Maris Piper or King Edward. Boil the pieces until the edges start to break, let them steam dry for 5 minutes, then roast in a single layer in 5 mm of hot fat for about 55 minutes, turning twice.`,
      },
      {
        id: "faq",
        type: "faq",
        heading: "Roast questions",
        items: [
          {
            question: "How much meat do I need per person?",
            answer:
              "Allow about 200 g of boneless meat or 350 g on the bone. A 2 kg leg of lamb or a 1.8 kg chicken feeds five to six people, or four with leftovers.",
          },
          {
            question: "Do I have to rest the meat?",
            answer:
              "Yes. During 15 to 20 minutes of resting the temperature evens out and less juice runs out when you carve. Cover it loosely; a tight wrap softens the crust.",
          },
          {
            question: "Can I make the gravy ahead?",
            answer:
              "Make a base the day before from roasted chicken wings, onion and stock. On the day, add it to the roasting tin to pick up the juices.",
          },
        ],
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "Sides, leftovers and dessert",
        recipeFeed: recipesBySlug(
          "ratatouille",
          "shepherds-pie",
          "chicken-pot-pie",
          "apple-pie",
          "sticky-toffee-pudding",
        ),
      },
    ],
  },
  {
    title: "Tapas Night at Home",
    slug: "tapas-night",
    description:
      "A relaxed Spanish spread for six: what to make ahead, what to fry at the last minute and what to simply put in a bowl.",
    date: "2026-11-19",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content: `Tapas suit a small kitchen, because nothing has to be ready at the same time. Put something cold on the table when people arrive, and bring the hot dishes as they are done.

For six people, count on three cooked dishes and three that only need opening or slicing.`,
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "patatas-bravas",
          "tortilla-espanola",
          "gazpacho",
        ),
      },
      {
        id: "plan",
        type: "markdown",
        content: `## Who does what, when

* **The day before:** make the gazpacho and the bravas sauce. Bake a Basque cheesecake if you want dessert.
* **Two hours before:** cook the tortilla. It is meant to be eaten at room temperature.
* **When guests arrive:** pour the gazpacho into small glasses.
* **During the evening:** roast the potatoes and serve them straight from the oven.

## Good things that need no cooking

* Manchego, cut into triangles, with quince paste
* Jamón serrano or another dry-cured ham, at room temperature
* Olives, warmed for 5 minutes in olive oil with orange zest
* Toasted bread rubbed with garlic and ripe tomato, with salt and olive oil

## How much to buy

For six people: 150 g ham, 250 g cheese, 300 g olives and two large loaves.`,
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "If you want a bigger table",
        recipeFeed: recipesBySlug("paella", "basque-cheesecake", "churros"),
      },
    ],
  },
  {
    title: "Your First Loaf: Bread for Beginners",
    slug: "first-loaf-of-bread",
    description:
      "What flour, water, yeast and salt each do, how to tell when dough is ready, and three breads to start with.",
    date: "2026-11-12",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Bread has a reputation for being fussy. In practice it needs four ingredients and patience, and the dough tells you what it wants once you know the signs. Start with focaccia. It is wet, it is never kneaded, and it is supposed to look uneven.",
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug("focaccia", "naan", "cornbread"),
      },
      {
        id: "basics",
        type: "markdown",
        content: `## What each ingredient does

* **Flour** gives structure. Bread flour has 12–14% protein, which makes a stretchier dough than plain flour.
* **Water** decides the texture. 65 g of water per 100 g of flour is easy to handle. 80 g gives big holes and sticky hands.
* **Yeast** makes gas. One 7 g sachet of fast-action yeast raises 500 g of flour in about an hour in a warm room.
* **Salt** adds flavour and slows the yeast a little. Use 10 g per 500 g of flour.

## Signs to look for

1. **Kneaded enough:** a small piece stretches thin enough to let light through before it tears.
2. **Risen enough:** the dough has doubled. A floured finger leaves a dent that fills back slowly.
3. **Baked enough:** the base sounds hollow when tapped, and the centre reads 93–98 °C.

Watch the dough and not the clock. At 18 °C it may need two hours to do what it does in 50 minutes at 26 °C.`,
      },
      {
        id: "tip",
        type: "callout",
        variant: "tip",
        title: "Weigh the water too",
        text: "1 ml of water weighs 1 g. Putting the bowl on the scales and pouring is faster and more exact than reading a jug.",
      },
      {
        id: "faq",
        type: "faq",
        heading: "When it goes wrong",
        items: [
          {
            question: "My dough did not rise.",
            answer:
              "Either the yeast is old or the room is cold. Move it somewhere around 25 °C, such as the oven with only the light on, and give it another hour. If nothing happens, the yeast is dead.",
          },
          {
            question: "The loaf is dense and gummy.",
            answer:
              "It probably needed a longer rise or a longer bake, or it was cut hot. The crumb goes on setting for about an hour out of the oven.",
          },
          {
            question: "Can I use plain flour?",
            answer:
              "Yes, for flatbreads and focaccia. Use about 5% less water, because plain flour absorbs less.",
          },
        ],
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "When you are ready for more",
        recipeFeed: recipesBySlug("simit", "kanelbullar", "injera", "langos"),
      },
    ],
  },
  {
    title: "How to Cook Rice Without a Rice Cooker",
    slug: "how-to-cook-rice",
    description:
      "One method, the right water ratio for each type of rice, and how to store leftovers safely.",
    date: "2026-11-05",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Good rice takes a pan with a tight lid, the right amount of water and ten minutes of leaving it alone. This is the absorption method: the rice drinks all the water, so there is nothing to drain.",
      },
      {
        id: "method",
        type: "markdown",
        content: `## The method

1. Weigh 75 g of rice per person. Rinse it in a sieve until the water runs almost clear, and drain well.
2. Put it in a pan with the water from the table and 1/2 teaspoon of salt per 300 g of rice.
3. Bring to the boil without a lid, stir once, then cover and turn the heat to its lowest setting.
4. Cook for the time in the table. Do not lift the lid.
5. Take the pan off the heat and leave it covered for 10 minutes. Fluff with a fork.

## Water and time

| Rice | Water per 100 g | Time on low heat |
| --- | --- | --- |
| Basmati | 150 ml | 10 minutes |
| Jasmine | 140 ml | 12 minutes |
| Long grain | 170 ml | 15 minutes |
| Sushi rice | 125 ml | 12 minutes |
| Brown long grain | 220 ml | 30 minutes |

These are for a pan with a well-fitting lid. If your lid lets steam out, add 20 ml.

Risotto and paella work differently. Their rice should not be rinsed, because the starch thickens the dish.`,
      },
      {
        id: "safety",
        type: "callout",
        variant: "warning",
        title: "Leftover rice",
        text: "Cooked rice can carry bacteria that survive cooking. Spread leftovers on a plate so they cool fast, put them in the fridge within an hour, eat them within a day and reheat only once, until steaming hot.",
      },
      {
        id: "recipes",
        type: "recipes_list",
        heading: "Put it to use",
        subheading: "Fried rice is better with yesterday's rice",
        recipeFeed: recipesBySlug(
          "nasi-goreng",
          "shrimp-fried-rice",
          "kimchi-fried-rice",
          "rice-and-peas",
          "risotto",
          "paella",
        ),
      },
    ],
  },
  {
    title: "Freezing and Reheating, Done Properly",
    slug: "freezing-and-reheating",
    description:
      "What freezes well, how long it keeps, and how to reheat it so it is safe and still good to eat.",
    date: "2026-10-31",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "A freezer stops food from spoiling, but it does not stop it from drying out. Pack things flat, tight and labelled, and a Tuesday dinner can be as easy as moving a box to the fridge on Monday night.",
      },
      {
        id: "table",
        type: "markdown",
        content: `## How long things keep at −18 °C

Frozen food stays safe for longer than this. These are the times after which taste and texture suffer.

| Food | Best within | Good to know |
| --- | --- | --- |
| Stews, curries, chilli | 3 months | Leave 2 cm of space, as liquid expands |
| Blended soups | 3 months | Add cream when reheating |
| Cooked meatballs | 3 months | Freeze on a tray first, then bag |
| Bread, sliced | 3 months | Toast straight from frozen |
| Cookie dough balls | 3 months | Bake from frozen, 2 minutes longer |
| Raw dumplings | 2 months | Cook from frozen, do not thaw |
| Cooked rice | 1 month | Freeze as soon as it is cool |

## What to leave out

Salad leaves, cucumber, boiled eggs, mayonnaise and dishes thickened only with soured cream all come out watery or split.

## Cooling and thawing

* Get cooked food into the fridge or freezer within 2 hours. Shallow boxes cool much faster than a full pot.
* Thaw in the fridge overnight, not on the worktop. A 1 kg box of stew takes about 24 hours.
* Never refreeze raw meat that has thawed. You can cook it and freeze the finished dish.

## Reheating

Heat food until it is steaming all the way through, 74 °C in the centre, and only once. Stir halfway in a microwave, which heats unevenly. Crisp things such as fried chicken and pastry belong in a 180 °C oven.`,
      },
      {
        id: "tip",
        type: "callout",
        variant: "tip",
        title: "Freeze sauce flat",
        text: "Fill a freezer bag, press out the air and lay it flat on a tray. It takes a third of the space, and thaws in 20 minutes in a bowl of cold water.",
      },
      {
        id: "recipes",
        type: "recipes_list",
        heading: "Made for the freezer",
        recipeFeed: recipesBySlug(
          "lasagne",
          "kottbullar",
          "chili-con-carne",
          "goulash",
          "bigos",
          "chocolate-chip-cookies",
        ),
      },
    ],
  },
  {
    title: "Dumplings From Five Kitchens",
    slug: "dumplings-around-the-world",
    description:
      "Gyoza, pierogi, samosas, empanadas and lumpia: the same idea with five kinds of dough, and how to fold them without leaks.",
    date: "2026-10-28",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Wrap something savoury in dough and cook it. Nearly every cuisine arrived at that idea, and the differences are in the dough and the heat. Dumplings also reward company: with four people around a table, fifty are folded in half an hour.",
      },
      {
        id: "recipes",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug("gyoza", "pierogi", "samosas"),
      },
      {
        id: "compare",
        type: "markdown",
        content: `## Same idea, five ways

| Dumpling | Dough | Filling | Cooked by |
| --- | --- | --- | --- |
| Gyoza | Thin wheat wrapper | Pork and cabbage | Frying, then steaming |
| Pierogi | Soft dough with warm water | Potato and curd cheese | Boiling, then frying |
| Samosas | Short, firm pastry | Spiced potato and peas | Deep-frying |
| Empanadas | Pastry with lard or butter | Beef, onion and egg | Baking or frying |
| Lumpia | Paper-thin wrapper | Pork and vegetables | Deep-frying |

## Folding without leaks

* **Use less filling than you want to.** One heaped teaspoon is enough for a 9 cm wrapper.
* **Keep the filling cold and dry.** Squeeze salted cabbage, and let cooked fillings cool completely.
* **Push the air out** before you seal. Trapped air expands and bursts the seam.
* **Wet only one edge.** Water on both sides makes them slide.

Freeze them on a tray, not touching, for 2 hours. After that they can share a bag.`,
      },
      {
        id: "more",
        type: "recipes_list",
        heading: "Keep folding",
        recipeFeed: recipesBySlug(
          "empanadas",
          "lumpia-shanghai",
          "tequenos",
          "fresh-spring-rolls",
        ),
      },
    ],
  },
  {
    title: "Cooking Temperatures: When Is It Done?",
    slug: "cooking-temperatures",
    description:
      "Core temperatures for meat, fish, bread and custard in °C, and how to use a kitchen thermometer.",
    date: "2026-10-24",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Cooking times are estimates. They depend on your oven, your pan and how cold the meat was. Temperature is not an estimate, and a basic digital probe costs less than one ruined roast.",
      },
      {
        id: "table",
        type: "markdown",
        content: `## Temperatures in the thickest part

| Food | Take it out at | What to expect |
| --- | --- | --- |
| Chicken and turkey, all cuts | 74 °C | Safe and still juicy |
| Minced meat, burgers, sausages | 71 °C | No pink in the middle |
| Pork chops and loin | 63 °C, then rest 3 minutes | Slightly rosy, moist |
| Beef or lamb, rare | 50 °C | Rises to about 53 °C |
| Beef or lamb, medium | 57 °C | Rises to about 61 °C |
| Beef or lamb, well done | 68 °C | Grey throughout |
| Fish fillets | 63 °C | Opaque and flaking |
| Slow-cooked pork shoulder | 93 °C | Pulls apart |
| Bread | 93–98 °C | Dry crumb |
| Baked custard | 80 °C | Set edge, trembling middle |

## How to measure

1. Push the probe into the thickest part, away from bone and fat.
2. Wait for the number to stop moving, usually 3–5 seconds.
3. Check a second place. Use the lower reading.
4. Wash the probe with hot soapy water after every use on raw meat.

To test your thermometer, stand it in a glass of ice with a little water. It should show 0 °C, give or take one degree.`,
      },
      {
        id: "safety",
        type: "callout",
        variant: "warning",
        title: "Cooking for someone at higher risk",
        text: "For young children, pregnant women, older people and anyone with a weak immune system, cook beef and lamb to at least 63 °C and rest it for 3 minutes. Avoid pink mince and runny eggs unless local advice says the eggs are safe.",
      },
      {
        id: "recipes",
        type: "recipes_list",
        heading: "Good recipes to practise on",
        recipeFeed: recipesBySlug(
          "roast-chicken",
          "roast-leg-of-lamb",
          "baked-salmon",
          "steak-frites",
          "bbq-pulled-pork-sandwich",
        ),
      },
    ],
  },
];

/** Landing pages linked from the header. Dated before the articles so they stay last on /articles. */
const pages: SeedArticle[] = [
  {
    title: "Quick and Easy",
    slug: "quick-and-easy",
    description:
      "Easy recipes that are ready in 30 minutes or less, with the ones that take 15 minutes first.",
    date: "2026-09-06",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Every recipe on this page is marked easy and takes 30 minutes or less, from opening the fridge to sitting down. The lists fill themselves, so new quick recipes appear here as soon as they are published.",
      },
      {
        id: "fifteen",
        type: "scrollable_recipes",
        heading: "15 minutes or less",
        recipeFeed: {
          mode: "most_recent",
          recipeIds: [],
          limit: 10,
          maxTime: 15,
          difficulty: "easy",
        },
      },
      {
        id: "tips",
        type: "markdown",
        content: `## Where the time really goes

* **Read the recipe once before you start.** It takes a minute and saves the walk back to the shop.
* **Put the water on first.** A full pan takes 8–10 minutes to boil. Use the kettle.
* **Chop while things cook.** Onions need 8 minutes anyway, and that is enough to prepare the rest.
* **Heat the pan properly.** A cold pan costs you 5 minutes and the browning.`,
      },
      {
        id: "thirty",
        type: "recipes_list",
        heading: "30 minutes or less",
        recipeFeed: {
          mode: "most_recent",
          recipeIds: [],
          limit: 12,
          maxTime: 30,
          difficulty: "easy",
        },
      },
      {
        id: "tip",
        type: "callout",
        variant: "tip",
        title: "Use the timers",
        text: "Open cook mode on any recipe to see one step at a time. Tap a cooking time in a step to start a countdown.",
      },
    ],
  },
  {
    title: "Vegetarian Cooking",
    slug: "vegetarian",
    description:
      "Filling dinners, soups and salads without meat or fish, from chana masala to tortilla española.",
    date: "2026-09-05",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Vegetarian food is most satisfying when it was never meant to have meat in it. These dishes come from kitchens in India, the Levant, Ethiopia and the Mediterranean, where beans, eggs and vegetables have always been the main event.",
      },
      {
        id: "mains",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "chana-masala",
          "shakshuka",
          "black-bean-burger",
        ),
      },
      {
        id: "dinners",
        type: "recipes_list",
        heading: "Dinners",
        recipeFeed: recipesBySlug(
          "palak-paneer",
          "misir-wot",
          "vegetable-couscous",
          "falafel",
          "ratatouille",
          "spanakopita",
          "dum-aloo",
          "tortilla-espanola",
        ),
      },
      {
        id: "protein",
        type: "markdown",
        content: `## Protein per 100 g, as eaten

| Food | Protein |
| --- | --- |
| Paneer or halloumi | 18–22 g |
| Firm tofu | 12–15 g |
| Eggs | 13 g |
| Cooked lentils | 9 g |
| Cooked chickpeas | 7–9 g |
| Greek yoghurt | 9 g |

A bowl of lentils with yoghurt and bread is easily 25 g.

## Making vegetables taste of more

* **Brown them.** A 220 °C oven and space on the tray do more than any spice mix.
* **Add savoury depth** with soy sauce, tomato purée, miso or dried mushrooms.
* **Finish with acid and fat:** lemon and olive oil, or vinegar and yoghurt.`,
      },
      {
        id: "light",
        type: "scrollable_recipes",
        heading: "Soups, salads and dips",
        recipeFeed: recipesBySlug(
          "mercimek-corbasi",
          "butternut-squash-soup",
          "gazpacho",
          "tabbouleh",
          "fattoush",
          "hummus",
          "baba-ganoush",
          "muhammara",
        ),
      },
      {
        id: "note",
        type: "callout",
        variant: "note",
        title: "Check your cheese",
        text: "Parmesan, Gruyère and some other hard cheeses are made with animal rennet. If you avoid it, look for a vegetarian label.",
      },
    ],
  },
  {
    title: "Baking",
    slug: "baking",
    description:
      "Bread, biscuits, pies and cakes, sorted by how much time and nerve they ask for.",
    date: "2026-09-04",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content: `Cooking forgives; baking measures. Get a set of digital scales, trust the grams, and most of the mystery disappears.

If you are new to it, begin with [banana bread](/recipe/banana-bread) or [shortbread](/recipe/shortbread). For yeast, read [Bread for Beginners](/first-loaf-of-bread) first.`,
      },
      {
        id: "start",
        type: "recipe_grid",
        offset: 0,
        limit: 3,
        recipeFeed: recipesBySlug(
          "chocolate-chip-cookies",
          "focaccia",
          "apple-pie",
        ),
      },
      {
        id: "bread",
        type: "recipes_group",
        taxonomy: "categories",
        slug: "bread",
      },
      {
        id: "rules",
        type: "markdown",
        content: `## Before you start

* **Butter and eggs at room temperature** for cakes, cold butter for pastry. It matters more than the brand.
* **Heat the oven for 20 minutes.** The light goes off when the air is hot, not the walls.
* **Our temperatures are for a conventional oven.** For a fan oven, go 20 °C lower.
* **Use the middle shelf** unless a recipe says otherwise.
* **Wait before cutting.** Cakes need an hour, bread an hour, custard tarts five minutes.`,
      },
      {
        id: "biscuits",
        type: "recipes_group",
        taxonomy: "categories",
        slug: "biscuits-and-cookies",
      },
      {
        id: "cakes",
        type: "recipes_group",
        taxonomy: "categories",
        slug: "cakes",
      },
    ],
  },
  {
    title: "Cook Around the World",
    slug: "around-the-world",
    description:
      "Start with one dish from each cuisine, learn which few ingredients carry its flavour, and go from there.",
    date: "2026-09-03",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "You do not need forty jars to cook food from another country. Most cuisines rest on a handful of ingredients that turn up again and again. Buy those, cook three dishes, and you will use them up.",
      },
      {
        id: "starters",
        type: "recipe_carousel",
        recipeFeed: recipesBySlug(
          "lahmacun",
          "moqueca",
          "nasi-goreng",
          "kottbullar",
          "banh-mi",
          "injera",
        ),
      },
      {
        id: "pantry",
        type: "markdown",
        content: `## What to buy first

| Cuisine | Start with | Cook this |
| --- | --- | --- |
| Turkish | Pul biber, sumac, pomegranate molasses | [Lahmacun](/recipe/lahmacun) |
| Vietnamese | Fish sauce, rice paper, lemongrass | [Fresh spring rolls](/recipe/fresh-spring-rolls) |
| Indonesian | Kecap manis, shrimp paste, sambal | [Nasi goreng](/recipe/nasi-goreng) |
| Indian | Cumin, coriander, turmeric, garam masala | [Chana masala](/recipe/chana-masala) |
| Korean | Gochujang, gochugaru, sesame oil | [Bibimbap](/recipe/bibimbap) |
| Ethiopian | Berbere, teff flour | [Misir wot](/recipe/misir-wot) |
| Polish | Dried mushrooms, marjoram, soured cream | [Żurek](/recipe/zurek) |

Whole spices keep for about two years, and ground ones for six months. Buy small bags.`,
      },
      {
        id: "cuisines",
        type: "taxonomy_grid",
        heading: "Pick a cuisine",
        subheading: "Every one opens a list of its recipes",
        taxonomy: "cuisines",
        limit: 24,
      },
      {
        id: "spanish",
        type: "recipes_group",
        taxonomy: "cuisines",
        slug: "spanish",
      },
    ],
  },
  {
    title: "New to Cooking? Start Here",
    slug: "start-here",
    description:
      "The equipment that is worth buying, six recipes in a sensible order, and how the site helps while you cook.",
    date: "2026-09-02",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "You can cook most of this site with one good knife, two pans and a set of scales. Below are six dishes in order. Each one teaches something that the next one uses.",
      },
      {
        id: "kit",
        type: "markdown",
        content: `## What you need

* A cook's knife with a blade of about 20 cm, and a chopping board that does not slide
* A 28 cm frying pan and a 3-litre pan with a lid
* Digital scales. All our recipes are in grams and millilitres
* A baking tray, a wooden spoon, a colander and a set of measuring spoons

A thermometer, a stick blender and a cast-iron pan are good second purchases.`,
      },
      {
        id: "first",
        type: "recipes_list",
        heading: "Six recipes, in this order",
        subheading:
          "Emulsifying, seasoning, browning, roasting, simmering and baking",
        recipeFeed: recipesBySlug(
          "caesar-salad",
          "cacio-e-pepe",
          "french-omelette",
          "baked-salmon",
          "chana-masala",
          "banana-bread",
        ),
      },
      {
        id: "habits",
        type: "markdown",
        content: `## Five habits that help from day one

1. Read the whole recipe before you turn anything on.
2. Measure and chop everything first. It is slower, and much calmer.
3. Taste as you go, and add salt a little at a time.
4. Dry meat and vegetables before they hit the pan. Wet food steams.
5. Clear up while things simmer.`,
      },
      {
        id: "site",
        type: "faq",
        heading: "Using the recipes",
        items: [
          {
            question: "Can I change the number of servings?",
            answer:
              "Yes. Use the plus and minus buttons above the ingredients and the quantities change with them. Cooking times do not scale, so check a bigger batch by eye.",
          },
          {
            question: "What does cook mode do?",
            answer:
              "It shows one step at a time in large text, keeps the screen on, and turns the times in each step into timers you can start with a tap.",
          },
          {
            question: "How big is a spoon?",
            answer:
              "A tablespoon is 15 ml and a teaspoon is 5 ml, always level. For anything where it matters, we also give the weight.",
          },
        ],
      },
      {
        id: "next",
        type: "articles_list",
        heading: "Read next",
        articleFeed: { mode: "most_recent", articleIds: [], limit: 3 },
      },
    ],
  },
  {
    title: "Kitchen Conversions",
    slug: "kitchen-conversions",
    description:
      "Cups to grams, Fahrenheit and gas marks to Celsius, spoons to millilitres, and how to change the size of a cake tin.",
    date: "2026-09-01",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content:
          "Our recipes use grams, millilitres and °C. This page is for the ones you find elsewhere, such as an American cookbook or a handwritten card.",
      },
      {
        id: "tables",
        type: "markdown",
        content: `## Cups to grams

A US cup is 240 ml. What it weighs depends on what is in it.

| Ingredient | 1 cup | 1/2 cup | 1 tbsp |
| --- | --- | --- | --- |
| Plain flour | 125 g | 63 g | 8 g |
| Granulated or caster sugar | 200 g | 100 g | 12 g |
| Brown sugar, packed | 215 g | 107 g | 13 g |
| Icing sugar | 120 g | 60 g | 7 g |
| Butter | 227 g | 113 g | 14 g |
| Rolled oats | 90 g | 45 g | 6 g |
| Rice, uncooked | 190 g | 95 g | 12 g |
| Cocoa powder | 85 g | 43 g | 5 g |
| Honey or syrup | 340 g | 170 g | 21 g |
| Milk or water | 240 g | 120 g | 15 g |

## Oven temperatures

| °C | °C fan | °F | Gas mark | Often used for |
| --- | --- | --- | --- | --- |
| 140 | 120 | 275 | 1 | Meringues |
| 150 | 130 | 300 | 2 | Slow braises, custard |
| 160 | 140 | 325 | 3 | Shortbread, fruit cake |
| 180 | 160 | 350 | 4 | Cakes, cookies |
| 190 | 170 | 375 | 5 | Pies, lasagne |
| 200 | 180 | 400 | 6 | Roast vegetables |
| 220 | 200 | 425 | 7 | Roast potatoes, bread |
| 230 | 210 | 450 | 8 | Flatbreads |

## Spoons and small measures

| Measure | Metric |
| --- | --- |
| 1 teaspoon | 5 ml |
| 1 tablespoon | 15 ml |
| 1 Australian tablespoon | 20 ml |
| 1 US fluid ounce | 30 ml |
| 1 ounce | 28 g |
| 1 pound | 454 g |
| 1 stick of butter | 113 g |

## Changing the tin

Tins scale by area, not width. To go from one round tin to another, multiply the ingredients by this number.

| From → to | 18 cm | 20 cm | 23 cm | 26 cm |
| --- | --- | --- | --- | --- |
| **18 cm** | 1 | 1.25 | 1.6 | 2.1 |
| **20 cm** | 0.8 | 1 | 1.3 | 1.7 |
| **23 cm** | 0.6 | 0.75 | 1 | 1.3 |
| **26 cm** | 0.5 | 0.6 | 0.8 | 1 |

A 20 cm square tin holds about the same as a 23 cm round one.`,
      },
      {
        id: "tip",
        type: "callout",
        variant: "note",
        title: "Cups are never exact",
        text: "A scooped cup of flour can weigh 150 g, a spooned one 120 g. When a converted cake comes out dry, too much flour is the first thing to suspect.",
      },
      {
        id: "more",
        type: "articles_list",
        heading: "More kitchen basics",
        articleFeed: { mode: "most_recent", articleIds: [], limit: 3 },
      },
    ],
  },
  {
    title: "About Easy and Tasty",
    slug: "about",
    description:
      "What you will find here, how the recipes are written and where the pictures come from.",
    date: "2026-08-31",
    sections: [
      {
        id: "intro",
        type: "markdown",
        content: `Easy and Tasty is a collection of recipes for people who cook at home. It covers more than 30 cuisines, from ten-minute breakfasts to dishes that need a free afternoon, and everything is free to read without an account.

## How the recipes are written

* **Metric first.** Ingredients come in grams and millilitres, and temperatures in °C for a conventional oven.
* **Total time is total.** It includes chilling, proving and resting. Where a dish needs days of waiting, the description says so.
* **Steps say what to look for.** "Until golden and bubbling at the edges" is more useful than minutes alone, so you usually get both.
* **Safety where it counts.** Meat, fish, eggs and rice come with core temperatures and storage times.

## Tools on every recipe

* Change the servings and the ingredients recalculate.
* Cook mode shows one step at a time, with timers, and keeps your screen on.
* Recipes you have opened stay available offline.
* The print view leaves out everything but the recipe.`,
      },
      {
        id: "browse",
        type: "taxonomy_grid",
        heading: "Have a look around",
        subheading: "Start from the kind of meal you want",
        taxonomy: "categories",
        limit: 12,
      },
      {
        id: "pictures",
        type: "markdown",
        content: `## The pictures

Many of the pictures are generated with AI to show what each dish should look like. They are not photographs of our own cooking, so your plate will look a little different. Go by the times, temperatures and descriptions in the recipe.

## Found a mistake?

A wrong quantity can ruin a dinner. If something looks off, [tell us](/contact) which recipe it is and what happened.`,
      },
    ],
  },
];

const toRow = ({ date, sections, ...article }: SeedArticle) => {
  const image = `articles/${article.slug}.webp`;
  return {
    ...article,
    image: hasSeedImage(image) ? seedImage(image) : null,
    content: JSON.stringify(
      sections
        .filter(hasRecipes)
        .map((section) =>
          section.type === "markdown"
            ? { ...section, content: unlinkPendingRecipes(section.content) }
            : section,
        ),
    ),
    createdAt: new Date(`${date}T09:00:00Z`),
    publishedAt: new Date(`${date}T09:00:00Z`),
  };
};

export const MORE_ARTICLES = articles.map(toRow);
export const PAGES = pages.map(toRow);
