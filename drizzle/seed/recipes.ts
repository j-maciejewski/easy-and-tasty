import { existsSync } from "node:fs";

type SeedRecipe = {
  title: string;
  slug: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  /** Total minutes, resting and chilling included */
  time: number;
  servings: number;
  /** Cuisine and category slugs from data.ts */
  cuisines: string[];
  categories: string[];
  content: string;
};

/** Images live in public/mock/recipes/<slug>.webp */
export const ALL_MORE_RECIPES: SeedRecipe[] = [
  {
    title: "Gazpacho",
    slug: "gazpacho",
    description:
      "Chilled Andalusian tomato soup, blended until silky with cucumber, pepper, sherry vinegar and good olive oil.",
    difficulty: "easy",
    time: 140,
    servings: 4,
    cuisines: ["spanish"],
    categories: ["soups", "lunch", "vegetarian"],
    content: `Gazpacho needs no cooking, so everything depends on ripe tomatoes. Bread and olive oil give it body, sherry vinegar keeps it sharp, and two hours in the fridge pull the flavours together.

### Ingredients:

* 1 kg very ripe tomatoes, roughly chopped
* 1 small cucumber (about 200 g), peeled and chopped
* 1 green or red pepper, deseeded and chopped
* 1 small garlic clove
* 50 g day-old white bread, crusts removed
* 100 ml extra-virgin olive oil, plus extra to serve
* 2 tbsp (30 ml) sherry vinegar
* 1 1/2 tsp (8 g) fine salt

### Instructions:

1. Put the tomatoes, cucumber, pepper, garlic and salt in a large bowl. Toss and leave for 15 minutes, until the tomatoes have given up plenty of juice.
2. Tear in the bread and push it under the juice for 5 minutes to soften.
3. Tip everything into a blender and blend on high for 2 minutes, until completely smooth.
4. With the motor running, pour in the olive oil in a thin stream. The soup turns from red to orange and thickens slightly.
5. Add the vinegar, blend for 10 seconds, then pass through a fine sieve for a smoother soup.
6. Chill for at least 2 hours. Taste again when cold, because chilling dulls salt and acidity, and adjust.
7. Serve in cold bowls with a thread of olive oil and a little finely diced cucumber and pepper.

### Tips:

* If it is too thick, loosen it with a splash of ice-cold water.
* It keeps for 3 days in the fridge. Shake or stir before serving, as it separates.
* Out of season, use good cherry tomatoes; they are sweeter than large winter ones.`,
  },
  {
    title: "Mercimek Çorbası",
    slug: "mercimek-corbasi",
    description:
      "Smooth Turkish red lentil soup finished with sizzling paprika butter and a squeeze of lemon.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["soups", "lunch", "vegetarian", "beans-and-lentils"],
    content: `This is the soup you get at the start of a meal almost anywhere in Turkey. Red lentils collapse by themselves in about 20 minutes, so there is no soaking and very little work.

### Ingredients:

* 200 g split red lentils
* 2 tbsp (30 ml) olive oil
* 1 onion, chopped
* 1 carrot, chopped
* 1 potato (about 150 g), peeled and chopped
* 2 garlic cloves, sliced
* 1 tbsp (15 g) tomato purée
* 1 tsp ground cumin
* 1.2 litres vegetable stock or water
* 1 tsp (5 g) salt
* 1 lemon, cut into wedges

**For the paprika butter:**

* 40 g butter
* 1 tsp sweet paprika
* 1/2 tsp chilli flakes (pul biber if you have it)
* 1/2 tsp dried mint

### Instructions:

1. Rinse the lentils in a sieve until the water runs clear.
2. Heat the oil in a large pan over medium heat. Cook the onion and carrot for 6–8 minutes, until soft but not brown.
3. Add the garlic, tomato purée and cumin and stir for 1 minute.
4. Add the lentils, potato, stock and salt. Bring to the boil, skim off the foam, then cover partly and simmer for 20 minutes, until the lentils have fallen apart and the potato is tender.
5. Blend until smooth. Thin with hot water if needed; it should pour easily from a ladle.
6. Melt the butter in a small pan until it foams. Take it off the heat, stir in the paprika, chilli and mint, and let them sizzle for 20 seconds.
7. Ladle the soup into bowls, drizzle with the butter and serve with lemon wedges.

### Tips:

* Paprika burns in seconds, so add it to the butter off the heat.
* The soup thickens as it cools. Loosen it with water when reheating and check the salt.
* It freezes well for 3 months, without the butter.`,
  },
  {
    title: "Caldo Verde",
    slug: "caldo-verde",
    description:
      "Portuguese potato soup with finely shredded kale and slices of smoky chouriço.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["soups", "sausages"],
    content: `Caldo verde comes from the Minho in northern Portugal. The base is only potato, onion and garlic; the greens are cut as fine as grass and go in for the last few minutes so they stay bright.

### Ingredients:

* 700 g floury potatoes, peeled and cut into chunks
* 1 large onion, chopped
* 3 garlic cloves, sliced
* 4 tbsp (60 ml) olive oil
* 1.3 litres water or light chicken stock
* 200 g kale or cavolo nero, tough stems removed
* 150 g chouriço or cooking chorizo
* 1 1/2 tsp (8 g) salt
* Black pepper

### Instructions:

1. Heat 2 tbsp of the oil in a large pan over medium heat. Fry the chouriço whole for 5 minutes, turning, until browned. Lift it out and set aside.
2. Cook the onion in the same oil for 6 minutes until soft, then add the garlic for 1 minute.
3. Add the potatoes, water and salt. Bring to the boil and simmer for 20 minutes, until the potatoes are completely soft.
4. Meanwhile, stack the kale leaves, roll them tightly and slice into strips about 2 mm wide.
5. Blend the soup until smooth and return it to a gentle simmer.
6. Stir in the kale and cook for 4–5 minutes, until tender but still green.
7. Slice the chouriço into 5 mm rounds. If you used raw cooking chorizo, simmer the slices in the soup for 5 minutes to cook them through.
8. Serve with a few slices in each bowl and the remaining olive oil on top.

### Tips:

* Cutting the greens finely matters more than which greens you use. Spring greens and savoy cabbage also work.
* Cornbread is the traditional side.
* If you make it ahead, add the kale only when you reheat it.`,
  },
  {
    title: "Roasted Butternut Squash Soup",
    slug: "butternut-squash-soup",
    description:
      "Velvety squash soup made by roasting the vegetables first, so they taste sweet and nutty rather than watery.",
    difficulty: "easy",
    time: 65,
    servings: 4,
    cuisines: ["american"],
    categories: ["soups", "lunch", "vegetarian"],
    content: `Boiled squash makes a thin soup. Roasting drives off water and browns the edges, and that is where most of the flavour comes from.

### Ingredients:

* 1 butternut squash (about 1.2 kg)
* 1 large onion, cut into wedges
* 4 garlic cloves, unpeeled
* 3 tbsp (45 ml) olive oil
* 1 tsp (5 g) salt
* 900 ml vegetable stock
* 100 ml double cream, plus extra to serve
* 1/4 tsp grated nutmeg
* 2 tbsp pumpkin seeds
* Black pepper

### Instructions:

1. Heat the oven to 200 °C. Halve the squash lengthways, scoop out the seeds, and cut the flesh into 3 cm chunks. The skin softens and can stay on, but peel it for a brighter colour.
2. Toss the squash, onion and garlic with the oil and salt on a large tray, spread out in one layer.
3. Roast for 40 minutes, turning once, until soft and browned at the edges.
4. Toast the pumpkin seeds in a dry pan over medium heat for 3 minutes, until they start to pop.
5. Squeeze the garlic out of its skins into a pan. Add the roasted vegetables and stock, bring to the boil and simmer for 5 minutes.
6. Blend until completely smooth, then stir in the cream and nutmeg. Season with salt and pepper.
7. Serve with a swirl of cream and the pumpkin seeds.

### Tips:

* Use coconut milk instead of cream for a vegan version, and add 1 tsp grated ginger.
* Crowded vegetables steam instead of browning. Use two trays if needed.
* Keeps for 4 days in the fridge and 3 months in the freezer.`,
  },
  {
    title: "Tortilla Española",
    slug: "tortilla-espanola",
    description:
      "Thick Spanish omelette of potatoes and onion cooked slowly in olive oil, then set until just tender in the middle.",
    difficulty: "medium",
    time: 55,
    servings: 6,
    cuisines: ["spanish"],
    categories: ["lunch", "appetisers", "vegetarian"],
    content: `The potatoes are poached in oil rather than fried, so they turn soft and take on its flavour. Most of the oil is drained off and can be used again.

### Ingredients:

* 700 g waxy potatoes, peeled
* 1 large onion, thinly sliced
* 300 ml olive oil
* 7 large eggs
* 1 1/2 tsp (8 g) fine salt

### Instructions:

1. Cut the potatoes in quarters lengthways, then into slices about 3 mm thick. Toss with 1 tsp of the salt.
2. Heat the oil in a deep 24 cm non-stick frying pan over medium-low heat. Add the potatoes and onion; the oil should bubble gently.
3. Cook for 20–25 minutes, turning now and then, until a knife slides through the potatoes easily. They should not brown.
4. Drain in a colander over a heatproof bowl and leave for 5 minutes. Keep the oil.
5. Beat the eggs with the remaining salt in a large bowl. Fold in the warm potatoes and onion and leave for 10 minutes.
6. Heat 1 tbsp of the saved oil in the pan over medium-high heat. Pour in the mixture and stir for 30 seconds, then lower the heat to medium-low and cook for 5 minutes, until the edges are set and the middle still wobbles.
7. Put a flat plate larger than the pan on top, hold it firmly and turn the pan over in one movement. Slide the tortilla back in, tuck the edges under and cook for 3–4 minutes.
8. Slide it onto a plate and rest for 10 minutes before cutting into wedges.

### Tips:

* For a fully set centre, which is safer for young children, pregnant women and older people, give the second side 3 minutes more.
* Wear an oven glove when you flip, as hot oil can run out.
* It is as good at room temperature as it is warm, and works well in a packed lunch.`,
  },
  {
    title: "Bánh Mì",
    slug: "banh-mi",
    description:
      "Crisp Vietnamese baguette filled with lemongrass pork, quick-pickled carrot and daikon, cucumber, coriander and chilli.",
    difficulty: "medium",
    time: 60,
    servings: 4,
    cuisines: ["vietnamese"],
    categories: ["sandwiches-wraps-and-rolls", "lunch", "pork"],
    content: `A good bánh mì balances rich pork, sharp pickles and fresh herbs in bread with a thin, crackly crust. The pickles and marinade both take 30 minutes, so start them together.

### Ingredients:

**For the pickles:**

* 150 g carrot, cut into matchsticks
* 150 g daikon, cut into matchsticks
* 120 ml rice vinegar
* 120 ml warm water
* 2 tbsp (25 g) sugar
* 1 tsp (5 g) salt

**For the pork:**

* 500 g pork shoulder steaks, sliced 5 mm thick
* 2 lemongrass stalks, tender part only, finely chopped
* 3 garlic cloves, finely chopped
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (15 ml) soy sauce
* 1 tbsp (15 g) brown sugar
* 2 tbsp (30 ml) neutral oil

**To assemble:**

* 4 small, light baguettes (about 100 g each)
* 80 g mayonnaise
* 1/2 cucumber, cut into long strips
* 1 red chilli, sliced
* 30 g fresh coriander

### Instructions:

1. Stir the vinegar, water, sugar and salt for the pickles until dissolved. Add the carrot and daikon and leave for 30 minutes.
2. Mix the pork with the lemongrass, garlic, fish sauce, soy sauce, sugar and half the oil. Leave for 30 minutes.
3. Heat the oven to 180 °C and warm the baguettes for 5 minutes to crisp the crust.
4. Heat the remaining oil in a large frying pan over high heat. Cook the pork in two batches for 2–3 minutes per side, until browned at the edges and cooked through.
5. Split the baguettes along one side and pull out a little of the crumb. Spread both sides with mayonnaise.
6. Fill with pork, drained pickles, cucumber, chilli and plenty of coriander. Serve straight away.

### Tips:

* Freeze the pork for 20 minutes before slicing to get thin, even pieces.
* The pickles keep for 2 weeks in the fridge and also suit rice bowls.
* For a vegetarian version, marinate and fry 400 g firm tofu, and use soy sauce instead of fish sauce.`,
  },
  {
    title: "Fresh Spring Rolls (Gỏi Cuốn)",
    slug: "fresh-spring-rolls",
    description:
      "Soft rice-paper rolls with prawns, rice noodles and herbs, served with a warm peanut and hoisin dip.",
    difficulty: "medium",
    time: 45,
    servings: 4,
    cuisines: ["vietnamese"],
    categories: ["appetisers", "lunch", "seafood"],
    content: `Unlike fried spring rolls, these are served cool and taste mostly of herbs. The first one or two may be loose. By the third you will have the knack.

### Ingredients:

**For the rolls:**

* 12 rice paper wrappers (22 cm)
* 300 g cooked, peeled king prawns
* 100 g dried rice vermicelli
* 1 small head of soft lettuce
* 1 carrot, cut into thin matchsticks
* 1/2 cucumber, cut into thin strips
* 20 g fresh mint
* 20 g fresh coriander

**For the dip:**

* 80 g smooth peanut butter
* 3 tbsp (45 ml) hoisin sauce
* 1 tbsp (15 ml) lime juice
* 80 ml hot water
* 1 tbsp chopped roasted peanuts

### Instructions:

1. Pour boiling water over the vermicelli and leave for 5 minutes, or as the packet says. Rinse under cold water and drain well.
2. Slice the prawns in half lengthways. Lay out all the fillings within reach.
3. Whisk the peanut butter, hoisin, lime juice and hot water until smooth. Scatter with the peanuts.
4. Fill a wide dish with warm water. Dip one wrapper for 5 seconds. It should still feel slightly firm, because it goes on softening on the board.
5. Lay it on a damp board. Put lettuce, a small handful of noodles, carrot, cucumber and herbs across the lower third.
6. Fold the bottom over the filling, fold in the sides, and roll once. Lay 3 prawn halves, pink side down, on the wrapper and finish rolling tightly.
7. Repeat with the rest, keeping finished rolls apart under a damp cloth. Serve within 2 hours with the dip.

### Tips:

* Rolls that touch will stick together and tear. Leave a gap or put lettuce between them.
* Oversoaked wrappers are the most common reason for splitting.
* Swap the prawns for strips of fried tofu for a vegetarian version.`,
  },
  {
    title: "Lahmacun",
    slug: "lahmacun",
    description:
      "Thin, crisp Turkish flatbreads baked with a spiced lamb, tomato and pepper topping and rolled up with parsley and lemon.",
    difficulty: "medium",
    time: 110,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["lunch", "mince", "lamb", "bread"],
    content: `Lahmacun is rolled much thinner than pizza and has no cheese. The topping goes on raw in a layer you can almost see through, so it cooks in the few minutes the bread needs.

### Ingredients:

**For the dough:**

* 400 g strong white bread flour
* 7 g fast-action dried yeast
* 1 tsp (5 g) salt
* 1 tsp (4 g) sugar
* 240 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the topping:**

* 300 g minced lamb (about 20% fat)
* 1 onion, quartered
* 1 red pepper, deseeded
* 2 tomatoes, deseeded
* 2 garlic cloves
* 20 g flat-leaf parsley
* 2 tbsp (30 g) tomato purée
* 1 tsp sweet paprika
* 1 tsp ground cumin
* 1/2 tsp chilli flakes
* 1 tsp (5 g) salt

**To serve:**

* 1 small red onion, thinly sliced
* 20 g flat-leaf parsley
* 1 lemon, cut into wedges

### Instructions:

1. Mix the flour, yeast, salt and sugar. Add the water and oil and knead for 8 minutes, until smooth. Cover and leave for 1 hour, until doubled.
2. Pulse the onion, pepper, tomatoes, garlic and parsley in a food processor until finely chopped. Tip into a sieve and press out the liquid.
3. Mix the vegetables with the lamb, tomato purée, spices and salt until it forms a spreadable paste.
4. Put a baking stone or heavy tray in the oven and heat to 250 °C for at least 20 minutes.
5. Divide the dough into 8 balls. Roll each into a 20 cm circle about 2 mm thick, on baking paper.
6. Spread a thin layer of topping (about 60 g) right to the edge of each round.
7. Slide onto the hot tray, two at a time, and bake for 6–8 minutes, until the edges are browned and the lamb is cooked.
8. Stack them under a clean cloth so they stay soft enough to roll. Serve with onion, parsley and a good squeeze of lemon.

### Tips:

* Squeeze the vegetables well, or the base turns soggy.
* Freeze baked lahmacun with paper between them and reheat for 3 minutes in a hot oven.`,
  },
  {
    title: "Nasi Goreng",
    slug: "nasi-goreng",
    description:
      "Indonesian fried rice, dark and savoury from sweet soy sauce and shrimp paste, topped with a crisp fried egg.",
    difficulty: "easy",
    time: 25,
    servings: 2,
    cuisines: ["indonesian"],
    categories: ["rice", "dinner", "lunch"],
    content: `Kecap manis, a thick sweet soy sauce, gives nasi goreng its colour and slight caramel taste. Use cold cooked rice, since fresh rice steams and clumps in the pan.

### Ingredients:

* 400 g cold cooked jasmine rice (about 150 g uncooked)
* 3 tbsp (45 ml) neutral oil
* 3 shallots, sliced
* 3 garlic cloves, chopped
* 1 red chilli, sliced
* 1/2 tsp shrimp paste (optional)
* 150 g chicken thigh, cut into 1 cm pieces
* 2 tbsp (30 ml) kecap manis
* 1 tbsp (15 ml) soy sauce
* 2 spring onions, sliced
* 2 eggs
* 1/4 cucumber, sliced, to serve
* 1 tomato, sliced, to serve

### Instructions:

1. Break up the rice with wet hands so there are no lumps.
2. Heat 2 tbsp of the oil in a wok over high heat. Stir-fry the shallots, garlic, chilli and shrimp paste for 1 minute.
3. Add the chicken and cook for 4 minutes, until no pink remains.
4. Add the rice and toss for 3 minutes, pressing it against the hot sides of the wok.
5. Pour the kecap manis and soy sauce around the edge and toss for 1–2 minutes, until every grain is coated and the rice smells toasted. Stir in the spring onions.
6. Fry the eggs in the remaining oil in a separate pan for 2–3 minutes, until the edges are crisp.
7. Serve the rice with an egg on top and cucumber and tomato on the side.

### Tips:

* No kecap manis? Simmer 2 tbsp soy sauce with 2 tbsp brown sugar for 1 minute.
* Cool leftover rice quickly, refrigerate it within an hour and use it within a day.
* Leave out the chicken and shrimp paste for a vegetarian version.`,
  },
  {
    title: "Caesar Salad",
    slug: "caesar-salad",
    description:
      "Crisp romaine, garlicky croutons and Parmesan in a proper anchovy and lemon dressing, made in one bowl.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["american"],
    categories: ["salads", "lunch"],
    content: `Bottled Caesar dressing tastes mostly of vinegar. This one takes five minutes, and starting from mayonnaise means it cannot split and contains no home-separated raw egg.

### Ingredients:

**For the croutons:**

* 200 g sourdough or ciabatta, torn into 2 cm pieces
* 2 tbsp (30 ml) olive oil
* 1/4 tsp salt

**For the dressing:**

* 100 g mayonnaise
* 4 anchovy fillets, finely chopped
* 1 small garlic clove, finely grated
* 1 tbsp (15 ml) lemon juice
* 1 tsp (5 g) Dijon mustard
* 1 tsp (5 ml) Worcestershire sauce
* 30 g Parmesan, finely grated
* 1 tbsp (15 ml) cold water

**For the salad:**

* 2 romaine lettuces (about 500 g)
* 30 g Parmesan, shaved
* Black pepper

### Instructions:

1. Heat the oven to 200 °C. Toss the bread with the oil and salt on a tray and bake for 10–12 minutes, turning once, until golden and crisp outside.
2. Separate the lettuce leaves, wash them in very cold water and dry thoroughly. Tear large leaves in half.
3. In your largest bowl, whisk all the dressing ingredients. It should coat the back of a spoon; add a little more water if it is stiff.
4. Add the lettuce and turn it with your hands until every leaf is coated.
5. Add the croutons and half the shaved Parmesan and toss once more.
6. Finish with the remaining Parmesan and plenty of black pepper. Serve at once.

### Tips:

* Wet leaves dilute the dressing. A salad spinner earns its place here.
* To make it a main course, add 400 g grilled chicken breast, cooked to 74 °C and sliced.
* The dressing keeps for 3 days in the fridge.`,
  },
  {
    title: "Salade Niçoise",
    slug: "salade-nicoise",
    description:
      "A full meal from the south of France: tuna, eggs, green beans, tomatoes and olives with a mustard and anchovy dressing.",
    difficulty: "easy",
    time: 35,
    servings: 4,
    cuisines: ["french"],
    categories: ["salads", "lunch", "seafood"],
    content: `Purists in Nice leave out cooked vegetables. This is the version most of us know, with potatoes and beans, which turns it into a proper lunch.

### Ingredients:

**For the salad:**

* 400 g small new potatoes, halved
* 200 g fine green beans, trimmed
* 4 large eggs
* 2 x 160 g jars or tins of tuna in olive oil, drained
* 300 g ripe tomatoes, cut into wedges
* 1 little gem lettuce, leaves separated
* 80 g small black olives
* 1/2 small red onion, thinly sliced

**For the dressing:**

* 5 tbsp (75 ml) extra-virgin olive oil
* 1 1/2 tbsp (22 ml) red wine vinegar
* 1 tsp (5 g) Dijon mustard
* 2 anchovy fillets, finely chopped
* 1/2 small garlic clove, grated

### Instructions:

1. Put the potatoes in a pan of cold salted water, bring to the boil and simmer for 12–15 minutes, until tender. Add the beans for the last 3 minutes. Drain, then cool the beans in iced water.
2. Boil the eggs for 8 minutes. Cool in cold water, peel and halve.
3. Whisk the dressing ingredients in a small jug and season with pepper. Taste before adding salt, since the anchovies bring plenty.
4. Toss the warm potatoes with 2 tbsp of the dressing.
5. Arrange the lettuce on a large plate, then add the potatoes, beans, tomatoes and onion.
6. Break the tuna into large flakes over the top. Add the eggs and olives and pour over the rest of the dressing.

### Tips:

* Dress the potatoes while they are warm, when they absorb the most flavour.
* For a dinner version, sear 4 fresh tuna steaks for 1–2 minutes per side.
* For lunchboxes, pack the dressing separately.`,
  },
  {
    title: "Tabbouleh",
    slug: "tabbouleh",
    description:
      "A bright Lebanese salad that is mostly parsley, with mint, tomato, a little bulgur and plenty of lemon.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["lebanese"],
    categories: ["salads", "sides", "lunch", "vegetarian"],
    content: `Tabbouleh is a herb salad with some grain in it, not the other way round. Fine bulgur needs no boiling, because the juice from the lemon and tomatoes softens it.

### Ingredients:

* 40 g fine bulgur wheat
* 200 g flat-leaf parsley (about 3 large bunches)
* 30 g fresh mint
* 300 g firm ripe tomatoes
* 4 spring onions, very finely sliced
* 80 ml lemon juice (about 2 lemons)
* 80 ml extra-virgin olive oil
* 1 tsp (5 g) salt
* 1/4 tsp ground allspice

### Instructions:

1. Wash the herbs and dry them completely in a salad spinner, then on a clean cloth.
2. Dice the tomatoes into 5 mm cubes over a bowl to catch the juice. Stir the bulgur, tomatoes, juice and lemon juice together and leave for 15 minutes.
3. Cut the thick stems off the parsley. Gather it into a tight bundle and slice it as finely as you can with a sharp knife. Do the same with the mint leaves.
4. Add the herbs and spring onions to the bulgur.
5. Pour over the oil, add the salt and allspice, and toss. Taste, and add more lemon if it needs it.
6. Serve within an hour, with lettuce leaves for scooping.

### Tips:

* Slice once and stop. Chopping back and forth bruises parsley and makes the salad wet.
* With coarse bulgur, soak it in boiling water for 20 minutes and drain well first.
* Use cooked quinoa instead of bulgur for a gluten-free version.`,
  },
  {
    title: "Simit",
    slug: "simit",
    description:
      "Turkish bread rings dipped in grape molasses and rolled in toasted sesame, with a crisp shell and chewy middle.",
    difficulty: "medium",
    time: 130,
    servings: 8,
    cuisines: ["turkish"],
    categories: ["bread", "breakfast", "snacks", "vegetarian"],
    content: `Street sellers in Istanbul stack simit high on trays and carts. The molasses dip gives the crust its deep colour and holds a thick coat of sesame.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 1 1/2 tsp (8 g) salt
* 1 tbsp (12 g) sugar
* 300 ml lukewarm water
* 2 tbsp (30 ml) neutral oil

**For the coating:**

* 80 ml grape or pomegranate molasses
* 80 ml water
* 1 tbsp (8 g) plain flour
* 200 g sesame seeds

### Instructions:

1. Mix the flour, yeast, salt and sugar. Add the water and oil and knead for 10 minutes, until smooth and quite firm. Cover and leave for 1 hour, until doubled.
2. Toast the sesame seeds in a dry pan over medium heat for 4–5 minutes, stirring, until golden. Cool on a plate.
3. Whisk the molasses, water and flour in a wide bowl.
4. Divide the dough into 8 pieces. Split each in two and roll into ropes 45 cm long. Twist the two ropes together and join the ends to make a ring.
5. Dip each ring in the molasses mixture, let it drip, then press both sides into the sesame.
6. Put on two lined trays and leave for 20 minutes. Heat the oven to 220 °C.
7. Bake for 15–18 minutes, until deep brown. Cool on a rack for 10 minutes.

### Tips:

* No grape molasses? Use 60 ml black treacle or date syrup mixed with 100 ml water.
* Eat them on the day, with white cheese, tomato and tea, or freeze and refresh for 5 minutes at 180 °C.`,
  },
  {
    title: "Rosemary Focaccia",
    slug: "focaccia",
    description:
      "Deeply dimpled Italian flatbread with a crisp, oily base and an open, airy crumb. No kneading, just time.",
    difficulty: "easy",
    time: 240,
    servings: 8,
    cuisines: ["italian"],
    categories: ["bread", "sides", "snacks", "vegetarian"],
    content: `This is a very wet dough, and that is what makes the holes. Folding it a few times in the bowl does the work of kneading, so it suits a first attempt at bread.

### Ingredients:

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 2 tsp (10 g) fine salt
* 400 ml lukewarm water
* 6 tbsp (90 ml) extra-virgin olive oil
* 3 sprigs of rosemary, leaves picked
* 1 tsp flaky sea salt

### Instructions:

1. Mix the flour, yeast and fine salt in a large bowl. Add the water and 1 tbsp of the oil and stir until no dry flour is left. Cover and leave for 20 minutes.
2. With a wet hand, take one edge of the dough, stretch it up and fold it over the middle. Turn the bowl and repeat 8 times. Cover and leave for 20 minutes, then do one more round of folds.
3. Cover and leave for 1 hour 30 minutes, until doubled and bubbly.
4. Pour 2 tbsp of the oil into a 23 x 33 cm metal tin and spread it over the base and sides. Tip in the dough and turn it once to coat. Stretch it gently towards the corners; if it springs back, wait 10 minutes and try again.
5. Leave uncovered for 45 minutes, until puffy and jiggling when you move the tin. Heat the oven to 220 °C.
6. Drizzle with 2 tbsp of the oil. Oil your fingers and press straight down to the base of the tin all over. Scatter with rosemary and flaky salt.
7. Bake for 22–25 minutes, until golden on top and crisp underneath.
8. Brush with the last of the oil. Lift out after 5 minutes and cool on a rack so the base stays crisp.

### Tips:

* For more flavour, let the dough rise in the fridge overnight after the folds, then continue from step 4 and allow 2 hours in the tin.
* Halved cherry tomatoes or sliced onions can go on before baking.
* It is best on the day. Revive leftovers for 5 minutes at 200 °C.`,
  },
  {
    title: "Skillet Cornbread",
    slug: "cornbread",
    description:
      "American cornbread baked in a hot buttered pan for a crisp brown crust and a tender, slightly sweet crumb.",
    difficulty: "easy",
    time: 35,
    servings: 8,
    cuisines: ["american"],
    categories: ["bread", "sides", "vegetarian"],
    content: `Batter that hits a hot pan starts to fry straight away, and that makes the crust. Everything else is one bowl and a whisk. Serve it with chilli, ribs or soup.

### Ingredients:

* 180 g fine cornmeal or polenta (not instant)
* 125 g plain flour
* 50 g caster sugar
* 1 tbsp (12 g) baking powder
* 1 tsp (5 g) salt
* 2 large eggs
* 300 ml buttermilk
* 100 g butter

### Instructions:

1. Put a 25 cm cast-iron or ovenproof frying pan in the oven and heat it to 200 °C.
2. Melt 80 g of the butter and let it cool for 5 minutes.
3. Whisk the cornmeal, flour, sugar, baking powder and salt in a large bowl.
4. Beat the eggs and buttermilk together, then stir them into the dry ingredients with the melted butter. Stop as soon as no dry flour remains; small lumps are fine.
5. Take the hot pan out carefully, add the remaining butter and swirl to coat. Scrape in the batter. It should sizzle.
6. Bake for 20–22 minutes, until golden and a skewer in the middle comes out clean.
7. Cool for 10 minutes before cutting into wedges.

### Tips:

* No buttermilk? Stir 1 tbsp lemon juice into 290 ml milk and leave for 5 minutes.
* Add 100 g sweetcorn and 1 chopped jalapeño for a savoury version.
* Without a cast-iron pan, use a 20 cm square metal tin and bake for 25 minutes.`,
  },
  {
    title: "Naan",
    slug: "naan",
    description:
      "Soft, blistered yoghurt flatbreads cooked in a very hot dry pan and brushed with garlic butter.",
    difficulty: "easy",
    time: 95,
    servings: 6,
    cuisines: ["indian"],
    categories: ["bread", "sides", "vegetarian"],
    content: `A tandoor reaches around 450 °C. At home, a cast-iron pan heated until it smokes gets close enough for bubbles and charred spots.

### Ingredients:

* 350 g strong white bread flour
* 7 g fast-action dried yeast
* 1 tsp (4 g) sugar
* 1 tsp (5 g) salt
* 150 ml lukewarm water
* 120 g plain full-fat yoghurt
* 1 tbsp (15 ml) neutral oil
* 40 g butter
* 2 garlic cloves, finely grated
* 1 tbsp chopped fresh coriander

### Instructions:

1. Mix the flour, yeast, sugar and salt. Add the water, yoghurt and oil and bring together into a soft dough.
2. Knead for 6–8 minutes, until smooth and a little tacky. Cover and leave for 1 hour, until doubled.
3. Divide into 6 balls, cover and rest for 10 minutes so they roll out easily.
4. Melt the butter with the garlic over low heat for 1 minute. Stir in the coriander.
5. Heat a heavy frying pan over high heat for 5 minutes, until very hot. Do not oil it.
6. Roll one ball into an oval about 5 mm thick. Lay it in the pan and cook for 1–2 minutes, until the top is covered in bubbles and the base has dark spots.
7. Turn and cook for 1 minute more. Brush with garlic butter and wrap in a clean cloth while you cook the rest.

### Tips:

* Roll each naan just before it goes in the pan. Rolled dough left standing sticks to the board.
* Open a window, as a properly hot pan smokes.
* Cooked naan freeze well. Warm them from frozen for 3 minutes at 180 °C.`,
  },
  {
    title: "Injera",
    slug: "injera",
    description:
      "Ethiopia's spongy, sour teff flatbread, which works as plate, cutlery and side dish. The batter ferments for two days first.",
    difficulty: "hard",
    // Hands-on only: cards print minutes, and "2940 min" helps nobody
    time: 45,
    servings: 6,
    cuisines: ["ethiopian"],
    categories: ["bread", "sides", "vegetarian"],
    content: `Most of the time here is fermentation, which takes about two days and needs no attention. The hands-on work is around 45 minutes. Serve it under Doro Wat or Misir Wot and tear off pieces to scoop with.

### Ingredients:

* 300 g teff flour
* 100 g plain flour
* 700 ml lukewarm water, plus about 150 ml to thin the batter
* 1/4 tsp fast-action dried yeast
* 1 tsp (5 g) salt
* 1 tsp (5 ml) neutral oil, for the pan

### Instructions:

1. Whisk the teff flour, plain flour and yeast with 700 ml water in a large glass or ceramic bowl until smooth.
2. Cover with a cloth and leave at room temperature for 48 hours. It should bubble, smell pleasantly sour and form a layer of dark liquid on top.
3. Pour off the dark liquid. Stir in the salt and enough water to make a batter like thin cream.
4. Leave for 30 minutes, until small bubbles appear again.
5. Heat a 28 cm non-stick frying pan with a lid over medium heat and wipe it with an oiled cloth.
6. Pour in about 120 ml of batter in a spiral from the outside in, and tilt the pan to fill any gaps.
7. Cook uncovered for 1 minute, until holes cover the surface. Put the lid on and steam for 2 minutes, until the top is dry and the edges lift. Do not turn it over.
8. Slide onto a clean cloth and cool completely before stacking. Repeat with the rest.

### Tips:

* Throw the batter away if you see coloured or fuzzy mould. A grey liquid on top is normal.
* If there are no holes, the pan is too cool or the batter too thick.
* Use all teff for a gluten-free version. It is more fragile, so make smaller rounds.`,
  },
  {
    title: "Chicken Satay with Peanut Sauce",
    slug: "chicken-satay",
    description:
      "Indonesian grilled chicken skewers in a turmeric and coriander marinade with a rich, lightly spicy peanut sauce.",
    difficulty: "easy",
    time: 90,
    servings: 4,
    cuisines: ["indonesian"],
    categories: ["chicken", "appetisers", "dinner", "grill-and-barbecue"],
    content: `Thigh meat stays juicy over fierce heat, and a little sugar in the marinade helps the edges char. The sauce can be made while the chicken marinates.

### Ingredients:

**For the skewers:**

* 600 g skinless, boneless chicken thighs, cut into 2 cm strips
* 2 garlic cloves, grated
* 1 tbsp (15 g) grated fresh ginger
* 1 tsp ground turmeric
* 2 tsp ground coriander
* 2 tbsp (30 ml) kecap manis or soy sauce
* 1 tbsp (15 g) brown sugar
* 1 tbsp (15 ml) neutral oil
* 12 bamboo skewers

**For the peanut sauce:**

* 150 g crunchy peanut butter
* 200 ml coconut milk
* 1 tbsp (15 ml) kecap manis or soy sauce
* 1 tbsp (15 ml) lime juice
* 1 tsp (5 g) sambal oelek or chilli paste
* 1 tsp (5 g) brown sugar

### Instructions:

1. Mix the garlic, ginger, spices, kecap manis, sugar and oil. Stir in the chicken, cover and chill for 1 hour.
2. Soak the skewers in cold water for 30 minutes so they do not burn.
3. Warm all the sauce ingredients in a small pan over low heat, stirring, for 5 minutes, until smooth. Thin with a little water if it gets stiff.
4. Thread the chicken onto the skewers, folding the strips so they lie flat.
5. Heat a grill, barbecue or griddle pan to high. Cook the skewers for 8–10 minutes, turning often, until charred at the edges and 74 °C inside.
6. Rest for 2 minutes and serve with the warm sauce.

### Tips:

* Chicken breast works, but take it off the heat as soon as it reaches 74 °C.
* Add cucumber, red onion and rice to make a meal of it.
* The sauce thickens in the fridge. Loosen it with hot water.`,
  },
  {
    title: "Puff-Puff",
    slug: "puff-puff",
    description:
      "Round, golden Nigerian doughnuts, crisp outside and stretchy inside, with a hint of nutmeg.",
    difficulty: "easy",
    time: 90,
    servings: 6,
    cuisines: ["west-african"],
    categories: ["snacks", "desserts", "vegetarian"],
    content: `Puff-puff is sold on street corners and turns up at every Nigerian party. The batter is too wet to roll, so you squeeze it from your hand straight into the oil.

### Ingredients:

* 400 g plain flour
* 100 g caster sugar
* 7 g fast-action dried yeast
* 1/2 tsp ground nutmeg
* 1/2 tsp (3 g) salt
* 320 ml lukewarm water
* 1 litre neutral oil, for deep-frying
* 2 tbsp icing sugar, to serve (optional)

### Instructions:

1. Whisk the flour, sugar, yeast, nutmeg and salt in a large bowl.
2. Add the water and beat with your hand or a wooden spoon for 3 minutes, until you have a thick, stretchy batter with no lumps.
3. Cover and leave somewhere warm for 1 hour, until doubled and full of bubbles.
4. Pour the oil into a deep, heavy pan, no more than half full, and heat it to 170 °C.
5. Wet your hand, scoop up some batter and squeeze it between thumb and forefinger so a ball about 3 cm across drops into the oil. Or use two oiled spoons.
6. Fry 6–8 at a time for 4–5 minutes, turning them until evenly golden brown.
7. Drain on kitchen paper. Break one open to check that the middle is cooked. Dust with icing sugar if you like.

### Tips:

* Oil that is too hot browns the outside before the middle cooks. Use a thermometer and let the oil recover between batches.
* Never leave hot oil unattended.
* They are best within a few hours of frying.`,
  },
  {
    title: "Tequeños",
    slug: "tequenos",
    description:
      "Venezuelan party snack: sticks of salty white cheese wrapped in ribbons of dough and fried until crisp.",
    difficulty: "medium",
    time: 75,
    servings: 6,
    cuisines: ["venezuelan"],
    categories: ["appetisers", "snacks", "vegetarian"],
    content: `No Venezuelan wedding or birthday is complete without a tray of these. Wrap them carefully, because any gap lets the melted cheese out into the oil.

### Ingredients:

* 300 g plain flour, plus extra for dusting
* 1 tsp (5 g) salt
* 1 tbsp (12 g) sugar
* 60 g cold butter, cubed
* 1 large egg
* 80 ml cold water
* 400 g queso blanco or halloumi
* 1 litre neutral oil, for deep-frying

### Instructions:

1. Rub the flour, salt, sugar and butter together until it looks like breadcrumbs. Beat the egg with the water, add it, and bring together into a dough.
2. Knead for 3 minutes until smooth. Wrap and chill for 30 minutes.
3. Cut the cheese into 24 sticks, about 7 cm long and 1 cm thick. Pat dry.
4. Roll the dough out 2 mm thick on a floured surface and cut into strips 1.5 cm wide.
5. Seal one end of a cheese stick with dough, then wind the strip around it, overlapping by half each time. Pinch the other end closed. Repeat with the rest.
6. Chill the wrapped sticks for 15 minutes.
7. Heat the oil to 175 °C in a deep, heavy pan, no more than half full. Fry in batches of 6 for 3–4 minutes, turning, until golden.
8. Drain on kitchen paper and serve hot.

### Tips:

* Freeze them wrapped but uncooked. Fry from frozen at 165 °C for 5–6 minutes.
* A garlic and coriander mayonnaise is a good dip.
* Mozzarella melts too fast and tends to leak. Choose a firm cheese.`,
  },
  {
    title: "Patatas Bravas",
    slug: "patatas-bravas",
    description:
      "Crisp fried potatoes with a smoky, spicy tomato sauce and a spoonful of garlic mayonnaise.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["spanish"],
    categories: ["sides", "appetisers", "snacks", "vegetarian"],
    content: `Every bar in Madrid has its own bravas sauce, and most of them guard it. This one gets its colour and smoke from pimentón, Spanish smoked paprika.

### Ingredients:

**For the potatoes:**

* 1 kg floury potatoes, peeled and cut into 2.5 cm chunks
* 4 tbsp (60 ml) olive oil
* 1 tsp (5 g) salt

**For the sauce:**

* 2 tbsp (30 ml) olive oil
* 1 small onion, finely chopped
* 2 garlic cloves, chopped
* 2 tsp smoked paprika
* 1/2 tsp hot chilli powder or cayenne
* 400 g tin of chopped tomatoes
* 1 tbsp (15 ml) sherry vinegar
* 1 tsp (4 g) sugar

**To serve:**

* 80 g mayonnaise
* 1 small garlic clove, grated

### Instructions:

1. Heat the oven to 220 °C with a large tray inside.
2. Boil the potatoes in salted water for 6 minutes. Drain, leave to steam dry for 5 minutes, then shake the colander to roughen the edges.
3. Toss the potatoes with the oil and salt on the hot tray. Roast for 30–35 minutes, turning twice, until crisp and golden.
4. Meanwhile, heat the oil for the sauce over medium heat and cook the onion for 8 minutes. Add the garlic, paprika and chilli and stir for 30 seconds.
5. Add the tomatoes and sugar and simmer for 15 minutes, until thick. Add the vinegar, blend until smooth and season with salt.
6. Mix the mayonnaise with the grated garlic.
7. Pile the potatoes on a plate and spoon over the hot sauce and garlic mayonnaise. Serve at once.

### Tips:

* Sauce goes on at the last second. The potatoes soften quickly.
* The sauce keeps for 5 days in the fridge and is also good with eggs.`,
  },
  {
    title: "Blini with Smoked Salmon",
    slug: "blini",
    description:
      "Small yeasted buckwheat pancakes, warm from the pan, with soured cream, smoked salmon and dill.",
    difficulty: "medium",
    time: 100,
    servings: 6,
    cuisines: ["russian"],
    categories: ["pancakes", "appetisers", "breakfast"],
    content: `Buckwheat gives blini their nutty taste, and yeast with whisked egg white makes them light. The recipe makes about 30 small ones, enough for a party tray or a generous brunch.

### Ingredients:

**For the blini:**

* 100 g buckwheat flour
* 100 g plain flour
* 1 tsp (4 g) fast-action dried yeast
* 1 tsp (4 g) sugar
* 1/2 tsp (3 g) salt
* 280 ml lukewarm milk
* 1 large egg, separated
* 40 g butter, melted

**For the topping:**

* 200 g soured cream or crème fraîche
* 200 g smoked salmon
* 10 g fresh dill
* 1 lemon

### Instructions:

1. Whisk both flours with the yeast, sugar and salt. Add the milk and egg yolk and whisk to a smooth batter.
2. Cover and leave somewhere warm for 1 hour, until bubbly.
3. Stir in half the melted butter. Whisk the egg white to soft peaks and fold it in gently.
4. Heat a large non-stick pan over medium heat and brush it with a little of the remaining butter.
5. Drop in level tablespoons of batter, spaced apart. Cook for 1–2 minutes, until bubbles break on the surface, then turn and cook for 1 minute more.
6. Keep the cooked blini warm under a cloth while you fry the rest.
7. Top each with a teaspoon of soured cream, a piece of salmon, a sprig of dill and a few drops of lemon juice.

### Tips:

* Blini can be made a day ahead. Warm them for 5 minutes at 150 °C under foil, then add the toppings.
* Beetroot and horseradish cream makes a good vegetarian topping.`,
  },
  {
    title: "Honey Nut Granola",
    slug: "granola",
    description:
      "Crunchy baked oats with almonds, hazelnuts and seeds, sweetened with honey and full of proper clusters.",
    difficulty: "easy",
    time: 45,
    servings: 10,
    cuisines: ["american"],
    categories: ["breakfast", "snacks", "vegetarian"],
    content: `Home-made granola is less sweet than most boxes and costs less for what goes in it. Pressing the mixture down and leaving it alone while it cools is what makes clusters.

### Ingredients:

* 300 g rolled oats
* 100 g almonds, roughly chopped
* 50 g hazelnuts, roughly chopped
* 50 g pumpkin seeds
* 1 tsp ground cinnamon
* 1/2 tsp (3 g) salt
* 80 ml neutral oil or melted coconut oil
* 120 g runny honey
* 1 tsp (5 ml) vanilla extract
* 100 g raisins or dried cranberries

### Instructions:

1. Heat the oven to 150 °C and line a large tray with baking paper.
2. Mix the oats, nuts, seeds, cinnamon and salt in a large bowl.
3. Warm the oil and honey in a small pan for 1–2 minutes, until runny. Stir in the vanilla, pour over the oats and mix until everything looks damp.
4. Tip onto the tray and press down firmly with the back of a spoon into a layer about 1.5 cm thick.
5. Bake for 25–30 minutes, turning the tray round halfway, until golden. It will still feel soft.
6. Leave on the tray without touching it for at least 30 minutes, until cold and crisp.
7. Break into clusters and stir in the dried fruit. Store in an airtight jar for up to 3 weeks.

### Tips:

* Add dried fruit only after baking, or it turns hard and bitter.
* Use maple syrup instead of honey for a vegan version, and for babies under one year, who should not have honey.
* Serve 50 g with yoghurt and fresh fruit.`,
  },
  {
    title: "French Omelette",
    slug: "french-omelette",
    description:
      "Three eggs, butter and two minutes: a smooth, pale omelette with a soft, creamy middle.",
    difficulty: "medium",
    time: 10,
    servings: 1,
    cuisines: ["french"],
    categories: ["breakfast", "lunch", "vegetarian"],
    content: `There is nothing to hide behind in a plain omelette, so it is a good way to learn heat control. The aim is a smooth outside with little or no browning and a centre that is barely set.

### Ingredients:

* 3 large eggs
* 1 pinch of fine salt
* 15 g butter
* 1 tbsp finely chopped chives or parsley
* 20 g Gruyère, finely grated (optional)

### Instructions:

1. Beat the eggs and salt with a fork for 30 seconds, until no streaks of white remain.
2. Melt the butter in a 20 cm non-stick frying pan over medium heat, until it foams but does not brown.
3. Pour in the eggs. Stir constantly with a spatula for 30–40 seconds, shaking the pan, until small soft curds form and the eggs look like loose scrambled egg.
4. Stop stirring and smooth the surface. Leave for 20 seconds so the base sets.
5. Scatter over the cheese, if using. Take the pan off the heat, tilt it, and fold the omelette towards the far edge.
6. Turn it out onto a warm plate, seam side down. Rub with a little butter, scatter with the herbs and eat right away.

### Tips:

* If the eggs brown, the pan was too hot. Lift it off the heat for a few seconds whenever things move too fast.
* For fully set eggs, cover the pan off the heat for 1 minute before folding.
* Make one at a time. A bigger omelette is much harder to fold.`,
  },
  {
    title: "Moqueca",
    slug: "moqueca",
    description:
      "Brazilian fish and prawn stew from Bahia with coconut milk, peppers, lime and bright orange palm oil.",
    difficulty: "medium",
    time: 50,
    servings: 4,
    cuisines: ["brazilian"],
    categories: ["seafood", "stews", "dinner"],
    content: `Moqueca is layered in the pot and barely stirred, so the fish stays in large pieces. Dendê, red palm oil, gives it the traditional colour and flavour. Olive oil with paprika is a fair stand-in.

### Ingredients:

* 600 g firm white fish (cod, hake or monkfish), cut into 5 cm pieces
* 250 g raw king prawns, peeled
* 3 tbsp (45 ml) lime juice
* 3 garlic cloves, finely chopped
* 1 tsp (5 g) salt
* 2 tbsp (30 ml) olive oil
* 1 large onion, sliced into rings
* 1 red pepper, sliced into rings
* 1 yellow or green pepper, sliced into rings
* 4 tomatoes, sliced
* 1 red chilli, sliced
* 400 ml coconut milk
* 2 tbsp (30 ml) dendê oil, or olive oil mixed with 1 tsp paprika
* 20 g fresh coriander, chopped

### Instructions:

1. Mix the fish and prawns with the lime juice, garlic and salt. Chill for 15 minutes, no longer, as the acid starts to cook the fish.
2. Heat the olive oil in a wide, heavy pan over medium heat. Lay in half the onion, peppers and tomatoes and cook for 5 minutes without stirring.
3. Arrange the fish on top with its marinade, keeping the prawns back. Cover with the rest of the vegetables, the chilli and half the coriander.
4. Pour over the coconut milk. Bring to a gentle simmer, cover partly and cook for 12 minutes.
5. Tuck in the prawns, spoon over the dendê and cook for 4–5 minutes, until the prawns are pink and the fish flakes easily.
6. Taste for salt and lime, scatter with the remaining coriander and serve with rice.

### Tips:

* Shake the pan instead of stirring, to keep the fish whole.
* Use a firm fish. Thin fillets fall apart.`,
  },
  {
    title: "Swedish Meatballs (Köttbullar)",
    slug: "kottbullar",
    description:
      "Small, tender beef and pork meatballs in cream gravy with mashed potato and lingonberry jam.",
    difficulty: "medium",
    time: 60,
    servings: 4,
    cuisines: ["swedish"],
    categories: ["dinner", "mince", "beef"],
    content: `Soaked breadcrumbs keep these soft, and a pinch of allspice gives them their Swedish taste. The gravy is made in the same pan, so all the browned bits end up in the sauce.

### Ingredients:

**For the meatballs:**

* 60 g fresh white breadcrumbs
* 100 ml milk
* 1 small onion, finely grated
* 300 g minced beef
* 200 g minced pork
* 1 large egg
* 1/2 tsp ground allspice
* 1 1/4 tsp (6 g) salt
* 30 g butter

**For the gravy:**

* 25 g butter
* 25 g plain flour
* 400 ml beef stock
* 100 ml double cream
* 1 tsp (5 ml) soy sauce
* 1 tsp (5 g) Dijon mustard

**To serve:**

* 800 g mashed potato
* 120 g lingonberry jam

### Instructions:

1. Soak the breadcrumbs in the milk for 10 minutes.
2. Add the onion, both meats, egg, allspice and salt. Mix with your hand until just combined and slightly sticky.
3. With wet hands, roll into about 32 balls of 25 g each.
4. Melt the butter in a large frying pan over medium heat. Fry the meatballs in two batches for 8–10 minutes, rolling them round the pan, until browned all over and 71 °C inside. Set aside.
5. Melt the butter for the gravy in the same pan, stir in the flour and cook for 1 minute.
6. Add the stock a little at a time, whisking. Stir in the cream, soy sauce and mustard and simmer for 5 minutes, until it coats a spoon.
7. Return the meatballs to the gravy for 2 minutes to warm through.
8. Serve with mashed potato and lingonberry jam.

### Tips:

* Cranberry sauce is the closest swap for lingonberry jam.
* Freeze the browned meatballs without gravy for up to 3 months.`,
  },
  {
    title: "Bangers and Mash",
    slug: "bangers-and-mash",
    description:
      "Slowly browned pork sausages on buttery mash with a dark, sweet onion gravy.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["british"],
    categories: ["dinner", "sausages", "pork"],
    content: `Two things make this better than the sum of its parts: patience with the onions, and sausages cooked gently enough that they do not burst.

### Ingredients:

**For the sausages and gravy:**

* 8 good pork sausages (about 600 g)
* 1 tbsp (15 ml) neutral oil
* 25 g butter
* 3 onions (about 400 g), thinly sliced
* 1 tsp (4 g) sugar
* 1 tbsp (8 g) plain flour
* 400 ml beef stock
* 1 tbsp (15 ml) Worcestershire sauce
* 1 tsp (5 g) wholegrain mustard

**For the mash:**

* 1 kg floury potatoes, peeled and cut into chunks
* 75 g butter
* 100 ml whole milk
* 1 tsp (5 g) salt

### Instructions:

1. Heat the oil in a large frying pan over medium-low heat. Cook the sausages for 18–20 minutes, turning often, until evenly brown and 74 °C inside. Keep warm.
2. Meanwhile, put the potatoes in cold salted water, bring to the boil and simmer for 15–18 minutes, until completely tender.
3. Melt the butter in the sausage pan. Add the onions and sugar and cook over medium heat for 15 minutes, stirring now and then, until soft and brown.
4. Stir in the flour for 1 minute. Add the stock bit by bit, then the Worcestershire sauce and mustard. Simmer for 5 minutes, until glossy.
5. Drain the potatoes and let them steam dry for 2 minutes. Warm the milk and butter, then mash everything together with the salt.
6. Serve the sausages on the mash with plenty of gravy.

### Tips:

* Don't prick the sausages. It lets the juices out and dries them.
* The gravy can be made 2 days ahead.
* Peas or buttered cabbage are the classic sides.`,
  },
  {
    title: "Roast Leg of Lamb",
    slug: "roast-leg-of-lamb",
    description:
      "Leg of lamb studded with garlic and rosemary, roasted until pink and served with a simple pan gravy.",
    difficulty: "medium",
    time: 150,
    servings: 6,
    cuisines: ["british"],
    categories: ["dinner", "lamb"],
    content: `Lamb is forgiving to roast: the outside is always well done and the middle pink, so there is a slice for everyone. A thermometer takes away the guesswork.

### Ingredients:

* 1 leg of lamb on the bone (about 2 kg)
* 4 garlic cloves, cut into slivers
* 4 sprigs of rosemary
* 2 tbsp (30 ml) olive oil
* 2 tsp (10 g) flaky salt
* 1 tsp black pepper
* 2 onions, thickly sliced
* 2 carrots, cut into chunks
* 1 tbsp (8 g) plain flour
* 150 ml red wine
* 400 ml lamb or beef stock

### Instructions:

1. Take the lamb out of the fridge 1 hour before roasting. Heat the oven to 220 °C.
2. Make about 20 small cuts, 2 cm deep, all over the lamb. Push a sliver of garlic and a few rosemary leaves into each.
3. Rub with the oil, salt and pepper. Put the onions and carrots in a roasting tin and sit the lamb on top.
4. Roast for 20 minutes, then lower the oven to 180 °C and roast for 50–60 minutes more. For pink meat, take it out when the thickest part reads 55 °C. For well done, go to 68 °C.
5. Lift the lamb onto a board, cover loosely with foil and rest for 20 minutes. It will rise by about 5 °C.
6. Spoon most of the fat out of the tin and set it over medium heat. Stir in the flour for 1 minute, add the wine and let it bubble for 2 minutes.
7. Add the stock and simmer for 8 minutes, scraping the base. Strain into a warm jug.
8. Carve across the grain and serve with the gravy.

### Tips:

* Without a thermometer, allow 15 minutes per 500 g at 180 °C after the first 20 minutes for medium.
* Leftovers make a good Shepherd's Pie.`,
  },
  {
    title: "Kofta Kebabs",
    slug: "kofta-kebabs",
    description:
      "Juicy minced lamb kebabs with cumin, parsley and onion, grilled on skewers and served with yoghurt and flatbread.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["dinner", "lamb", "mince", "grill-and-barbecue"],
    content: `Kneading the meat until it turns sticky keeps it on the skewer. A half-hour rest in the fridge helps too.

### Ingredients:

**For the kofta:**

* 600 g minced lamb (about 20% fat)
* 1 onion (about 150 g), grated
* 2 garlic cloves, grated
* 20 g flat-leaf parsley, finely chopped
* 2 tsp ground cumin
* 1 tsp ground coriander
* 1 tsp sweet paprika
* 1/2 tsp chilli flakes
* 1 1/2 tsp (8 g) salt

**For the yoghurt sauce:**

* 200 g thick natural yoghurt
* 1 tbsp (15 ml) lemon juice
* 1/2 garlic clove, grated
* 1/4 tsp salt

**To serve:**

* 4 flatbreads
* 2 tomatoes, sliced
* 1 small red onion, thinly sliced

### Instructions:

1. Squeeze the grated onion in a clean cloth to remove as much liquid as you can.
2. Mix the onion with the lamb, garlic, parsley, spices and salt. Knead for 3 minutes, until the mixture is sticky and holds together.
3. Divide into 8 and press each piece around a flat metal skewer in a sausage shape about 12 cm long. Chill for 20 minutes.
4. Stir the sauce ingredients together.
5. Heat a barbecue, grill or griddle pan to high and oil it lightly.
6. Cook the kofta for 8–10 minutes, turning every 2 minutes, until charred outside and 71 °C inside.
7. Warm the flatbreads for 30 seconds on each side. Serve with the kofta, tomatoes, onion and yoghurt sauce.

### Tips:

* If you use wooden skewers, soak them in water for 30 minutes first.
* No skewers? Shape into 8 flat ovals and fry for 4 minutes per side.
* Half beef and half lamb gives a milder flavour.`,
  },
  {
    title: "Baked Salmon with Lemon and Dill",
    slug: "baked-salmon",
    description:
      "Salmon fillets baked with butter, garlic, lemon and dill. On the table in 25 minutes.",
    difficulty: "easy",
    time: 25,
    servings: 4,
    cuisines: ["american"],
    categories: ["seafood", "dinner"],
    content: `A moderate oven and an eye on the clock are all it takes. Salmon is at its best when the centre has only just turned opaque.

### Ingredients:

* 4 skin-on salmon fillets (about 150 g each)
* 40 g butter, melted
* 2 garlic cloves, finely grated
* 1 lemon
* 15 g fresh dill, chopped
* 3/4 tsp (4 g) salt
* Black pepper

### Instructions:

1. Heat the oven to 190 °C and line a tray with baking paper. Take the salmon out of the fridge 10 minutes before cooking.
2. Finely grate the zest of half the lemon into the butter. Stir in the garlic and half the dill. Cut the lemon into slices.
3. Pat the salmon dry and lay it skin side down on the tray. Season with the salt and pepper.
4. Spoon over the butter and lay a lemon slice on each fillet.
5. Bake for 12–14 minutes, until the salmon flakes when pressed. The thickest part should read 52 °C for moist and slightly translucent, or 63 °C for fully cooked.
6. Rest for 2 minutes. Scatter with the remaining dill and spoon over the juices from the tray.

### Tips:

* Thin tail pieces cook faster. Take them out 3 minutes earlier.
* Potatoes with green beans, or a cucumber salad, are good on the side.
* Leftovers are excellent cold in sandwiches the next day.`,
  },
  {
    title: "Moules Marinières",
    slug: "moules-marinieres",
    description:
      "Mussels steamed in white wine with shallots, garlic and parsley. Bring bread for the broth.",
    difficulty: "easy",
    time: 30,
    servings: 2,
    cuisines: ["french"],
    categories: ["seafood", "dinner"],
    content: `Mussels look like restaurant food, yet they are cheap and cook in about four minutes. The only real work is checking and cleaning them.

### Ingredients:

* 1 kg fresh mussels in their shells
* 30 g butter
* 3 shallots, finely chopped
* 2 garlic cloves, finely chopped
* 1 sprig of thyme
* 200 ml dry white wine
* 75 ml double cream (optional)
* 20 g flat-leaf parsley, chopped
* 1 small baguette, to serve

### Instructions:

1. Rinse the mussels in cold water. Pull off any beards and scrape off barnacles. Throw away any with broken shells, and any open ones that do not close when tapped firmly.
2. Melt the butter in a large pan with a tight lid over medium heat. Cook the shallots for 4 minutes, until soft. Add the garlic and thyme for 1 minute.
3. Turn the heat to high and pour in the wine. When it boils hard, tip in the mussels and cover.
4. Cook for 3–4 minutes, shaking the pan twice, until the shells have opened.
5. Lift the mussels into warm bowls with a slotted spoon. Throw away any that are still shut.
6. Boil the broth for 1 minute. Stir in the cream, if using, and the parsley. Taste before adding salt, as mussels are salty.
7. Pour the broth over the mussels, leaving the last spoonful in the pan in case of grit. Serve with the bread.

### Tips:

* Buy mussels on the day you cook them and keep them in the fridge in a bowl under a damp cloth, never in water or a sealed bag.
* Use dry cider in place of the wine for a Normandy version.`,
  },
  {
    title: "Baked Mac and Cheese",
    slug: "mac-and-cheese",
    description:
      "Macaroni in a smooth Cheddar and Gruyère sauce, baked under a layer of crisp buttered breadcrumbs.",
    difficulty: "easy",
    time: 50,
    servings: 6,
    cuisines: ["american"],
    categories: ["dinner", "pasta"],
    content: `Grainy sauce comes from cheese that got too hot. Take the pan off the heat before you add it, and it melts into a smooth sauce every time.

### Ingredients:

* 400 g macaroni
* 60 g butter
* 50 g plain flour
* 900 ml whole milk
* 1 tsp (5 g) Dijon mustard
* 1/4 tsp grated nutmeg
* 250 g mature Cheddar, grated
* 100 g Gruyère, grated
* 1 tsp (5 g) salt

**For the topping:**

* 60 g fresh breadcrumbs
* 20 g butter, melted
* 30 g Parmesan, grated

### Instructions:

1. Heat the oven to 200 °C. Boil the macaroni in salted water for 2 minutes less than the packet says. Drain.
2. Melt the butter in a large pan over medium heat, stir in the flour and cook for 2 minutes without browning.
3. Add the milk a little at a time, whisking until smooth. Simmer gently for 5 minutes, stirring, until it coats a spoon.
4. Take the pan off the heat and wait 1 minute. Stir in the mustard, nutmeg, Cheddar, Gruyère and salt until melted.
5. Fold in the macaroni. It should look too saucy; the pasta absorbs a lot in the oven.
6. Tip into a 2-litre baking dish. Mix the topping ingredients and scatter them over.
7. Bake for 20–25 minutes, until golden and bubbling at the edges. Rest for 5 minutes before serving.

### Tips:

* Grate the cheese yourself. Ready-grated cheese is coated with starch and melts less smoothly.
* You can assemble it a day ahead and keep it in the fridge. Add 10 minutes to the baking time.`,
  },
  {
    title: "Lasagne alla Bolognese",
    slug: "lasagne",
    description:
      "Slow-cooked beef and pork ragù layered with pasta, béchamel and Parmesan, baked until the edges crisp.",
    difficulty: "medium",
    time: 210,
    servings: 8,
    cuisines: ["italian"],
    categories: ["dinner", "pasta", "mince", "beef"],
    content: `This is a weekend project, but almost all of it is simmering time. The ragù is better the next day, so you can split the work over two evenings.

### Ingredients:

**For the ragù:**

* 2 tbsp (30 ml) olive oil
* 100 g pancetta, diced
* 1 onion, finely chopped
* 1 carrot, finely chopped
* 1 celery stick, finely chopped
* 500 g minced beef
* 250 g minced pork
* 150 ml red wine
* 2 tbsp (30 g) tomato purée
* 500 g passata
* 200 ml beef stock
* 100 ml whole milk
* 1 1/2 tsp (8 g) salt

**For the béchamel:**

* 70 g butter
* 70 g plain flour
* 1 litre whole milk
* 1/4 tsp grated nutmeg
* 1/2 tsp (3 g) salt

**To assemble:**

* 300 g dried egg lasagne sheets
* 120 g Parmesan, finely grated

### Instructions:

1. Heat the oil in a heavy pan over medium heat. Cook the pancetta for 5 minutes, then add the onion, carrot and celery and cook for 10 minutes, until soft.
2. Turn up the heat, add the beef and pork and cook for 10 minutes, breaking it up, until the liquid has gone and the meat browns.
3. Pour in the wine and let it bubble for 2 minutes. Stir in the tomato purée, passata, stock, milk and salt.
4. Cover partly and simmer very gently for 1 hour 45 minutes, stirring now and then, until thick.
5. For the béchamel, melt the butter, stir in the flour and cook for 2 minutes. Whisk in the milk gradually and simmer for 5 minutes, until it coats a spoon. Season with the nutmeg and salt.
6. Heat the oven to 190 °C. Spread a little ragù over a 23 x 33 cm dish. Layer pasta, ragù, béchamel and a handful of Parmesan, and repeat to make 4 or 5 layers. Finish with béchamel and the rest of the Parmesan.
7. Bake for 40 minutes, until browned and bubbling and a knife goes in easily.
8. Rest for 15 minutes, so that the slices hold their shape.

### Tips:

* If the top browns too fast, cover it loosely with foil.
* Freeze in portions for up to 3 months.`,
  },
  {
    title: "Chana Masala",
    slug: "chana-masala",
    description:
      "North Indian chickpeas in a tangy tomato, ginger and spice sauce. Vegan, filling and mostly from the cupboard.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["indian"],
    categories: ["dinner", "stews", "vegetarian", "beans-and-lentils"],
    content: `Tinned chickpeas make this a weeknight dinner. Crushing some of them thickens the sauce without cream, and a squeeze of lemon at the end wakes it up.

### Ingredients:

* 3 tbsp (45 ml) neutral oil
* 1 tsp cumin seeds
* 2 onions, finely chopped
* 4 garlic cloves, grated
* 1 tbsp (15 g) grated fresh ginger
* 1 green chilli, finely chopped
* 1 tbsp ground coriander
* 1 tsp ground cumin
* 1/2 tsp ground turmeric
* 1/2 tsp chilli powder
* 400 g tin of chopped tomatoes
* 2 x 400 g tins of chickpeas, drained
* 250 ml water
* 1 tsp (5 g) salt
* 1 tsp garam masala
* 1 tbsp (15 ml) lemon juice
* 15 g fresh coriander, chopped

### Instructions:

1. Heat the oil in a wide pan over medium heat. Add the cumin seeds and let them sizzle for 30 seconds.
2. Add the onions and cook for 10–12 minutes, stirring often, until golden brown.
3. Add the garlic, ginger and chilli and stir for 1 minute. Add the ground coriander, cumin, turmeric and chilli powder and cook for 30 seconds.
4. Stir in the tomatoes and cook for 8 minutes, until thick and the oil shows at the edges.
5. Add the chickpeas, water and salt. Crush about a quarter of the chickpeas against the side of the pan.
6. Simmer for 15 minutes, until the sauce clings to the chickpeas.
7. Take off the heat and stir in the garam masala and lemon juice. Scatter with coriander.

### Tips:

* Properly browned onions give most of the flavour, so do not rush step 2.
* Serve with Naan or rice.
* It tastes better on day two and freezes for 3 months.`,
  },
  {
    title: "Chicken Pot Pie",
    slug: "chicken-pot-pie",
    description:
      "Tender chicken, carrots and peas in a creamy thyme sauce under a golden puff pastry lid.",
    difficulty: "medium",
    time: 85,
    servings: 6,
    cuisines: ["american"],
    categories: ["dinner", "pies", "chicken"],
    content: `Ready-made pastry makes this realistic for a weeknight. Let the filling cool before the lid goes on, so the pastry puffs up instead of melting.

### Ingredients:

* 800 g skinless, boneless chicken thighs, cut into 3 cm pieces
* 2 tbsp (30 ml) olive oil
* 50 g butter
* 1 onion, chopped
* 2 carrots, diced
* 2 celery sticks, diced
* 50 g plain flour
* 500 ml chicken stock
* 150 ml double cream
* 150 g frozen peas
* 2 tsp thyme leaves
* 1 tsp (5 g) salt
* 320 g ready-rolled puff pastry
* 1 egg, beaten

### Instructions:

1. Heat the oil in a wide pan over medium-high heat. Brown the chicken in two batches for 4 minutes each. Set aside.
2. Melt the butter in the same pan over medium heat. Cook the onion, carrots and celery for 8 minutes, until starting to soften.
3. Stir in the flour for 1 minute. Add the stock gradually, stirring, then the cream, thyme and salt.
4. Return the chicken and simmer for 10 minutes, until the sauce is thick and the chicken reaches 74 °C. Stir in the peas.
5. Tip into a 2-litre pie dish and cool for 20 minutes. Heat the oven to 200 °C.
6. Brush the rim of the dish with egg. Lay the pastry over, trim the excess and press the edge with a fork. Cut 2 slits in the top and brush with egg.
7. Bake for 28–32 minutes, until the pastry is deep golden and the filling bubbles through the slits.
8. Rest for 10 minutes before serving.

### Tips:

* Leftover roast chicken works: skip step 1 and add 500 g with the peas.
* The filling can be made 2 days ahead and chilled.`,
  },
  {
    title: "Black Bean Burgers",
    slug: "black-bean-burger",
    description:
      "Firm, smoky veggie burgers that hold together in the pan, with lettuce, tomato and lime mayonnaise.",
    difficulty: "easy",
    time: 60,
    servings: 4,
    cuisines: ["american"],
    categories: [
      "burgers",
      "lunch",
      "dinner",
      "vegetarian",
      "beans-and-lentils",
    ],
    content: `Bean burgers go mushy when the beans are wet. Drying them in the oven for 15 minutes first fixes that, and the patties can be fried or grilled without falling apart.

### Ingredients:

**For the burgers:**

* 2 x 400 g tins of black beans, drained and rinsed
* 1 red onion, finely chopped
* 1 tbsp (15 ml) olive oil, plus 2 tbsp (30 ml) for frying
* 2 garlic cloves, grated
* 1 tsp smoked paprika
* 1 tsp ground cumin
* 60 g dried breadcrumbs
* 1 large egg
* 50 g Cheddar, grated
* 1 tsp (5 g) salt

**To serve:**

* 4 burger buns
* 80 g mayonnaise
* 1 tbsp (15 ml) lime juice
* 1 large tomato, sliced
* 4 lettuce leaves

### Instructions:

1. Heat the oven to 160 °C. Spread the beans on a lined tray and bake for 15 minutes, until they split and look dry.
2. Meanwhile, cook the onion in 1 tbsp of the oil over medium heat for 6 minutes. Add the garlic, paprika and cumin for 1 minute.
3. Mash the beans roughly with a fork, leaving about a third in pieces. Mix in the onion, breadcrumbs, egg, cheese and salt.
4. Shape into 4 patties, 2 cm thick. Chill for 15 minutes.
5. Heat the remaining oil in a frying pan over medium heat. Fry the patties for 5 minutes per side, until a dark crust forms.
6. Toast the cut sides of the buns for 1 minute. Mix the mayonnaise and lime juice.
7. Build the burgers with the lime mayonnaise, lettuce, patty and tomato.

### Tips:

* On a barbecue, brush the patties with oil and use a sheet of foil for the first side.
* Freeze shaped, uncooked patties between sheets of paper. Thaw before frying.`,
  },
  {
    title: "Buttermilk Fried Chicken Burger",
    slug: "fried-chicken-burger",
    description:
      "Craggy, crunchy buttermilk chicken in a soft bun with pickles and a quick slaw.",
    difficulty: "medium",
    time: 160,
    servings: 4,
    cuisines: ["american"],
    categories: ["burgers", "chicken", "dinner"],
    content: `Buttermilk seasons and tenderises the chicken. A few spoonfuls of it rubbed into the flour make the rough lumps that turn into crunch.

### Ingredients:

**For the chicken:**

* 4 skinless, boneless chicken thighs (about 120 g each)
* 250 ml buttermilk
* 2 tsp (10 g) salt
* 200 g plain flour
* 50 g cornflour
* 2 tsp sweet paprika
* 1 tsp garlic powder
* 1/2 tsp cayenne pepper
* 1 tsp (4 g) baking powder
* 1 litre neutral oil, for deep-frying

**For the slaw:**

* 200 g white cabbage, finely shredded
* 1 carrot, grated
* 60 g mayonnaise
* 1 tbsp (15 ml) cider vinegar

**To serve:**

* 4 brioche burger buns
* 80 g sliced gherkins

### Instructions:

1. Mix the buttermilk with half the salt. Add the chicken, cover and chill for 2 hours, or overnight.
2. Toss the slaw ingredients with a pinch of salt and chill.
3. Whisk the flour, cornflour, paprika, garlic powder, cayenne, baking powder and remaining salt. Drizzle in 3 tbsp of the buttermilk and rub it through with your fingers to make lumps.
4. Lift each thigh from the buttermilk and press it hard into the flour on both sides. Leave on a rack for 10 minutes.
5. Heat the oil to 170 °C in a deep, heavy pan, no more than half full.
6. Fry two pieces at a time for 6–8 minutes, turning once, until deep golden and 74 °C inside. Drain on a rack.
7. Toast the buns for 1 minute. Fill with slaw, chicken and gherkins.

### Tips:

* A rack keeps the coating crisp. On kitchen paper the underside steams.
* Never leave hot oil unattended, and keep a lid nearby.`,
  },
  {
    title: "Pizza with Prosciutto and Rocket",
    slug: "pizza-prosciutto",
    description:
      "Crisp tomato and mozzarella pizza topped after baking with prosciutto, peppery rocket and shaved Parmesan.",
    difficulty: "medium",
    time: 120,
    servings: 4,
    cuisines: ["italian"],
    categories: ["pizza", "dinner"],
    content: `The prosciutto and rocket go on once the pizza is out of the oven. Baked prosciutto turns salty and hard, and rocket wilts to nothing.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 2 tsp (10 g) salt
* 325 ml lukewarm water
* 1 tbsp (15 ml) olive oil

**For the topping:**

* 300 g passata
* 1/2 tsp (3 g) salt
* 300 g mozzarella, torn and drained
* 150 g prosciutto, thinly sliced
* 80 g rocket
* 40 g Parmesan, shaved
* 2 tbsp (30 ml) extra-virgin olive oil

### Instructions:

1. Mix the flour, yeast and salt. Add the water and oil and knead for 10 minutes, until smooth and springy.
2. Cover and leave for 1 hour, until doubled. Divide into 4 balls, cover and rest for 20 minutes.
3. Put a baking stone or upside-down heavy tray on the top shelf and heat the oven as hot as it goes, 250 °C or more, for at least 30 minutes.
4. Leave the mozzarella on kitchen paper for 15 minutes. Season the passata with the salt.
5. Press one ball out from the middle with your fingertips, then stretch it to a 28 cm circle on baking paper, leaving a thicker rim.
6. Spread with 4 tbsp of passata and a quarter of the mozzarella. Slide onto the hot tray and bake for 7–9 minutes, until the rim is blistered.
7. Top straight away with a quarter of the prosciutto, rocket and Parmesan and a little olive oil. Repeat with the rest.

### Tips:

* For better flavour, make the dough with only 2 g yeast and leave it in the fridge for 24 hours.
* Go light on the sauce. Too much makes the middle soggy.`,
  },
  {
    title: "Brigadeiros",
    slug: "brigadeiros",
    description:
      "Brazil's birthday-party sweet: soft chocolate fudge balls made from condensed milk and rolled in sprinkles.",
    difficulty: "easy",
    time: 90,
    servings: 20,
    cuisines: ["brazilian"],
    categories: ["desserts", "snacks", "vegetarian"],
    content: `Three ingredients and constant stirring. The mixture is ready when a spoon drawn across the pan leaves a clear path for a couple of seconds.

### Ingredients:

* 1 tin (397 g) sweetened condensed milk
* 30 g cocoa powder
* 30 g butter, plus extra for your hands
* 1 pinch of salt
* 100 g chocolate sprinkles

### Instructions:

1. Sift the cocoa into a heavy pan. Add the condensed milk, butter and salt and whisk until no lumps remain.
2. Cook over medium-low heat, stirring constantly with a spatula and scraping the base, for 10–12 minutes. It is ready when it pulls away from the bottom and a line drawn through it stays open for 2 seconds.
3. Scrape onto a buttered plate, press cling film onto the surface and cool for 1 hour.
4. Butter your hands and roll the mixture into 20 balls, about 2.5 cm across.
5. Roll in the sprinkles, pressing gently, and put in small paper cases.

### Tips:

* Low heat and steady stirring prevent burnt patches. If you find any, do not scrape them in.
* If the balls will not hold their shape, cook the mixture for 2 minutes more and cool again.
* They keep for 3 days at cool room temperature, or a week in the fridge.
* Roll them in chopped pistachios or desiccated coconut for a change.`,
  },
  {
    title: "Kanelbullar",
    slug: "kanelbullar",
    description:
      "Swedish cinnamon buns with cardamom in the dough and crunchy pearl sugar on top.",
    difficulty: "medium",
    time: 150,
    servings: 16,
    cuisines: ["swedish"],
    categories: ["snacks", "breakfast", "bread", "vegetarian"],
    content: `These are less sweet than American cinnamon rolls and have no icing. Freshly ground cardamom makes a clear difference, so crush the seeds yourself if you can.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 80 g caster sugar
* 2 tsp ground cardamom
* 1/2 tsp (3 g) salt
* 260 ml whole milk
* 80 g butter, cubed
* 1 egg

**For the filling:**

* 100 g butter, very soft
* 80 g soft light brown sugar
* 1 1/2 tbsp (12 g) ground cinnamon

**To finish:**

* 1 egg, beaten
* 3 tbsp (30 g) pearl sugar

### Instructions:

1. Warm the milk and butter until the butter just melts. Cool to lukewarm, about 37 °C.
2. Mix the flour, yeast, sugar, cardamom and salt. Add the milk mixture and egg and knead for 8–10 minutes, until smooth and elastic.
3. Cover and leave for 1 hour, until doubled.
4. Beat the filling ingredients to a smooth paste.
5. Roll the dough into a 40 x 50 cm rectangle on a lightly floured surface. Spread the filling right to the edges.
6. Roll up tightly from the long side. Cut into 16 slices and put them on two lined trays, tucking the loose ends underneath.
7. Cover and leave for 40 minutes, until puffy. Heat the oven to 220 °C.
8. Brush with egg and scatter with pearl sugar. Bake for 9–11 minutes, until golden brown. Cool under a clean cloth so they stay soft.

### Tips:

* Crushed sugar cubes can stand in for pearl sugar.
* Freeze on the day of baking. They thaw in an hour, or in 5 minutes at 160 °C.`,
  },
  {
    title: "Pastéis de Nata",
    slug: "pasteis-de-nata",
    description:
      "Portuguese custard tarts with shatteringly crisp pastry and a scorched, cinnamon-scented filling.",
    difficulty: "hard",
    time: 75,
    servings: 12,
    cuisines: ["portuguese"],
    categories: ["desserts", "pies", "vegetarian"],
    content: `Bakeries in Lisbon use ovens far hotter than ours. Shop-bought all-butter pastry, a thin custard and your oven's highest setting get you most of the way there.

### Ingredients:

* 320 g all-butter puff pastry, in a sheet
* 200 g caster sugar
* 100 ml water
* 1 cinnamon stick
* 2 strips of lemon zest
* 30 g plain flour
* 300 ml whole milk
* 6 large egg yolks
* 1 tsp (5 ml) vanilla extract
* 1 tsp ground cinnamon, to serve

### Instructions:

1. Put the sugar, water, cinnamon stick and lemon zest in a small pan. Bring to the boil and cook for 3 minutes, without stirring. Take off the heat.
2. Whisk the flour with a splash of the milk until smooth. Heat the rest of the milk until steaming, whisk it into the flour, return to the pan and cook for 2 minutes, whisking, until thickened.
3. Remove the cinnamon and zest and pour the syrup slowly into the milk mixture, whisking. Cool for 10 minutes, then whisk in the yolks and vanilla. Strain into a jug.
4. Heat the oven to its highest setting, 250 °C or more, with a heavy tray on the top shelf.
5. Roll the pastry sheet up tightly from the short side. Cut into 12 slices and put each one, spiral side up, in a hole of a buttered muffin tin.
6. With wet thumbs, press each slice from the middle outwards until it lines the hole and stands just above the rim. Chill for 10 minutes.
7. Fill each case three-quarters full with custard. Put the tin on the hot tray and bake for 12–15 minutes, until the pastry is deep golden and the tops have dark spots.
8. Cool in the tin for 5 minutes, then on a rack. Dust with cinnamon and eat slightly warm.

### Tips:

* If the pastry is done but the tops are pale, finish them under a hot grill for 1 minute.
* They are at their best on the day. Refresh for 4 minutes at 200 °C.`,
  },
  {
    title: "Chocolate Chip Cookies",
    slug: "chocolate-chip-cookies",
    description:
      "Crisp-edged, chewy-centred cookies with browned butter and big pieces of dark chocolate.",
    difficulty: "easy",
    time: 75,
    servings: 18,
    cuisines: ["american"],
    categories: ["biscuits-and-cookies", "snacks", "desserts", "vegetarian"],
    content: `Browning the butter takes five minutes and adds a toffee flavour. Chilling the dough stops the cookies from spreading into one flat sheet.

### Ingredients:

* 170 g butter
* 150 g soft light brown sugar
* 80 g caster sugar
* 1 large egg plus 1 yolk
* 2 tsp (10 ml) vanilla extract
* 240 g plain flour
* 1/2 tsp (3 g) bicarbonate of soda
* 3/4 tsp (4 g) salt
* 200 g dark chocolate (60–70%), chopped
* 1/2 tsp flaky sea salt (optional)

### Instructions:

1. Melt the butter in a light-coloured pan over medium heat. Cook for 4–5 minutes, swirling, until it smells nutty and brown specks appear. Pour into a large bowl and cool for 15 minutes.
2. Whisk in both sugars, then the egg, yolk and vanilla, for 1 minute, until thick and glossy.
3. Fold in the flour, bicarbonate of soda and salt until only a few streaks remain. Stir in the chocolate.
4. Chill the dough for 30 minutes. Heat the oven to 180 °C and line two trays.
5. Scoop into 18 balls of about 50 g and space them 6 cm apart.
6. Bake for 10–12 minutes, until the edges are golden and the middles still look underdone.
7. Scatter with flaky salt. Leave on the tray for 10 minutes to set, then move to a rack.

### Tips:

* Freeze the dough balls and bake them from frozen, adding 2 minutes.
* The dough keeps in the fridge for 3 days, and the flavour improves.
* For very round cookies, swirl a large glass around each one while they are hot.`,
  },
  {
    title: "Gingerbread Biscuits",
    slug: "gingerbread-biscuits",
    description:
      "Spiced cut-out biscuits that keep their shape in the oven, ready for icing or hanging on the tree.",
    difficulty: "easy",
    time: 110,
    servings: 30,
    cuisines: ["british"],
    categories: ["biscuits-and-cookies", "snacks", "vegetarian"],
    content: `A good gingerbread dough holds a sharp edge, so stars stay stars. It is also a dough children can handle, since it does not mind being rolled twice.

### Ingredients:

**For the biscuits:**

* 350 g plain flour, plus extra for dusting
* 1 tbsp ground ginger
* 2 tsp ground cinnamon
* 1/4 tsp ground cloves
* 1 tsp (5 g) bicarbonate of soda
* 1/4 tsp salt
* 125 g cold butter, cubed
* 150 g soft dark brown sugar
* 1 large egg
* 80 g golden syrup

**For the icing:**

* 200 g icing sugar
* 2–3 tbsp (30–45 ml) lemon juice or water

### Instructions:

1. Whisk the flour, spices, bicarbonate of soda and salt. Rub in the butter until it looks like fine breadcrumbs, then stir in the sugar.
2. Beat the egg with the golden syrup, add to the bowl and bring together into a dough.
3. Flatten into a disc, wrap and chill for 1 hour.
4. Heat the oven to 180 °C and line two trays. Roll the dough out 4 mm thick on a floured surface.
5. Cut out shapes and put them on the trays 2 cm apart. Re-roll the scraps once. For tree decorations, make a hole with a straw.
6. Bake for 9–11 minutes, until just darker at the edges. They firm up as they cool.
7. Leave on the tray for 5 minutes, then cool completely on a rack.
8. Mix the icing sugar with enough lemon juice to make a thick paste. Pipe it on and leave for 1 hour to set.

### Tips:

* If the shapes lose their edges, chill the cut biscuits for 10 minutes before baking.
* They keep in a tin for 2 weeks.`,
  },
  {
    title: "Scottish Shortbread",
    slug: "shortbread",
    description:
      "Buttery, crumbly shortbread made with four ingredients and a cool oven.",
    difficulty: "easy",
    time: 90,
    servings: 16,
    cuisines: ["british"],
    categories: ["biscuits-and-cookies", "snacks", "vegetarian"],
    content: `With so few ingredients, the butter is the flavour, so buy the best you can. Semolina adds the fine sandy crunch, and a low oven keeps the shortbread pale.

### Ingredients:

* 225 g butter, softened
* 110 g caster sugar, plus 1 tbsp to finish
* 275 g plain flour
* 60 g fine semolina or rice flour
* 1/2 tsp (3 g) salt

### Instructions:

1. Line a 20 cm square tin with baking paper.
2. Beat the butter and sugar for 1 minute, until just smooth. You are not trying to add air.
3. Stir in the flour, semolina and salt, then bring together with your hands. Stop as soon as it holds.
4. Press evenly into the tin and smooth the top with the back of a spoon. Prick all over with a fork and mark into 16 fingers with a knife.
5. Chill for 20 minutes. Heat the oven to 160 °C.
6. Bake for 40–45 minutes, until pale gold all over.
7. Cut along the marks while it is hot and dust with the extra sugar. Cool in the tin.

### Tips:

* Overworked dough turns tough. Handle it as little as possible.
* It keeps for 2 weeks in a tin and makes a good present.
* Dip the ends in 100 g melted dark chocolate for a richer version.`,
  },
  {
    title: "Apple Pie",
    slug: "apple-pie",
    description:
      "Double-crust pie packed with spiced apples in a flaky all-butter pastry.",
    difficulty: "medium",
    time: 210,
    servings: 8,
    cuisines: ["american"],
    categories: ["desserts", "pies", "vegetarian"],
    content: `Mix a sharp apple with a sweeter one: the first keeps its flavour, the second its shape. The hardest part is waiting for the pie to cool, but a hot pie runs all over the plate.

### Ingredients:

**For the pastry:**

* 350 g plain flour
* 1 tbsp (12 g) caster sugar
* 1 tsp (5 g) salt
* 225 g cold butter, cubed
* 90–110 ml iced water

**For the filling:**

* 1.3 kg apples (half Bramley or Granny Smith, half Braeburn)
* 120 g soft light brown sugar
* 30 g cornflour
* 1 1/2 tsp ground cinnamon
* 1/4 tsp grated nutmeg
* 1 tbsp (15 ml) lemon juice
* 1/4 tsp salt

**To finish:**

* 1 egg, beaten
* 1 tbsp demerara sugar

### Instructions:

1. Rub the flour, sugar, salt and butter together until the largest pieces are the size of peas. Add the water a little at a time until the dough just holds.
2. Divide in two, one piece slightly larger. Flatten into discs, wrap and chill for 1 hour.
3. Peel, core and slice the apples 5 mm thick. Toss with the filling ingredients and leave for 15 minutes.
4. Heat the oven to 210 °C with a heavy tray inside. Roll the larger disc into a 32 cm circle and line a 23 cm pie dish.
5. Pile in the apples, mounding them in the middle. Roll out the second disc and lay it over, or cut it into strips for a lattice. Trim, fold the edge under and crimp.
6. Cut 4 slits in a solid lid. Brush with egg and scatter with demerara sugar.
7. Bake on the hot tray for 20 minutes. Lower the oven to 180 °C and bake for 40–45 minutes more, until deep golden and bubbling.
8. Cool for at least 1 hour, and ideally 3 hours, before cutting.

### Tips:

* If the edge browns early, cover it with a strip of foil.
* An unbaked pie freezes for 2 months. Bake it from frozen, adding 20 minutes.`,
  },
  {
    title: "Crème Brûlée",
    slug: "creme-brulee",
    description:
      "Silky vanilla custard under a thin sheet of burnt sugar that cracks when you tap it.",
    difficulty: "medium",
    time: 300,
    servings: 4,
    cuisines: ["french"],
    categories: ["desserts", "vegetarian"],
    content: `You can bake the custards two days ahead and burn the sugar at the table, which makes this one of the calmest desserts to serve to guests.

### Ingredients:

* 500 ml double cream
* 1 vanilla pod, split, or 2 tsp (10 ml) vanilla paste
* 5 large egg yolks
* 70 g caster sugar
* 1 pinch of salt
* 4 tbsp (50 g) caster or demerara sugar, for the top

### Instructions:

1. Heat the oven to 150 °C. Put four 150 ml ramekins in a deep roasting tin and boil a kettle.
2. Heat the cream with the vanilla seeds and pod until steaming. Take off the heat and leave for 10 minutes.
3. Stir the yolks, sugar and salt together gently, without making foam. Pour in the warm cream slowly, stirring, then strain into a jug.
4. Divide between the ramekins and pop any bubbles on the surface.
5. Pour hot water into the tin to halfway up the ramekins. Bake for 30–35 minutes, until the edges are set and the middle trembles like jelly.
6. Lift out of the water, cool for 30 minutes, then chill for at least 3 hours.
7. Dab any moisture from the tops. Sprinkle each with 1 tbsp of sugar and tilt to spread it evenly.
8. Caramelise with a blowtorch for 1–2 minutes, keeping the flame moving, until amber. Wait 3 minutes for it to harden, then serve.

### Tips:

* No blowtorch? Use a very hot grill, with the ramekins close to the element, for 2–3 minutes. Watch them the whole time.
* Burn the sugar no more than 30 minutes before serving, or it softens.
* Save the egg whites for meringues. They freeze well.`,
  },
  {
    title: "Mince Pies",
    slug: "mince-pies",
    description:
      "Small British Christmas pies with crumbly orange pastry and a fruity, brandy-spiked filling.",
    difficulty: "easy",
    time: 95,
    servings: 18,
    cuisines: ["british"],
    categories: ["pies", "desserts", "snacks"],
    content: `Despite the name there is no meat in mincemeat today: it is dried fruit, sugar, spice and brandy. A good jar, livened up with fresh apple, saves you weeks.

### Ingredients:

* 350 g plain flour, plus extra for dusting
* 75 g icing sugar, plus extra to serve
* 1/4 tsp salt
* 225 g cold butter, cubed
* Finely grated zest of 1 orange
* 1 egg yolk
* 2–3 tbsp (30–45 ml) cold water
* 400 g mincemeat
* 1 small apple, peeled and grated
* 1 tbsp (15 ml) brandy (optional)
* 1 egg, beaten

### Instructions:

1. Rub the flour, icing sugar, salt and butter together until it looks like breadcrumbs. Stir in the orange zest.
2. Add the yolk and enough water to bring it into a dough. Wrap and chill for 30 minutes.
3. Mix the mincemeat, apple and brandy.
4. Heat the oven to 190 °C and butter two 12-hole bun tins.
5. Roll the pastry out 3 mm thick. Cut 18 circles of 8 cm for the bases, and 18 smaller circles or stars for the lids. Re-roll the scraps.
6. Line the holes with the bases and add 1 heaped tbsp of filling to each. Do not overfill, as it boils over.
7. Put on the lids. If they cover the filling completely, seal the edges and cut a small slit. Brush with beaten egg.
8. Bake for 18–20 minutes, until golden. Cool in the tin for 10 minutes, then lift onto a rack. Dust with icing sugar.

### Tips:

* Check the label if you cook for vegetarians. Some mincemeat contains beef suet.
* Baked pies keep for 5 days in a tin, or freeze for 3 months.
* Warm them for 5 minutes at 160 °C before serving.`,
  },
  {
    title: "Proper Hot Chocolate",
    slug: "hot-chocolate",
    description:
      "Thick, dark hot chocolate made with real chocolate and whole milk instead of powder.",
    difficulty: "easy",
    time: 10,
    servings: 2,
    cuisines: ["french"],
    categories: ["drinks", "vegetarian"],
    content: `Cocoa gives depth and chopped chocolate gives body, so use both. Whisking at the end adds a light foam without any machine.

### Ingredients:

* 500 ml whole milk
* 1 tbsp (8 g) cocoa powder
* 1 tbsp (12 g) soft light brown sugar
* 100 g dark chocolate (about 70%), finely chopped
* 1 pinch of salt
* 1/2 tsp (2.5 ml) vanilla extract
* 80 ml whipping cream, whipped, to serve (optional)

### Instructions:

1. Whisk the cocoa and sugar with 3 tbsp of the milk in a small pan to make a smooth paste.
2. Whisk in the rest of the milk and warm over medium heat for 3–4 minutes, until it steams. Do not let it boil.
3. Take off the heat and add the chocolate, salt and vanilla. Wait 1 minute, then whisk until smooth.
4. Return to low heat for 1 minute, whisking briskly, until foamy and slightly thick.
5. Pour into two mugs and top with whipped cream, if you like.

### Tips:

* With milk chocolate, leave out the sugar.
* Oat milk is the best plant-based swap, because it stays creamy.
* A strip of orange zest or a pinch of chilli in the milk works well. Take the zest out before serving.`,
  },
  {
    title: "Mulled Wine",
    slug: "mulled-wine",
    description:
      "Warm red wine with orange, cinnamon and cloves, sweetened with a quick spiced syrup.",
    difficulty: "easy",
    time: 30,
    servings: 6,
    cuisines: ["german"],
    categories: ["drinks", "vegetarian"],
    content: `Making the syrup first pulls the flavour out of the spices, so the wine only needs warming. That keeps its fruit, and most of its alcohol.

### Ingredients:

* 100 g soft light brown sugar
* 200 ml water
* 2 cinnamon sticks
* 6 cloves
* 2 star anise
* 2 oranges
* 750 ml fruity red wine, such as Merlot or Dornfelder
* 50 ml brandy or rum (optional)

### Instructions:

1. Peel wide strips of zest from one orange with a vegetable peeler, leaving the white pith behind, and squeeze its juice. Slice the other orange.
2. Put the sugar, water, spices, zest and juice in a large pan. Bring to the boil and simmer for 10 minutes, until slightly syrupy.
3. Lower the heat and pour in the wine. Warm gently for 8–10 minutes, until steaming, about 70 °C. Do not let it boil.
4. Taste, and add a little more sugar if you like. Stir in the brandy, if using.
5. Ladle into heatproof glasses, leaving the spices behind, and add a slice of orange to each.

### Tips:

* An inexpensive wine is fine, but choose one you would drink. Avoid heavily oaked bottles.
* For an alcohol-free version, replace the wine with 500 ml red grape juice and 250 ml cranberry juice, and halve the sugar.
* The syrup keeps for 2 weeks in the fridge.`,
  },
  {
    title: "Fresh Lemonade",
    slug: "lemonade",
    description:
      "Sharp, cold lemonade made with a zest-infused syrup for real lemon flavour.",
    difficulty: "easy",
    time: 50,
    servings: 6,
    cuisines: ["american"],
    categories: ["drinks", "vegetarian"],
    content: `Juice gives sourness, but the aroma is in the zest. Steeping it in hot syrup for a few minutes makes the drink taste of lemons and not just of acid.

### Ingredients:

* 6 unwaxed lemons (about 250 ml juice), plus 1 lemon to serve
* 150 g caster sugar
* 250 ml water, for the syrup
* 1 litre cold still or sparkling water
* 1 pinch of salt
* 10 g fresh mint
* 300 g ice cubes

### Instructions:

1. Peel wide strips of zest from 3 of the lemons, avoiding the white pith.
2. Put the sugar and 250 ml water in a small pan and heat, stirring, for 3 minutes, until the sugar dissolves. Take off the heat, add the zest and leave for 10 minutes.
3. Strain the syrup and chill for 30 minutes.
4. Juice the 6 lemons and strain out the pips.
5. Mix the juice, syrup, salt and cold water in a large jug. Taste, and add more water or sugar as you like.
6. Slice the last lemon. Serve the lemonade over ice with the lemon slices and mint.

### Tips:

* Add sparkling water only at the moment of serving.
* Roll the lemons on the worktop before squeezing to get more juice.
* Blend in 200 g strawberries for a pink version.`,
  },
  {
    title: "Scallion Pancakes",
    slug: "scallion-pancakes",
    description:
      "Flaky, chewy Chinese pancakes made from a hot-water dough, rolled with spring onions and salt and pan-fried until golden.",
    difficulty: "medium",
    time: 75,
    servings: 4,
    cuisines: ["chinese"],
    categories: ["pancakes", "snacks", "vegetarian"],
    content: `Scallion pancakes get their layers from rolling the dough up with oil, not from yeast or butter. Hot water makes the dough soft and easy to roll thin.

### Ingredients:

**For the dough:**

* 300 g plain flour, plus extra for dusting
* 1/2 tsp (3 g) salt
* 190 ml just-boiled water

**For the filling:**

* 6 spring onions (about 100 g), finely sliced
* 3 tbsp (45 ml) neutral oil, for brushing
* 1 tsp (5 g) salt, for sprinkling
* 2 tbsp (30 ml) neutral oil, for frying

**For the dip:**

* 2 tbsp (30 ml) soy sauce
* 1 tbsp (15 ml) black rice vinegar
* 1 tsp chilli oil

### Instructions:

1. Mix the flour and the 3 g salt in a bowl. Pour in the hot water and stir with chopsticks until shaggy. Cool for 5 minutes, then knead for 5 minutes until smooth.
2. Cover and rest for 30 minutes.
3. Divide the dough into 4 pieces. On a lightly floured surface, roll one piece into a very thin rectangle about 30 x 20 cm.
4. Brush with oil, sprinkle with a quarter of the 5 g salt and a quarter of the spring onions. Roll up tightly from the long side into a rope.
5. Coil the rope into a snail, tuck the end underneath and press flat. Roll out gently to a disc about 15 cm across. Repeat with the other pieces.
6. Heat 1 tbsp of the frying oil in a large non-stick frying pan over medium heat. Fry one pancake for 3–4 minutes per side, until golden and crisp at the edges. Repeat with the rest, adding the remaining oil as needed.
7. Stir the dip ingredients together. Cut the pancakes into wedges and serve hot.

### Tips:

* Keep the first roll very thin. The thinner the sheet, the more layers you get.
* Press the coil flat with your palm, then roll gently, so the spring onion does not tear the dough.
* After cooking, push the edges of the hot pancake toward the middle with two spatulas to loosen the layers.
* Uncooked pancakes freeze well, stacked with baking paper between them. Cook from frozen, adding 1–2 minutes per side.`,
  },
  {
    title: "Kung Pao Chicken",
    slug: "kung-pao-chicken",
    description:
      "Sichuan stir-fry of diced chicken, roasted peanuts, dried chillies and spring onion in a sweet, sour and savoury sauce.",
    difficulty: "medium",
    time: 40,
    servings: 4,
    cuisines: ["chinese"],
    categories: ["chicken", "dinner"],
    content: `Kung pao chicken is a Sichuan dish built on dried chillies, Sichuan pepper and a sweet-and-sour sauce. Everything cooks in a few minutes, so prepare every ingredient before you turn on the heat.

### Ingredients:

**For the chicken:**

* 600 g boneless chicken thighs, cut into 2 cm pieces
* 1 tbsp (15 ml) soy sauce
* 1 tbsp (15 ml) Shaoxing rice wine
* 1 tsp (3 g) cornflour

**For the sauce:**

* 2 tbsp (30 ml) soy sauce
* 1 tbsp (15 ml) Chinkiang black vinegar
* 1 tbsp (12 g) sugar
* 1 tsp (3 g) cornflour
* 2 tbsp (30 ml) water

**For the stir-fry:**

* 2 tbsp (30 ml) neutral oil
* 8 dried red chillies, snipped in half, seeds shaken out
* 1 tsp Sichuan peppercorns
* 3 garlic cloves, sliced
* 3 cm fresh ginger, sliced
* 5 spring onions, white and pale green parts cut into 2 cm lengths
* 80 g unsalted roasted peanuts

### Instructions:

1. Mix the chicken with the soy sauce, Shaoxing wine and 1 tsp cornflour. Leave for 15 minutes.
2. Whisk the sauce ingredients together until the cornflour dissolves.
3. Heat the oil in a wok over high heat. Add the dried chillies and Sichuan peppercorns and stir for 15 seconds, until the chillies darken slightly. Do not let them burn.
4. Add the chicken in one layer and cook for 4–5 minutes, stirring, until browned and cooked through. The thickest piece should reach 74 °C.
5. Add the garlic, ginger and spring onions and stir-fry for 1 minute.
6. Stir the sauce again, pour it in and cook for 1 minute, until glossy and thick enough to coat the chicken.
7. Stir in the peanuts and serve straight away with steamed rice.

### Tips:

* Cook the chicken in two batches if your wok is small. Crowding steams the meat instead of browning it.
* The dried chillies add aroma more than heat. Eat around them.
* Add the peanuts at the end to keep them crunchy.
* Thighs stay juicy. Breast works, but cut it slightly larger and cook it for less time.`,
  },
  {
    title: "Sweet and Sour Pork",
    slug: "sweet-and-sour-pork",
    description:
      "Crisp-coated pork strips tossed in a glossy sweet and sour sauce with pineapple, green pepper and red onion.",
    difficulty: "medium",
    time: 50,
    servings: 4,
    cuisines: ["chinese"],
    categories: ["pork", "dinner"],
    content: `A cornflour coating gives the pork its crunch, and frying it twice keeps it crisp under the sauce. The sauce uses the juice from the tinned pineapple.

### Ingredients:

**For the pork:**

* 500 g pork shoulder or loin, cut into strips about 1.5 cm thick
* 1 tbsp (15 ml) soy sauce
* 1 tbsp (15 ml) Shaoxing rice wine
* 1/2 tsp (3 g) salt
* 1 egg, beaten
* 100 g cornflour
* 1 litre neutral oil, for deep frying

**For the sauce:**

* 227 g tin pineapple chunks in juice, drained, juice kept
* 100 ml of the pineapple juice
* 4 tbsp (60 g) tomato ketchup
* 3 tbsp (45 ml) rice vinegar
* 3 tbsp (36 g) sugar
* 1 tbsp (15 ml) soy sauce
* 2 tsp (6 g) cornflour mixed with 1 tbsp (15 ml) water

**For the vegetables:**

* 1 tbsp (15 ml) neutral oil
* 1 green pepper, cut into 2 cm pieces
* 1 red onion, cut into wedges
* 2 garlic cloves, finely chopped

### Instructions:

1. Mix the pork with the soy sauce, Shaoxing wine and salt. Leave for 15 minutes, then stir in the egg.
2. Toss the strips in the 100 g cornflour, pressing it on, and shake off the excess.
3. Pour the oil into a deep, heavy pan so that it is no more than half full. Heat to 180 °C.
4. Fry the pork in 2–3 batches for 3–4 minutes, until pale gold. Drain on a rack.
5. For the sauce, stir the pineapple juice, ketchup, vinegar, sugar and soy sauce together in a bowl.
6. Heat the 1 tbsp oil in a wok over high heat. Stir-fry the pepper and onion for 2 minutes, then add the garlic for 30 seconds.
7. Pour in the sauce and bring to a boil. Stir in the cornflour paste and simmer for 1 minute, until glossy. Add the pineapple chunks.
8. Reheat the frying oil to 190 °C and fry the pork again for 1 minute, until deep golden. Check one strip: it should reach 63 °C. Drain well.
9. Toss the pork in the sauce for 20 seconds, only just before serving.

### Tips:

* Never leave hot oil unattended, and never fill the pan more than half full.
* Sauce the pork at the last moment. It stays crisp for only a few minutes.
* For a deeper colour, add 1 tsp dark soy sauce to the sauce.
* Serve with plain steamed rice.`,
  },
  {
    title: "Larb",
    slug: "larb",
    description:
      "Lao and Thai minced meat salad with lime, fish sauce, toasted rice powder, chilli and plenty of fresh herbs.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["thai"],
    categories: ["mince", "salads"],
    content: `Larb is the national dish of Laos and is also eaten across northern and north-eastern Thailand. The meat is cooked, then dressed while still warm, and toasted rice powder gives it a nutty crunch.

### Ingredients:

**For the toasted rice powder:**

* 2 tbsp (25 g) glutinous (sticky) rice

**For the larb:**

* 500 g minced beef
* 100 ml water
* 3 tbsp (45 ml) lime juice
* 2 tbsp (30 ml) fish sauce
* 1 tsp (4 g) sugar
* 1 tsp dried chilli flakes
* 3 shallots, thinly sliced
* 3 spring onions, thinly sliced
* 20 g mint leaves
* 20 g coriander, roughly chopped

**To serve:**

* 1 round lettuce, leaves separated
* 1/2 cucumber, sliced
* Steamed sticky rice

### Instructions:

1. Toast the rice in a dry frying pan over medium heat for 5–6 minutes, shaking often, until deep golden. Grind to a coarse powder in a mortar or spice grinder.
2. Put the beef and water in a wide pan over medium heat. Break up the meat and cook for 6–8 minutes, until no pink remains and it reaches 71 °C. Do not brown it. Drain off most of the liquid and let it cool for 3 minutes.
3. Stir in the lime juice, fish sauce, sugar and chilli flakes.
4. Add the shallots, spring onions and 1 tbsp of the rice powder. Mix well.
5. Fold in the mint and coriander just before serving. Taste and add more lime, fish sauce or chilli.
6. Serve warm with lettuce leaves, cucumber and sticky rice. Scatter the remaining rice powder on top.

### Tips:

* Poaching in water, not frying, keeps the meat tender and crumbly.
* Pork or chicken mince also works. Cook chicken to 74 °C.
* Make the rice powder in a larger batch. It keeps for a week in a jar.
* Use the lettuce as a cup and eat with your hands.`,
  },
  {
    title: "Thai Green Curry",
    slug: "thai-green-curry",
    description:
      "Chicken simmered in coconut milk with a fresh homemade green curry paste, aubergine, green beans and Thai basil.",
    difficulty: "medium",
    time: 50,
    servings: 4,
    cuisines: ["thai"],
    categories: ["chicken", "dinner"],
    content: `Green curry is named for its paste, made from fresh green chillies, lemongrass, galangal and herbs. Making it in a blender takes 10 minutes and tastes much brighter than a jar.

### Ingredients:

**For the paste:**

* 6 green Thai chillies (use 3 for a milder curry)
* 3 shallots, roughly chopped
* 4 garlic cloves
* 3 cm galangal or ginger, chopped
* 2 lemongrass stalks, tender part only, sliced
* 20 g coriander, stems and leaves
* 2 kaffir lime leaves, torn
* 1 tsp ground coriander
* 1 tsp ground cumin
* 1/2 tsp ground white pepper
* 1 tsp shrimp paste
* 1 tsp (5 g) salt
* 2 tbsp (30 ml) water

**For the curry:**

* 2 tbsp (30 ml) neutral oil
* 600 g boneless chicken thighs, sliced
* 400 ml tin coconut milk
* 200 ml chicken stock
* 200 g aubergine, cut into 3 cm chunks
* 150 g green beans, halved
* 1 tbsp (12 g) soft brown sugar
* 2 tbsp (30 ml) fish sauce
* 15 Thai basil leaves
* 1 red chilli, sliced, to garnish
* Steamed jasmine rice, to serve

### Instructions:

1. Blend all the paste ingredients until smooth, scraping down the sides. Add a little more water if needed.
2. Heat the oil in a wide pan over medium heat. Fry the paste for 2 minutes, until fragrant.
3. Spoon the thick cream from the top of the coconut milk into the pan, if there is any, and fry for 2 minutes.
4. Add the chicken and stir for 3 minutes, until it turns opaque.
5. Pour in the rest of the coconut milk and the stock. Add the aubergine and simmer gently for 10 minutes.
6. Add the green beans, sugar and fish sauce and simmer for 5 minutes more, until the chicken reaches 74 °C and the vegetables are tender.
7. Take off the heat, stir in the basil and taste. Add more fish sauce for salt or sugar for balance.
8. Serve with rice, topped with sliced red chilli.

### Tips:

* Shake the coconut milk tin before opening if it does not separate.
* Do not boil hard, or the coconut milk can split.
* The paste freezes well in an ice cube tray.
* Replace the chicken with firm tofu and use soy sauce for a vegetarian version, leaving out the shrimp paste.`,
  },
  {
    title: "Bánh Xèo",
    slug: "banh-xeo",
    description:
      "Crisp Vietnamese turmeric pancake filled with pork, prawns and bean sprouts, eaten wrapped in lettuce with herbs and dipping sauce.",
    difficulty: "medium",
    time: 70,
    servings: 4,
    cuisines: ["vietnamese"],
    categories: ["pancakes", "lunch"],
    content: `The name means "sizzling pancake", after the sound the batter makes in the hot pan. The batter is thin and made from rice flour, with coconut milk and turmeric for flavour and colour.

### Ingredients:

**For the batter:**

* 150 g rice flour
* 1/2 tsp ground turmeric
* 1/2 tsp (3 g) salt
* 300 ml cold water
* 150 ml coconut milk
* 2 spring onions, finely sliced

**For the filling:**

* 200 g pork belly, thinly sliced
* 150 g raw peeled prawns
* 1 onion, thinly sliced
* 150 g bean sprouts
* 4 tsp (20 ml) neutral oil

**To serve:**

* 1 round lettuce, leaves separated
* 20 g mint
* 20 g Thai basil

**For the dipping sauce:**

* 4 tbsp (60 ml) fish sauce
* 4 tbsp (60 ml) water
* 2 tbsp (25 g) sugar
* 2 tbsp (30 ml) lime juice
* 1 garlic clove, crushed
* 1 red chilli, finely chopped

### Instructions:

1. Whisk the batter ingredients, except the spring onions, until smooth. Stir in the spring onions and rest for 30 minutes.
2. Stir the dipping sauce ingredients together until the sugar dissolves.
3. Heat a 24 cm non-stick frying pan over medium-high heat with 1 tsp oil. Fry a quarter of the pork and onion for 2–3 minutes. Add a quarter of the prawns and cook for 1 minute.
4. Stir the batter, then pour in about 125 ml, tilting the pan so it coats the base thinly. It should sizzle.
5. Scatter on a quarter of the bean sprouts, cover and cook for 2 minutes. Remove the lid, lower the heat to medium and cook for 3–4 minutes more, until the underside is crisp and golden and the pork is cooked through.
6. Fold in half and slide out onto a plate. Repeat for 4 pancakes in total.
7. To eat, tear off a piece, wrap in lettuce with herbs and dip.

### Tips:

* Stir the batter before each pancake, as the flour sinks.
* If the batter sticks, the pan is not hot enough or the oil is too little.
* Slice the pork very thin so it cooks through in the pan.
* Keep finished pancakes in a 120 °C oven while you cook the rest.`,
  },
  {
    title: "Bò Kho",
    slug: "bo-kho",
    description:
      "Vietnamese beef stew with lemongrass, star anise and carrots in a rich orange broth, eaten with baguette or noodles.",
    difficulty: "medium",
    time: 180,
    servings: 6,
    cuisines: ["vietnamese"],
    categories: ["stews", "beef"],
    content: `Bò kho is a warmly spiced stew that Vietnamese families often eat for breakfast with a baguette for dipping. Beef shin turns tender after about 2 hours of slow simmering.

### Ingredients:

**For the beef:**

* 1 kg beef shin, cut into 4 cm chunks
* 1 tbsp five-spice powder
* 1 tbsp curry powder
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (12 g) sugar
* 1 tsp (5 g) salt

**For the stew:**

* 2 tbsp (30 ml) neutral oil
* 4 garlic cloves, finely chopped
* 3 shallots, finely chopped
* 3 lemongrass stalks, bruised and cut in half
* 3 star anise
* 1 cinnamon stick
* 2 tbsp (30 g) tomato purée
* 1 tbsp sweet paprika
* 1 litre water
* 400 g carrots, cut into 4 cm chunks

**To serve:**

* 1 handful Thai basil leaves
* 2 baguettes, warmed

### Instructions:

1. Mix the beef with the five-spice, curry powder, fish sauce, sugar and salt. Leave for 30 minutes.
2. Heat the oil in a large heavy pot over medium-high heat. Brown the beef in 2 batches for 4–5 minutes per batch, then set aside.
3. Lower the heat. Fry the garlic, shallots, lemongrass, star anise and cinnamon for 1 minute. Stir in the tomato purée and paprika for 1 minute.
4. Return the beef, pour in the water and bring to a simmer. Cover and cook gently for 1 hour 30 minutes.
5. Add the carrots and simmer, partly covered, for 30–40 minutes, until the beef is very tender and the sauce has thickened. Remove the lemongrass, star anise and cinnamon.
6. Taste for salt. Scatter with basil and serve with warm baguette.

### Tips:

* Beef shin has plenty of connective tissue and softens during slow cooking. Lean cuts go dry.
* The stew tastes better the next day. It keeps for 3 days in the fridge.
* Serve over rice noodles if you prefer.
* Skim off excess oil from the surface before serving.`,
  },
  {
    title: "Gỏi Gà",
    slug: "goi-ga",
    description:
      "Vietnamese chicken salad with shredded cabbage, carrot, red onion, herbs and peanuts in a sweet, sour and salty lime dressing.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["vietnamese"],
    categories: ["salads", "chicken"],
    content: `Gỏi gà is a crunchy salad served at Vietnamese celebrations and everyday meals. Traditionally it uses rau răm, Vietnamese coriander, but ordinary mint and coriander work well.

### Ingredients:

**For the chicken:**

* 500 g boneless chicken breasts
* 3 cm fresh ginger, sliced
* 1 tsp (5 g) salt

**For the salad:**

* 1 red onion, thinly sliced
* 1 tbsp (15 ml) rice vinegar
* 1/2 tsp (2 g) sugar
* 300 g white cabbage, finely shredded
* 2 carrots, cut into matchsticks
* 20 g mint leaves
* 20 g coriander, roughly chopped
* 40 g roasted unsalted peanuts, roughly chopped

**For the dressing:**

* 3 tbsp (45 ml) lime juice
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (12 g) sugar
* 2 tbsp (30 ml) water
* 1 garlic clove, finely chopped
* 1 red chilli, finely chopped

### Instructions:

1. Put the chicken, ginger and salt in a pan and cover with water by 2 cm. Bring to a boil, then lower the heat, cover and simmer for 15–20 minutes, until the thickest part reaches 74 °C. Lift out and cool for 15 minutes.
2. Toss the onion with the vinegar and 1/2 tsp sugar. Leave for 15 minutes.
3. Stir the dressing ingredients together until the sugar dissolves.
4. Shred the chicken into thin strips by hand.
5. In a large bowl, combine the cabbage, carrots, drained onion and chicken. Pour on the dressing and toss.
6. Fold in the mint and coriander, then top with the peanuts. Serve straight away.

### Tips:

* Save the poaching liquid as a light stock.
* Dress the salad only when you are ready to eat, or the cabbage turns limp.
* Add 1 tbsp fried shallots on top for extra crunch.
* Serve with prawn crackers if you like.`,
  },
  {
    title: "Vietnamese Iced Coffee",
    slug: "vietnamese-iced-coffee",
    description:
      "Strong dark-roast coffee poured over sweetened condensed milk and ice, known in Vietnam as cà phê sữa đá.",
    difficulty: "easy",
    time: 10,
    servings: 2,
    cuisines: ["vietnamese"],
    categories: ["drinks", "vegetarian"],
    content: `Condensed milk replaces both milk and sugar in this drink, so the coffee needs to be very strong to stand up to it. A cafetière works if you do not have a Vietnamese phin filter.

### Ingredients:

* 30 g dark-roast coffee, coarsely ground
* 250 ml water just off the boil, about 95 °C
* 4 tbsp (60 g) sweetened condensed milk
* 200 g ice cubes

### Instructions:

1. Put the coffee in a cafetière and pour in the hot water. Stir, then leave to brew for 4 minutes.
2. Spoon 2 tbsp condensed milk into each of two heatproof glasses.
3. Press the plunger and pour half of the coffee into each glass. Stir until the milk dissolves.
4. Fill two tall glasses with ice, pour the sweetened coffee over and stir. Serve straight away.

### Tips:

* Use a dark roast, ideally one with chicory or robusta in it, for the traditional flavour.
* Adjust the sweetness by using 1 or 3 tbsp of condensed milk per glass.
* With a phin filter, use 2 tbsp coffee per glass and let the hot water drip for about 5 minutes.
* For a hot version, skip the ice.`,
  },
  {
    title: "Soto Ayam",
    slug: "soto-ayam",
    description:
      "Indonesian turmeric chicken soup with lemongrass, ginger and glass noodles, topped with egg, bean sprouts and fried shallots.",
    difficulty: "medium",
    time: 75,
    servings: 4,
    cuisines: ["indonesian"],
    categories: ["soups", "chicken"],
    content: `Soto is a family of Indonesian soups, and this clear yellow chicken version is among the best known. The broth is coloured and flavoured with turmeric and ginger, and each person adds their own toppings.

### Ingredients:

**For the broth:**

* 800 g bone-in chicken thighs
* 1.5 litres water
* 2 lemongrass stalks, bruised
* 3 kaffir lime leaves
* 1 tsp (5 g) salt, plus more to taste

**For the spice paste:**

* 4 shallots, roughly chopped
* 4 garlic cloves
* 3 cm fresh ginger, chopped
* 1 tsp ground turmeric
* 1 tsp ground coriander
* 1/2 tsp ground white pepper
* 4 macadamia nuts
* 2 tbsp (30 ml) neutral oil

**To serve:**

* 100 g glass noodles
* 2 eggs, boiled for 8 minutes and halved
* 100 g bean sprouts
* 2 spring onions, sliced
* 3 tbsp fried shallots
* 2 limes, in wedges
* Sambal, to taste

### Instructions:

1. Put the chicken and water in a large pot. Bring to a boil, skim off the foam, then add the lemongrass, lime leaves and salt. Simmer for 30 minutes, until the chicken reaches 74 °C.
2. Blend the shallots, garlic, ginger, turmeric, coriander, pepper and macadamias to a paste with a little water.
3. Heat the oil in a small pan and fry the paste for 4–5 minutes, until fragrant and the oil separates.
4. Lift the chicken out of the pot, shred the meat and discard the bones and skin. Stir the paste into the broth and simmer for 15 minutes. Taste and add salt.
5. Soak the glass noodles in hot water for 5 minutes, then drain.
6. Divide the noodles, chicken, bean sprouts and egg among 4 bowls. Ladle in the hot broth and top with spring onions, fried shallots, lime and sambal.

### Tips:

* Macadamias stand in for candlenuts, which thicken the paste slightly.
* Pour the broth in very hot. The bean sprouts will soften slightly and stay crunchy.
* Serve with steamed rice for a bigger meal.
* The broth keeps for 3 days in the fridge.`,
  },
  {
    title: "Mie Goreng",
    slug: "mie-goreng",
    description:
      "Indonesian fried noodles with chicken, pak choi and egg in a sweet, savoury kecap manis sauce.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["indonesian"],
    categories: ["noodles", "dinner"],
    content: `Mie goreng is eaten all over Indonesia, from street carts to family tables. Kecap manis, a thick sweet soy sauce, gives the noodles their dark, glossy colour.

### Ingredients:

**For the sauce:**

* 3 tbsp (45 ml) kecap manis
* 1 tbsp (15 ml) light soy sauce
* 1 tbsp sambal oelek
* 1 tbsp (15 g) tomato ketchup

**For the noodles:**

* 250 g dried egg noodles
* 3 tbsp (45 ml) neutral oil
* 300 g boneless chicken thighs, thinly sliced
* 3 shallots, thinly sliced
* 3 garlic cloves, chopped
* 200 g pak choi, quartered
* 100 g bean sprouts
* 2 spring onions, sliced
* 4 eggs
* 2 tbsp fried shallots, to serve

### Instructions:

1. Cook the noodles according to the packet, minus 1 minute. Drain, rinse in cold water and toss with 1 tbsp oil.
2. Mix the sauce ingredients together.
3. Heat 1 tbsp oil in a wok over high heat. Stir-fry the chicken for 4–5 minutes, until golden and cooked to 74 °C. Remove.
4. Add the shallots and garlic and stir for 1 minute. Add the pak choi and cook for 2 minutes.
5. Return the chicken, add the noodles and sauce and toss for 2–3 minutes, until evenly coated and hot. Stir in the bean sprouts and half the spring onions.
6. In a separate pan, fry the eggs in the remaining oil until the whites are set.
7. Serve the noodles topped with a fried egg, the remaining spring onions and fried shallots.

### Tips:

* Cook the noodles a little under, as they finish cooking in the wok.
* If you cannot find kecap manis, simmer 3 tbsp soy sauce with 2 tbsp brown sugar for 2 minutes.
* Use prawns or tofu in place of the chicken.
* A squeeze of lime at the table brightens the sweetness.`,
  },
  {
    title: "Pisang Goreng",
    slug: "pisang-goreng",
    description:
      "Indonesian fried banana fritters in a light, crisp rice-flour batter, served hot with a drizzle of honey.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["indonesian"],
    categories: ["snacks", "desserts", "vegetarian"],
    content: `Pisang goreng is sold from street stalls across Indonesia, usually made with firm plantains or small sweet bananas. Rice flour in the batter keeps the coating crisp for longer.

### Ingredients:

* 6 firm, just-ripe bananas or 3 ripe plantains
* 150 g plain flour
* 50 g rice flour
* 2 tbsp (25 g) sugar
* 1 tsp baking powder
* 1/4 tsp (1.5 g) salt
* 220 ml cold water
* 700 ml neutral oil, for deep frying
* 3 tbsp (60 g) honey, to serve

### Instructions:

1. Peel the bananas and halve each lengthwise. Cut plantains into 4 lengthwise strips.
2. Whisk the plain flour, rice flour, sugar, baking powder and salt in a bowl. Add the water and whisk until smooth. The batter should be as thick as double cream.
3. Pour the oil into a deep pan so that it is no more than half full. Heat to 175 °C.
4. Dip each piece of banana in the batter, let the excess drip off, and lower it into the oil. Fry 4–5 pieces at a time for 3–4 minutes, turning once, until deep golden.
5. Drain on kitchen paper and serve hot, drizzled with honey.

### Tips:

* Use bananas that are yellow and firm. Very soft ones fall apart in the oil.
* Take care with hot oil. Never leave the pan unattended and do not overfill it.
* Check the temperature with a thermometer. Cooler oil gives greasy fritters.
* A pinch of ground cinnamon in the batter, or grated cheese on top, are both common in Indonesia.`,
  },
  {
    title: "Sambal Matah",
    slug: "sambal-matah",
    description:
      "Raw Balinese sambal of sliced shallots, lemongrass, chilli and lime leaf, mixed with hot coconut oil and lime juice.",
    difficulty: "easy",
    time: 15,
    servings: 6,
    cuisines: ["indonesian"],
    categories: ["dips-and-sauces"],
    content: `"Matah" means raw in Balinese, and nothing here is blended or cooked except the oil poured over it. Serve it with grilled fish, chicken or plain rice.

### Ingredients:

* 6 shallots (about 100 g), very thinly sliced
* 3 lemongrass stalks, tender white part only, very finely sliced
* 4 bird's eye chillies, finely chopped
* 3 garlic cloves, finely chopped
* 4 kaffir lime leaves, central vein removed, very finely shredded
* 1 tsp shrimp paste
* 4 tbsp (60 ml) coconut oil
* 2 tbsp (30 ml) lime juice
* 1/2 tsp (3 g) salt
* 1 tsp (4 g) sugar

### Instructions:

1. Wrap the shrimp paste in foil and toast it in a dry pan for 1 minute per side. Unwrap and crumble it into a bowl.
2. Add the shallots, lemongrass, chillies, garlic and lime leaves to the bowl.
3. Heat the coconut oil in a small pan until a piece of shallot sizzles in it, about 1 minute. Pour it over the mixture and stir.
4. Add the lime juice, salt and sugar. Mix and taste. Leave for 10 minutes before serving.

### Tips:

* Slice everything as finely as you can. The texture is the point.
* Use 2 chillies for a mild version, or 6 for a hot one.
* Eat it the same day, as the herbs lose their freshness.
* Skip the shrimp paste for a vegetarian sambal and add 1/2 tsp extra salt.`,
  },
  {
    title: "Sinigang na Baboy",
    slug: "sinigang",
    description:
      "Filipino sour pork soup with tamarind, tomato, daikon, green beans and water spinach.",
    difficulty: "easy",
    time: 105,
    servings: 4,
    cuisines: ["filipino"],
    categories: ["soups", "pork"],
    content: `Sinigang is the most popular sour soup in the Philippines, and tamarind is its most common souring agent. The pork simmers until soft, and the vegetables go in at the end.

### Ingredients:

* 800 g pork ribs, cut into pieces of 2–3 ribs
* 1 onion, quartered
* 2 tomatoes, quartered
* 1.5 litres water
* 3 tbsp (45 g) tamarind paste
* 2 tbsp (30 ml) fish sauce, plus more to taste
* 200 g daikon (white radish), cut into 1 cm half-moons
* 150 g green beans, cut into 5 cm lengths
* 2 long green chillies
* 200 g spinach or water spinach, trimmed
* Salt, to taste
* Steamed rice, to serve

### Instructions:

1. Put the ribs, onion, tomatoes and water in a large pot. Bring to a boil and skim off the foam.
2. Lower the heat, cover and simmer for 1 hour 15 minutes, until the pork is tender and reads at least 63 °C.
3. Stir in the tamarind paste, fish sauce and daikon. Simmer for 10 minutes.
4. Add the green beans and whole chillies and simmer for 5 minutes.
5. Stir in the spinach and cook for 1 minute, until just wilted.
6. Taste and adjust with more fish sauce, salt or tamarind. Serve hot with rice.

### Tips:

* Tamarind brands vary in sourness. Add half, taste, then add more.
* Squash the cooked tomatoes against the side of the pot to thicken the broth.
* Use whole prawns, salmon heads or beef short ribs as other traditional proteins.
* Skim the fat from the top if you like a lighter broth.`,
  },
  {
    title: "Kare-Kare",
    slug: "kare-kare",
    description:
      "Filipino oxtail stew in a thick peanut sauce with aubergine, green beans and pak choi, eaten with shrimp paste.",
    difficulty: "hard",
    time: 210,
    servings: 4,
    cuisines: ["filipino"],
    categories: ["stews", "beef"],
    content: `Kare-kare has no curry spices. Its sauce is peanut butter and ground toasted rice, coloured orange with annatto. It is served with bagoong, a salty fermented shrimp paste, which balances the mild sauce.

### Ingredients:

**For the oxtail:**

* 1.2 kg oxtail, cut into pieces
* 1 onion, halved
* 1 tsp (5 g) salt
* 1.5 litres water

**For the sauce:**

* 1 tbsp annatto seeds
* 3 tbsp (45 ml) neutral oil
* 4 garlic cloves, chopped
* 1 onion, chopped
* 120 g unsweetened peanut butter
* 3 tbsp (30 g) glutinous (sticky) rice, toasted and ground

**For the vegetables:**

* 1 aubergine (about 300 g), cut into thick slices
* 150 g green beans, cut into 5 cm lengths
* 200 g pak choi, halved

**To serve:**

* 3 tbsp sautéed shrimp paste (bagoong)
* Steamed rice

### Instructions:

1. Put the oxtail, halved onion, salt and water in a large pot. Bring to a boil, skim, then cover and simmer for 2 hours 30 minutes, until very tender. Keep the stock and remove the onion.
2. Warm the annatto seeds in the oil over low heat for 3 minutes, until the oil is orange. Strain and discard the seeds.
3. Toast the rice in a dry pan for 5 minutes, until golden, then grind it to a fine powder.
4. Heat the annatto oil in a pan. Fry the garlic and chopped onion for 4 minutes, until soft.
5. Add the garlic mixture, peanut butter and rice powder to 600 ml of the oxtail stock and stir well. Pour it into the pot with the meat.
6. Simmer for 15 minutes, stirring often, until thickened. Add the aubergine and green beans for 8 minutes, then the pak choi for 2 minutes.
7. Taste and add salt if needed. Serve with rice and the shrimp paste on the side.

### Tips:

* A pressure cooker cuts the oxtail time to about 50 minutes.
* Chill the stock after step 1 and lift off the solid fat for a lighter sauce.
* Do not season the sauce heavily, as the shrimp paste adds a lot of salt.
* The stew is better the next day and keeps for 3 days in the fridge.`,
  },
  {
    title: "Halo-Halo",
    slug: "halo-halo",
    description:
      "Filipino dessert of shaved ice, evaporated milk, sweet beans, coconut gel, jackfruit, banana and ube ice cream, mixed together as you eat.",
    difficulty: "easy",
    time: 15,
    servings: 2,
    cuisines: ["filipino"],
    categories: ["desserts", "vegetarian"],
    content: `The name means "mix-mix" in Filipino, and that is how you eat it. The toppings come from tins and jars, so assembly takes only a few minutes.

### Ingredients:

* 300 g ice cubes
* 100 g tinned sweet red beans
* 100 g nata de coco (coconut gel), drained
* 100 g tinned jackfruit in syrup, drained and sliced
* 1 ripe banana, sliced
* 4 tbsp (60 ml) evaporated milk
* 2 tbsp (40 g) sweetened condensed milk
* 2 scoops (about 150 g) ube (purple yam) ice cream
* 2 tbsp rice crispy cereal

### Instructions:

1. Crush the ice in a strong blender in short pulses, or in a clean tea towel with a rolling pin, until it looks like fine snow.
2. Divide the beans, nata de coco, jackfruit and banana between 2 tall glasses.
3. Pile the crushed ice on top and pour over the evaporated milk and condensed milk.
4. Add a scoop of ube ice cream to each glass and scatter with the rice crispy cereal.
5. Serve straight away with a long spoon and mix everything together before eating.

### Tips:

* Have all the toppings ready and serve it immediately. The ice melts fast.
* Other common toppings are leche flan, sweet corn, sago pearls and toasted rice flakes.
* Chill the glasses in the freezer first.
* Use vanilla ice cream if you cannot find ube.`,
  },
  {
    title: "Sisig",
    slug: "sisig",
    description:
      "Chopped, crisp-edged pork belly with onion, chilli and lime, served sizzling and topped with a fried egg. A Pampanga classic.",
    difficulty: "medium",
    time: 110,
    servings: 4,
    cuisines: ["filipino"],
    categories: ["pork", "dinner"],
    content: `Sisig comes from Pampanga in the Philippines. Traditionally it is made from pig's head, but pork belly is easier to find and gives the same mix of tender meat and crisp skin.

### Ingredients:

**For the pork:**

* 700 g pork belly, skin on
* 1 onion, halved
* 1 tsp black peppercorns
* 2 bay leaves
* 2 tsp (10 g) salt
* 1.5 litres water

**For the sisig:**

* 1 tbsp (15 ml) neutral oil
* 1 red onion, finely chopped
* 3 garlic cloves, finely chopped
* 2 bird's eye chillies, finely chopped
* 2 tbsp (30 ml) soy sauce
* 3 tbsp (45 ml) lime juice
* 4 eggs
* 2 spring onions, sliced

### Instructions:

1. Put the pork, halved onion, peppercorns, bay leaves, salt and water in a pot. Bring to a boil, then simmer for 40 minutes, until a knife goes in easily. The pork should read at least 63 °C.
2. Lift out the pork, pat very dry and rest for 10 minutes. Heat the oven to 230 °C.
3. Roast the pork on a rack for 25–30 minutes, turning once, until the skin is crisp and blistered.
4. Chop the pork into 5 mm pieces, skin and all.
5. Heat the oil in a large frying pan over high heat. Fry the red onion, garlic and chillies for 2 minutes. Add the pork and cook for 4 minutes, stirring, until the edges crisp.
6. Stir in the soy sauce and lime juice and cook for 1 minute.
7. Fry the eggs in a separate pan until the whites set. Top each serving with a fried egg and spring onions.

### Tips:

* Dry the skin thoroughly. Wet skin will not crisp.
* Serve straight from a hot cast-iron pan for the sizzle.
* Calamansi, if you can find it, replaces the lime for a more traditional sourness.
* Eat with steamed rice and cold beer.`,
  },
  {
    title: "Arroz Caldo",
    slug: "arroz-caldo",
    description:
      "Filipino chicken and rice porridge with plenty of ginger and garlic, turmeric colour, fish sauce, boiled egg and fried garlic.",
    difficulty: "easy",
    time: 70,
    servings: 4,
    cuisines: ["filipino"],
    categories: ["rice", "chicken", "soups"],
    content: `Arroz caldo is a comforting Filipino rice porridge, a Filipino version of Chinese congee with a Spanish name, flavoured with ginger and fish sauce. It is often eaten when someone is unwell, or for breakfast in rainy weather.

### Ingredients:

* 2 tbsp (30 ml) neutral oil
* 1 onion, chopped
* 5 cm fresh ginger, cut into thin matchsticks
* 6 garlic cloves, chopped
* 700 g bone-in chicken thighs
* 150 g jasmine rice
* 50 g glutinous (sticky) rice
* 1/2 tsp ground turmeric
* 1.8 litres chicken stock
* 2 tbsp (30 ml) fish sauce, plus more to taste
* 4 eggs, boiled for 8 minutes and halved
* 3 spring onions, sliced
* 3 tbsp fried garlic
* 1 lime, in wedges

### Instructions:

1. Heat the oil in a large pot over medium heat. Fry the onion, ginger and garlic for 5 minutes, until soft.
2. Add the chicken and brown it for 3 minutes per side.
3. Rinse the two rices together and stir them in with the turmeric for 1 minute.
4. Pour in the stock and fish sauce and bring to a boil. Lower the heat and simmer, stirring often, for 35–40 minutes, until the rice has broken down and the porridge is thick.
5. Take out the chicken. It should reach 74 °C. Shred the meat, discard the bones and skin, and return the meat to the pot.
6. Taste and add fish sauce or salt. Add hot water if it is too thick.
7. Ladle into bowls and top with egg, spring onions, fried garlic and lime.

### Tips:

* Stir often towards the end, as the rice sticks easily on the base.
* The porridge thickens as it stands. Loosen with a little hot water when reheating.
* Squeeze in lime at the table for a sharp balance.
* Turmeric stands in for the saffron-like kasubha that is traditionally used for colour.`,
  },
  {
    title: "Gravlax",
    slug: "gravlax",
    description:
      "Salmon cured for two days in salt, sugar, white pepper and dill, sliced thin and served with a sweet mustard and dill sauce.",
    difficulty: "easy",
    time: 2900,
    servings: 8,
    cuisines: ["swedish"],
    categories: ["seafood", "appetisers"],
    content: `Gravlax means "buried salmon", from the medieval practice of burying fish in the ground to ferment it. Today it is cured in the fridge, and the cure turns the flesh firm and silky. Cooking is not involved, so use the freshest fish you can find.

### Ingredients:

**For the salmon:**

* 600 g salmon fillet, centre cut, skin on, pin bones removed
* 3 tbsp (45 g) fine sea salt
* 3 tbsp (40 g) caster sugar
* 1 tsp white peppercorns, coarsely crushed
* 40 g fresh dill, chopped

**For the mustard and dill sauce:**

* 2 tbsp (30 g) Dijon mustard
* 1 tbsp (12 g) sugar
* 1 tbsp (15 ml) white wine vinegar
* 4 tbsp (60 ml) neutral oil
* 2 tbsp chopped dill

**To serve:**

* Rye bread or crispbread
* 1 lemon, in wedges

### Instructions:

1. Raw fish safety: use salmon that was commercially frozen at -20 °C or colder for at least 7 days, or freeze your own for that time, then defrost it in the fridge. Do not serve this to pregnant women, small children or anyone with a weak immune system.
2. Mix the salt, sugar and crushed pepper. Rub half of the mix onto the flesh side of the fillet.
3. Lay half of the dill in a dish just larger than the fish. Place the fillet on top, skin side down, then cover with the remaining salt mix and dill.
4. Cover with cling film. Put a small board on top and weigh it down with 2 tins. Chill for 48 hours, turning the fish over and spooning over the liquid every 12 hours.
5. Scrape off the dill and cure and pat the fish dry. It will feel firm. Wrap and keep it in the fridge.
6. For the sauce, whisk the mustard, sugar and vinegar, then slowly whisk in the oil until thick. Stir in the dill.
7. Slice the gravlax very thinly on the diagonal, leaving the skin behind. Serve with the sauce, bread and lemon.

### Tips:

* Use a very sharp, long knife and slice against the grain at a shallow angle.
* It keeps for 5 days in the fridge once cured.
* Add 1 tbsp of aquavit or gin to the cure for a stronger flavour.
* Serve with boiled new potatoes for a main course.`,
  },
  {
    title: "Janssons Frestelse",
    slug: "janssons-frestelse",
    description:
      "Swedish gratin of sliced potato, onion and spiced sprats or anchovies baked in cream until golden. A Christmas table staple.",
    difficulty: "easy",
    time: 80,
    servings: 6,
    cuisines: ["swedish"],
    categories: ["sides"],
    content: `Janssons frestelse is part of the traditional Swedish Christmas table. In Sweden it is made with spiced sprats sold as "ansjovis", which are milder and sweeter than Mediterranean anchovies, but ordinary anchovy fillets work.

### Ingredients:

* 800 g waxy potatoes, peeled and cut into thin matchsticks
* 2 onions, thinly sliced
* 2 x 50 g tins anchovy fillets, drained, with 1 tbsp of the oil
* 30 g butter, plus extra for the dish
* 300 ml double cream
* 1/2 tsp ground white pepper
* 2 tbsp dried breadcrumbs

### Instructions:

1. Heat the oven to 200 °C. Butter a 25 cm baking dish.
2. Melt the butter with the anchovy oil in a frying pan over low heat. Cook the onions for 8–10 minutes, until soft and pale.
3. Layer half the potatoes in the dish, then the onions and anchovies, then the remaining potatoes. Sprinkle with the pepper.
4. Pour over half of the cream, then sprinkle with the breadcrumbs.
5. Bake for 25 minutes. Pour on the remaining cream and bake for 25–30 minutes more, until the potatoes are tender and the top is golden.
6. Rest for 10 minutes before serving.

### Tips:

* Do not add salt. The anchovies provide enough.
* Press the potatoes down so the cream reaches every layer.
* Cut the potatoes just before baking, as they darken when left cut.
* Serve alongside ham, meatballs or on its own with a green salad.`,
  },
  {
    title: "Råggmunk",
    slug: "raggmunk",
    description:
      "Swedish potato pancakes fried in butter until crisp at the edges, served with fried bacon and lingonberry jam.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["swedish"],
    categories: ["pancakes", "dinner"],
    content: `Råggmunk are thin pancakes with grated raw potato in the batter. They are usually served with fried pork or bacon and lingonberry jam, a mix of salty and sweet.

### Ingredients:

* 100 g plain flour
* 250 ml whole milk
* 2 eggs
* 1 tsp (6 g) salt
* 500 g floury potatoes, peeled
* 40 g butter, for frying
* 1 tbsp (15 ml) neutral oil, for frying
* 200 g streaky bacon
* 120 g lingonberry jam

### Instructions:

1. Whisk the flour, milk, eggs and salt into a smooth batter. Rest for 10 minutes.
2. Grate the potatoes on the coarse side of a grater straight into the batter, so they do not darken, and stir. Do not rinse or squeeze them.
3. Fry the bacon in a dry frying pan over medium heat for 6–8 minutes, until crisp. Keep warm.
4. Heat a little butter and oil in a large non-stick frying pan over medium heat. Spoon in about 80 ml of batter and spread it into a pancake 12 cm across.
5. Fry for 3–4 minutes per side, until deep golden and crisp at the edges. Repeat with the remaining batter, adding more butter and oil as needed.
6. Serve with bacon and lingonberry jam.

### Tips:

* Keep each pancake thin so the potato cooks through.
* Stir the batter before each batch, as the potato settles.
* Keep cooked pancakes in a 120 °C oven on a rack so they stay crisp.
* Use cranberry sauce if you cannot find lingonberry jam.`,
  },
  {
    title: "Kladdkaka",
    slug: "kladdkaka",
    description:
      "Swedish sticky chocolate cake with a crisp top and a soft, fudgy middle. It is mixed in one pan and needs no whisking.",
    difficulty: "easy",
    time: 60,
    servings: 8,
    cuisines: ["swedish"],
    categories: ["cakes", "desserts", "vegetarian"],
    content: `Kladdkaka means "sticky cake" in Swedish. The batter contains little flour, so the centre stays gooey, a bit like a brownie. Do not overbake it.

### Ingredients:

* 125 g butter, plus extra for the tin
* 200 g caster sugar
* 2 eggs
* 90 g plain flour
* 30 g cocoa powder, plus extra for dusting
* 1 tsp vanilla extract
* 1/4 tsp (1.5 g) salt

### Instructions:

1. Heat the oven to 175 °C. Grease a 20 cm springform tin and line the base with baking paper.
2. Melt the butter in a saucepan, then take it off the heat and let it cool for 5 minutes.
3. Stir in the sugar, then the eggs one at a time, then the vanilla.
4. Sift in the flour, cocoa and salt and stir until just combined.
5. Pour into the tin and bake for 15–18 minutes. The edges should be set and the centre should still wobble slightly.
6. Cool in the tin for 30 minutes, then lift out. Dust with cocoa.

### Tips:

* It firms up as it cools. Serve it warm with whipped cream and berries, or chilled for a denser, fudgier cake.
* The centre stays soft. If you want it fully set, for example for pregnant guests or small children, bake for 25 minutes.
* Keep it for 4 days in the fridge, covered.
* Do not use self-raising flour.`,
  },
  {
    title: "Hallongrottor",
    slug: "hallongrottor",
    description:
      "Swedish buttery shortbread biscuits with a raspberry jam filling in a small hollow, known as raspberry caves.",
    difficulty: "easy",
    time: 60,
    servings: 30,
    cuisines: ["swedish"],
    categories: ["biscuits-and-cookies", "vegetarian"],
    content: `Hallongrottor, or "raspberry caves", are among the most popular Swedish fika biscuits. The dough is a simple butter shortbread and you make the hollow with your thumb or the handle of a wooden spoon.

### Ingredients:

* 200 g butter, softened
* 100 g caster sugar
* 1 tsp vanilla extract
* 300 g plain flour
* 1/4 tsp (1.5 g) salt
* 100 g raspberry jam

### Instructions:

1. Beat the butter and sugar for 2 minutes, until pale. Mix in the vanilla.
2. Add the flour and salt and mix until a soft dough forms. Chill for 30 minutes.
3. Heat the oven to 175 °C and line two baking trays with baking paper.
4. Roll the dough into 30 balls of about 17 g each and place them 3 cm apart on the trays.
5. Press a hollow into the centre of each ball with your thumb. Fill each with about 1/2 tsp jam.
6. Bake for 12–14 minutes, until the edges are very lightly golden. Cool on the trays for 5 minutes, then move to a rack.

### Tips:

* Use a thick jam. Runny jam spills over and burns.
* If the edges crack when you press, warm the ball slightly in your hands first.
* They keep for 5 days in an airtight tin.
* Use any jam you like. Blackcurrant also works well.`,
  },
  {
    title: "Ärtsoppa",
    slug: "artsoppa",
    description:
      "Swedish yellow pea soup with smoked pork, onion and marjoram, served with mustard. Traditionally eaten on Thursdays.",
    difficulty: "easy",
    time: 100,
    servings: 6,
    cuisines: ["swedish"],
    categories: ["soups", "beans-and-lentils"],
    content: `In Sweden, ärtsoppa has been served on Thursdays for centuries, often followed by pancakes. This version uses yellow split peas, which need no soaking.

### Ingredients:

* 400 g dried yellow split peas, rinsed
* 600 g smoked pork hock or shoulder
* 2 litres water
* 1 large onion, chopped
* 1 carrot, diced
* 1 tsp dried marjoram
* 1 tsp dried thyme
* 1/2 tsp ground black pepper
* Salt, to taste
* Mustard, to serve

### Instructions:

1. Put the peas, pork, water, onion, carrot, marjoram, thyme and pepper in a large pot.
2. Bring to a boil and skim off the foam.
3. Cover, lower the heat and simmer for 1 hour 15 minutes, stirring now and then, until the peas are soft and the pork is very tender.
4. Lift out the pork, cut the meat off the bone into small pieces, discard the fat and bone, and return the meat to the pot.
5. Mash a few of the peas against the side of the pot with a spoon for a thicker soup. Taste and add salt if needed. Smoked pork is already salty.
6. Serve hot, with mustard stirred in at the table.

### Tips:

* Taste before you add salt. The smoked pork seasons the soup as it simmers.
* The soup thickens a lot when it stands, so add water to loosen it.
* It keeps for 3 days in the fridge and freezes well.
* Serve with thin pancakes and jam for a traditional pairing.`,
  },
  {
    title: "Turkey Burger",
    slug: "turkey-burger",
    description:
      "Juicy turkey burgers with grated onion, smoked paprika and melted cheddar, served in toasted buns with lettuce and tomato.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["american"],
    categories: ["burgers"],
    content: `Turkey is lean, so the patty needs a few things to stay juicy. Dark-meat mince has more fat than breast, and grated onion and breadcrumbs add moisture.

### Ingredients:

**For the patties:**

* 600 g turkey thigh mince
* 1 small onion, grated
* 40 g fresh breadcrumbs
* 1 egg
* 1 tbsp (15 ml) Worcestershire sauce
* 1/2 tsp smoked paprika
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 1 tbsp (15 ml) neutral oil

**To serve:**

* 4 burger buns, split
* 4 slices cheddar
* 4 lettuce leaves
* 1 large tomato, sliced
* 4 tbsp (60 g) mayonnaise

### Instructions:

1. Mix the mince with the onion, breadcrumbs, egg, Worcestershire sauce, paprika, salt and pepper. Do not overwork it.
2. Shape into 4 patties about 11 cm wide and 2 cm thick, pressing a shallow dent in the centre of each. Chill for 15 minutes.
3. Heat the oil in a large frying pan over medium heat. Cook the patties for 5–6 minutes per side, until deep golden and they reach 74 °C at the centre.
4. Lay a slice of cheddar on each patty for the last minute and cover the pan to melt it.
5. Toast the buns in a dry pan for 1 minute. Spread the mayonnaise on the buns and fill with lettuce, tomato and patties.

### Tips:

* Poultry must be cooked through, so do not serve these pink.
* Chilling keeps the soft patties from falling apart.
* Cranberry sauce makes a good topping.
* Wet your hands when shaping to stop the mix from sticking.`,
  },
  {
    title: "Salmon Burger",
    slug: "salmon-burger",
    description:
      "Hand-chopped salmon patties with lemon zest, capers and Dijon mustard, in toasted buns with a lemon and dill mayonnaise.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["american"],
    categories: ["burgers", "seafood"],
    content: `Chopping the fish by hand, rather than blitzing it, keeps the burger flaky and moist. A little breadcrumb and egg is enough to hold it together.

### Ingredients:

**For the patties:**

* 600 g skinless salmon fillet
* 2 spring onions, finely sliced
* 1 tbsp capers, drained and chopped
* 1 tbsp (15 g) Dijon mustard
* Zest of 1 lemon
* 40 g fresh breadcrumbs
* 1 egg
* 1/2 tsp (3 g) salt
* 1/2 tsp ground black pepper
* 2 tbsp (30 ml) neutral oil

**For the sauce:**

* 4 tbsp (60 g) mayonnaise
* 1 tbsp (15 ml) lemon juice
* 1 tbsp chopped dill

**To serve:**

* 4 burger buns, split
* 40 g rocket

### Instructions:

1. Cut the salmon into 5 mm pieces. Put 150 g in a bowl and mash it with a fork so it binds the rest.
2. Add the rest of the salmon, spring onions, capers, mustard, lemon zest, breadcrumbs, egg, salt and pepper. Fold together gently.
3. Shape into 4 patties about 2 cm thick. Chill for 20 minutes.
4. Stir the mayonnaise, lemon juice and dill together.
5. Heat the oil in a large non-stick frying pan over medium heat. Cook the patties for 4 minutes per side, until golden and the centre reaches 63 °C.
6. Toast the buns, spread with the sauce and fill with rocket and the patties.

### Tips:

* Handle the patties gently and turn them just once.
* Fresh breadcrumbs absorb moisture better than dried crumbs.
* If the mix is too wet, add 1 more tbsp of breadcrumbs.
* If you skin the fillet yourself, fry the skin in the pan until crisp and serve it on the side.`,
  },
  {
    title: "Cantucci",
    slug: "cantucci",
    description:
      "Twice-baked Tuscan almond biscuits with orange zest. Crisp, dry and made to be dunked in coffee or vin santo.",
    difficulty: "medium",
    time: 85,
    servings: 30,
    cuisines: ["italian"],
    categories: ["biscuits-and-cookies", "vegetarian"],
    content: `Cantucci contain no butter or oil, which is why they are so crisp and keep for weeks. They come from Prato in Tuscany, where they are served with vin santo, a sweet dessert wine.

### Ingredients:

* 250 g plain flour, plus extra for dusting
* 150 g caster sugar
* 1 tsp baking powder
* 1/4 tsp (1.5 g) salt
* 2 eggs plus 1 yolk
* 1 tsp vanilla extract
* Zest of 1 orange
* 150 g whole almonds, skin on
* 1 egg white, lightly beaten, to brush

### Instructions:

1. Heat the oven to 180 °C and line a baking tray. Toast the almonds on a separate tray for 8 minutes, then cool.
2. Mix the flour, sugar, baking powder and salt. Add the eggs, yolk, vanilla and zest and mix to a sticky dough. Fold in the almonds.
3. With floured hands, divide the dough in two and roll each into a log about 30 cm long and 5 cm wide. Place them well apart on the tray.
4. Brush with the egg white and bake for 25 minutes, until golden and firm.
5. Cool on the tray for 15 minutes. Lower the oven to 160 °C.
6. Slide the logs onto a board and cut diagonally into 1.5 cm slices with a serrated knife.
7. Lay the slices flat on the tray and bake for 10–12 minutes, until dry and lightly golden. They crisp as they cool.

### Tips:

* Let the logs cool before slicing. Slice them while hot and they crumble.
* The dough is sticky. Use flour on your hands rather than adding it to the dough.
* They keep for 3 weeks in an airtight tin.
* Replace 50 g of the almonds with pistachios or dark chocolate chunks.`,
  },
  {
    title: "Gambas al Ajillo",
    slug: "gambas-al-ajillo",
    description:
      "Spanish garlic prawns sizzled in olive oil with chilli and smoked paprika, served in the pan with bread for mopping.",
    difficulty: "easy",
    time: 20,
    servings: 4,
    cuisines: ["spanish"],
    categories: ["seafood", "appetisers", "dinner"],
    content: `The prawns cook in a few minutes, so everything else should be ready first. Most of the flavour ends up in the oil, which is why bread is not optional.

### Ingredients:

* 400 g raw peeled king prawns, tails left on
* 120 ml olive oil
* 6 garlic cloves, thinly sliced
* 1 dried red chilli, or 1/2 tsp chilli flakes
* 1 tsp (3 g) smoked paprika
* 1 tbsp (15 ml) dry sherry
* 3/4 tsp (4 g) salt
* 2 tbsp chopped fresh parsley
* 4 thick slices of sourdough or country bread, toasted

### Instructions:

1. Pat the prawns dry with kitchen paper and toss them with the salt.
2. Put the oil, garlic and chilli in a wide, heavy pan or four small ovenproof dishes. Heat gently for 3–4 minutes, until the garlic is pale gold and just sizzling. Do not let it brown.
3. Turn the heat to medium-high and add the prawns in one layer. Cook for 1–2 minutes, then turn and cook for 1–2 minutes more, until pink and opaque all the way through.
4. Add the paprika and sherry and stir for 20 seconds, until the sherry has almost gone.
5. Scatter with parsley and serve at once, with the toast for dipping.

### Tips:

* Slice the garlic rather than crushing it. It stays sweeter and is less likely to burn.
* Use frozen prawns if you like, but thaw them fully and dry them well, or the oil will spit.
* Cooked prawns turn rubbery, so take the pan off the heat as soon as they are opaque.`,
  },
  {
    title: "Albóndigas",
    slug: "albondigas",
    description:
      "Spanish pork and beef meatballs, lightly fried and simmered in a smoky tomato and onion sauce.",
    difficulty: "medium",
    time: 60,
    servings: 4,
    cuisines: ["spanish"],
    categories: ["mince", "appetisers", "dinner", "pork", "beef"],
    content: `Albóndigas are a staple of Spanish tapas bars and can also be served as a main course with rice or fried potatoes. Frying the meatballs briefly before they go into the sauce keeps them intact.

### Ingredients:

**For the meatballs:**

* 60 g fresh white breadcrumbs
* 80 ml whole milk
* 250 g minced pork
* 250 g minced beef
* 1 egg
* 2 garlic cloves, finely chopped
* 2 tbsp chopped fresh parsley
* 1 tsp (6 g) salt
* 1/4 tsp ground black pepper
* 40 g plain flour, for dusting
* 4 tbsp (60 ml) olive oil, for frying

**For the sauce:**

* 1 onion, finely chopped
* 2 garlic cloves, finely chopped
* 1 tsp (3 g) smoked paprika
* 100 ml dry white wine
* 400 g tin chopped tomatoes
* 150 ml chicken or vegetable stock
* 1 tsp (4 g) sugar
* 1/2 tsp (3 g) salt

### Instructions:

1. Soak the breadcrumbs in the milk for 5 minutes. Add the minced meats, egg, garlic, parsley, salt and pepper and mix with your hands until just combined.
2. Roll into about 24 balls of about 20 g each. Roll them lightly in the flour.
3. Heat half the oil in a large, deep frying pan over medium-high heat. Brown the meatballs in two batches for 4–5 minutes, turning, until golden all over. Set aside; they will not be cooked through.
4. Add the remaining oil and the onion to the pan. Cook over medium heat for 8 minutes, until soft. Add the garlic and paprika and stir for 30 seconds.
5. Pour in the wine and let it bubble for 2 minutes. Add the tomatoes, stock, sugar and salt and bring to a simmer.
6. Return the meatballs to the pan, cover and simmer on low heat for 20 minutes, until the sauce is thick and the meatballs reach 71 °C in the centre.

### Tips:

* Wet your hands as you roll to stop the mixture sticking.
* Blend the sauce smooth before adding the meatballs if you prefer it silky.
* Cooked meatballs freeze in the sauce for up to 3 months.`,
  },
  {
    title: "Croquetas de Jamón",
    slug: "croquetas-de-jamon",
    description:
      "Spanish ham croquettes with a creamy béchamel centre inside a crisp, golden breadcrumb coating.",
    difficulty: "medium",
    time: 240,
    servings: 6,
    cuisines: ["spanish"],
    categories: ["appetisers", "snacks"],
    content: `Croquetas are a tapas bar standard. The filling is a very thick béchamel that must chill for at least 3 hours, so the work is spread out and most of the time is waiting.

### Ingredients:

**For the filling:**

* 60 g butter
* 65 g plain flour
* 600 ml whole milk, warmed
* 100 g serrano ham, very finely chopped
* 1/4 tsp freshly grated nutmeg
* 1/4 tsp ground black pepper

**For the coating and frying:**

* 50 g plain flour
* 2 eggs, beaten
* 120 g fine dried breadcrumbs
* About 1 litre sunflower oil, for deep-frying

### Instructions:

1. Melt the butter in a saucepan over medium heat. Stir in the flour and cook for 2 minutes without letting it colour.
2. Add the warm milk a ladleful at a time, stirring well after each addition until smooth. Keep stirring over medium-low heat for 10–12 minutes, until the sauce is very thick and leaves the sides of the pan.
3. Stir in the ham, nutmeg and pepper. Taste before adding salt; the ham is usually salty enough.
4. Spread the mixture in a shallow dish, press cling film onto the surface and chill for at least 3 hours, until completely firm.
5. With floured hands, shape about 24 portions of 30 g into short logs. Roll each in the flour, then the egg, then the breadcrumbs. For a thicker crust, dip in egg and crumbs a second time.
6. Heat the oil in a deep, heavy pan, no more than half full, to 180 °C. Fry 5–6 croquetas at a time for 2–3 minutes, until deep golden. Drain on kitchen paper and serve hot.

### Tips:

* If the croquetas split in the oil, the filling was too warm or too soft. Chill them for 30 minutes before frying.
* Freeze the breaded croquetas on a tray, then fry from frozen for 4–5 minutes at 170 °C.
* Never leave hot oil unattended, and keep a lid nearby in case of fire.`,
  },
  {
    title: "Pork Souvlaki",
    slug: "souvlaki",
    description:
      "Greek pork skewers marinated in lemon, oregano and garlic, grilled with peppers and onion and wrapped in pitta.",
    difficulty: "easy",
    time: 150,
    servings: 4,
    cuisines: ["greek"],
    categories: [
      "grill-and-barbecue",
      "pork",
      "sandwiches-wraps-and-rolls",
      "dinner",
    ],
    content: `Souvlaki is Greek for small skewers, and in Greece it is often sold wrapped in pitta as street food. Pork shoulder stays juicy on the grill, and two hours in the marinade is enough.

### Ingredients:

**For the skewers:**

* 600 g boneless pork shoulder, cut into 3 cm cubes
* 4 tbsp (60 ml) olive oil
* 2 tbsp (30 ml) lemon juice
* 3 garlic cloves, crushed
* 2 tsp dried oregano
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 1 red pepper, cut into 3 cm pieces
* 1 green pepper, cut into 3 cm pieces
* 1 red onion, cut into 3 cm pieces

**To serve:**

* 4 pitta breads
* 150 g Greek yoghurt
* 2 tomatoes, sliced
* Lemon wedges

### Instructions:

1. Mix the oil, lemon juice, garlic, oregano, salt and pepper. Add the pork, turn to coat, cover and chill for 2 hours, or up to 12 hours.
2. If using wooden skewers, soak 8 of them in water for 30 minutes.
3. Thread the pork onto the skewers, alternating with pieces of pepper and onion.
4. Heat a grill, griddle pan or barbecue to high. Cook the skewers for 10–12 minutes, turning every 3 minutes, until browned and 63 °C in the centre of the pork.
5. Rest the skewers for 3 minutes. Warm the pittas on the grill for 30 seconds per side.
6. Slide the meat and vegetables off the skewers into the pittas with the yoghurt and tomatoes, and serve with lemon wedges.

### Tips:

* Keep the marinade to 12 hours at most; the lemon juice begins to make the meat mushy.
* Do not pack the pieces tightly on the skewer, or the middle will cook slowly.
* Chicken thighs work too, cooked to 74 °C.`,
  },
  {
    title: "Kleftiko",
    slug: "kleftiko",
    description:
      "Greek lamb slow-baked in a sealed parcel with potatoes, garlic, lemon and oregano until it falls off the bone.",
    difficulty: "easy",
    time: 225,
    servings: 6,
    cuisines: ["greek"],
    categories: ["lamb", "dinner"],
    content: `The name comes from the Greek word for thieves, kleftes, who are said to have cooked stolen lamb sealed in a pit. At home, a tightly wrapped parcel in the oven does the same job and keeps the meat moist.

### Ingredients:

* 1.5 kg bone-in lamb shoulder, cut into 6 pieces
* 1 kg waxy potatoes, peeled and cut into large chunks
* 5 garlic cloves, sliced
* 4 tbsp (60 ml) olive oil
* 4 tbsp (60 ml) lemon juice
* 2 tsp dried oregano
* 2 bay leaves
* 2 1/2 tsp (15 g) salt
* 1/2 tsp ground black pepper
* 150 ml water

### Instructions:

1. Heat the oven to 160 °C. Lay a large sheet of foil on a roasting tin and cover it with a sheet of baking parchment, leaving plenty hanging over the edges.
2. Mix the oil, lemon juice, oregano, salt and pepper. Toss the lamb and potatoes in it and add the garlic.
3. Pile everything onto the parchment with the bay leaves and pour in the water. Fold the parchment and foil over and crimp the edges tightly so no steam escapes.
4. Bake for 3 hours, until the lamb is very tender.
5. Open the parcel, raise the oven to 200 °C and bake for 30 minutes, basting the meat once, until the potatoes and lamb are browned.
6. Rest for 10 minutes and serve with the juices spooned over.

### Tips:

* Leg of lamb works as well, but shoulder is more forgiving.
* Crumble 100 g feta over the lamb before the final 30 minutes for a creamier version.
* The meat is ready when it pulls away from the bone with a fork.`,
  },
  {
    title: "Greek Lamb Burger",
    slug: "greek-lamb-burger",
    description:
      "Lamb mince burgers flavoured with oregano, mint and garlic, topped with feta and a cucumber yoghurt sauce.",
    difficulty: "easy",
    time: 35,
    servings: 4,
    cuisines: ["greek"],
    categories: ["burgers", "lamb", "mince", "dinner"],
    content: `Lamb mince has enough fat to keep the patties juicy without any binder. Handle the mixture lightly, and make the sauce while the burgers cook.

### Ingredients:

**For the burgers:**

* 500 g lamb mince (about 20% fat)
* 1 small onion, grated and squeezed dry
* 2 garlic cloves, crushed
* 1 tsp dried oregano
* 1 tbsp chopped fresh mint
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 1 tbsp (15 ml) olive oil

**For the yoghurt sauce:**

* 150 g Greek yoghurt
* 1/4 cucumber, grated and squeezed dry
* 1 small garlic clove, crushed
* 1 tsp (5 ml) lemon juice
* 1 pinch of salt

**To serve:**

* 4 burger buns
* 100 g feta, sliced
* 4 lettuce leaves
* 1 tomato, sliced

### Instructions:

1. Mix the yoghurt, cucumber, garlic, lemon juice and salt and chill until needed.
2. Combine the lamb, onion, garlic, oregano, mint, salt and pepper with your hands, without overworking it. Shape into 4 patties about 2 cm thick, pressing a shallow dent into the centre of each.
3. Heat the oil in a frying pan or grill pan over medium-high heat. Cook the patties for 4–5 minutes per side, until browned and 71 °C in the centre.
4. Put the feta on the patties for the last minute so it softens.
5. Toast the buns, then fill with lettuce, tomato, the burgers and a spoonful of sauce.

### Tips:

* Chill the shaped patties for 15 minutes if they feel soft.
* Do not press the patties in the pan, or the juices run out.
* Squeeze the cucumber well to keep the sauce thick.`,
  },
  {
    title: "Turkish Cheese and Spinach Pide",
    slug: "pide",
    description:
      "Boat-shaped Turkish flatbread baked with a filling of spinach, feta and melting cheese, with a golden egg wash.",
    difficulty: "medium",
    time: 120,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["pizza", "bread", "vegetarian", "dinner"],
    content: `Pide is a Turkish flatbread shaped like a boat, with the edges folded in to hold the topping. A very hot oven gives it a crisp base and a soft, chewy crust.

### Ingredients:

**For the dough:**

* 400 g strong white bread flour
* 7 g fast-action dried yeast
* 1 tsp (6 g) salt
* 1 tsp (4 g) sugar
* 250 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the filling:**

* 250 g fresh spinach
* 1 small onion, finely chopped
* 1 tbsp (15 ml) olive oil
* 200 g feta, crumbled
* 100 g grated mozzarella
* 1 egg, beaten
* 1/4 tsp ground black pepper

**For the glaze:**

* 1 egg yolk
* 1 tbsp (15 ml) milk

### Instructions:

1. Mix the flour, yeast, salt and sugar. Add the water and oil and knead for 8–10 minutes, until smooth and elastic. Cover and leave for 1 hour, until doubled.
2. Heat the oil in a pan and cook the onion for 5 minutes. Add the spinach in handfuls and stir until wilted. Tip into a sieve, cool, then squeeze out as much liquid as you can and chop roughly.
3. Mix the spinach with the feta, mozzarella, beaten egg and pepper.
4. Put a baking tray in the oven and heat to 240 °C.
5. Divide the dough into 4 and roll each piece into an oval about 30 cm long. Spread the filling along the middle, leaving 3 cm free at the edges. Fold the long sides in over the filling and pinch the ends together into points.
6. Mix the yolk and milk and brush over the exposed dough. Slide the pides onto parchment, then onto the hot tray.
7. Bake for 12–14 minutes, until the crust is golden and the cheese is bubbling.

### Tips:

* Squeezing the spinach dry is what keeps the base crisp.
* Frozen spinach works: thaw it and squeeze it very well.
* Crack an egg into the middle of each pide for the last 3 minutes of baking, as is often done in Turkey.`,
  },
  {
    title: "Melomakarona",
    slug: "melomakarona",
    description:
      "Greek Christmas biscuits made with olive oil and orange, soaked in honey syrup and topped with walnuts and cinnamon.",
    difficulty: "medium",
    time: 90,
    servings: 30,
    cuisines: ["greek"],
    categories: ["biscuits-and-cookies", "desserts", "vegetarian"],
    content: `Melomakarona are a Greek Christmas tradition. They have no eggs or butter: the soft, crumbly dough gets its richness from olive oil and its scent from orange and spices.

### Ingredients:

**For the biscuits:**

* 350 g plain flour
* 100 g fine semolina
* 80 g caster sugar
* 1 tsp baking powder
* 1/2 tsp bicarbonate of soda
* 1 tsp ground cinnamon
* 1/4 tsp ground cloves
* 1/4 tsp (1 g) salt
* Zest of 1 orange
* 150 ml mild olive oil
* 120 ml orange juice

**For the syrup:**

* 200 g honey
* 200 g caster sugar
* 250 ml water
* 1 cinnamon stick
* 1 strip of orange peel

**To finish:**

* 80 g walnuts, finely chopped
* 1 tsp ground cinnamon

### Instructions:

1. Heat the oven to 180 °C and line two trays with baking parchment.
2. Mix the flour, semolina, sugar, baking powder, bicarbonate, cinnamon, cloves, salt and zest in a large bowl.
3. Whisk the oil and orange juice together, pour into the dry ingredients and mix gently until just combined. The dough should be soft but not sticky; do not knead.
4. Shape into about 30 ovals of 30 g each and put them on the trays, flattening each slightly. Bake for 22–25 minutes, until golden. Cool on a rack.
5. Put the syrup ingredients in a pan and simmer for 5 minutes. Remove the cinnamon stick and peel and keep the syrup hot.
6. Dip each cooled biscuit into the hot syrup for 20–30 seconds, turn once, then lift out onto a rack.
7. Mix the walnuts and cinnamon and sprinkle over the biscuits while they are still wet.

### Tips:

* The biscuits must be cool and the syrup hot, or they turn to mush.
* Overmixing makes them tough, so stop as soon as the dough comes together.
* They keep for 1 week in an airtight tin and taste better on the second day.`,
  },
  {
    title: "Islak Burger",
    slug: "islak-burger",
    description:
      "Istanbul's 'wet burger': small beef patties and soft buns steamed in a garlicky tomato sauce until soaked through.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["burgers", "beef", "dinner"],
    content: `Islak burger is a late-night street food in Istanbul, sold from steamy glass cabinets. The buns are left in the sauce on purpose, so they are soft and damp rather than crisp.

### Ingredients:

**For the patties:**

* 400 g beef mince (about 20% fat)
* 1 small onion, grated and squeezed dry
* 2 garlic cloves, crushed
* 1 tsp (6 g) salt
* 1/2 tsp ground cumin
* 1/4 tsp ground black pepper
* 1 tbsp (15 ml) sunflower oil

**For the sauce:**

* 2 tbsp (30 ml) olive oil
* 4 garlic cloves, thinly sliced
* 2 tbsp (30 g) tomato paste
* 200 ml passata
* 100 ml water
* 1 tsp (4 g) sugar
* 1/2 tsp (3 g) salt

**To serve:**

* 8 small soft burger buns

### Instructions:

1. Mix the mince, onion, garlic, salt, cumin and pepper. Shape into 8 patties of about 50 g, 1 cm thick.
2. Heat the sunflower oil in a frying pan over medium-high heat. Brown the patties for 2 minutes per side. They will finish cooking in the sauce.
3. In a wide pan, warm the olive oil and cook the sliced garlic for 1 minute without browning. Stir in the tomato paste for 1 minute, then add the passata, water, sugar and salt.
4. Simmer for 5 minutes, add the patties and cook for 6 minutes, until they reach 71 °C.
5. Split the buns, dip the cut sides and tops in the sauce for a few seconds, and fill each with a patty and a spoonful of sauce.

### Tips:

* Serve with pickled cucumbers or a little ketchup and mayonnaise.
* Use a soft white bun, as a firm crust will not soak.
* Eat straight away; they do not keep.`,
  },
  {
    title: "Mantı",
    slug: "manti",
    description:
      "Tiny Turkish lamb dumplings boiled and served with garlic yoghurt and a spiced, melted butter sauce.",
    difficulty: "hard",
    time: 100,
    servings: 4,
    cuisines: ["turkish"],
    categories: ["dumplings", "lamb", "mince", "dinner"],
    content: `Mantı are among the smallest dumplings in the world, traditionally small enough that a spoon holds many. Folding takes time, so it helps to have a second pair of hands.

### Ingredients:

**For the dough:**

* 300 g plain flour
* 1 egg
* 100 ml water
* 1/2 tsp (3 g) salt

**For the filling:**

* 250 g lamb mince
* 1 small onion, grated and squeezed dry
* 1 tbsp chopped fresh parsley
* 1/2 tsp (3 g) salt
* 1/4 tsp ground black pepper

**To serve:**

* 300 g Greek yoghurt
* 2 garlic cloves, crushed
* 1 pinch of salt
* 50 g butter
* 1 tsp chilli flakes or Aleppo pepper
* 1 tsp dried mint

### Instructions:

1. Mix the flour, egg, water and salt into a firm dough and knead for 5 minutes. Cover and rest for 30 minutes.
2. Mix the filling ingredients.
3. Roll the dough as thin as you can, about 2 mm, and cut into 3 cm squares. Put 1/4 teaspoon of filling in the centre of each and pinch the four corners together.
4. Mix the yoghurt, garlic and pinch of salt and keep it at room temperature.
5. Bring a large pan of salted water to the boil. Cook the mantı in batches for 8 minutes, until they float and the filling reaches 71 °C. Lift out with a slotted spoon.
6. Melt the butter, stir in the chilli and mint and take it off the heat.
7. Divide the mantı between bowls, spoon over the yoghurt and drizzle with the butter.

### Tips:

* Keep the unrolled dough covered, as it dries quickly.
* Freeze uncooked mantı on a tray, then boil from frozen for 10 minutes.
* If the dough springs back, rest it for 10 minutes before rolling again.`,
  },
  {
    title: "Bacalhau à Brás",
    slug: "bacalhau-a-bras",
    description:
      "Portuguese salt cod shredded and cooked with onion, fried matchstick potatoes and soft scrambled egg, finished with olives and parsley.",
    difficulty: "medium",
    time: 45,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["seafood", "dinner"],
    content: `Salt cod is central to Portuguese cooking. It must be soaked for 24–48 hours, changing the water every 8 hours, before you start; the time below does not include the soaking. Many shops sell it already desalted.

### Ingredients:

* 400 g salt cod fillet, soaked
* 3 tbsp (45 ml) olive oil
* 1 large onion, thinly sliced
* 2 garlic cloves, finely chopped
* 100 g potato sticks (batata palha or plain shoestring crisps)
* 6 eggs, beaten
* 12 black olives
* 2 tbsp chopped fresh parsley
* 1/4 tsp ground black pepper

### Instructions:

1. Put the cod in a pan of cold water, bring to a simmer and poach for 6–8 minutes. Lift out, remove skin and bones and flake the fish.
2. Heat the oil in a large non-stick frying pan over medium heat. Cook the onion for 8–10 minutes, until soft and golden. Add the garlic for 1 minute.
3. Add the cod and stir for 3 minutes.
4. Stir in the potato sticks, then pour in the eggs with the pepper. Keep stirring over low heat for 2–3 minutes, until the egg is fully set but still soft and moist, with no runny egg left.
5. Scatter with olives and parsley and serve at once.

### Tips:

* Taste before salting; the cod usually leaves enough.
* Take the pan off the heat once the egg is set but still glossy. It carries on cooking.
* Fry your own potato matchsticks in 500 ml of oil for 3–4 minutes if you prefer, taking care with the hot oil.`,
  },
  {
    title: "Bifana",
    slug: "bifana",
    description:
      "Portuguese pork sandwich: thin slices marinated in white wine, garlic and paprika, simmered in a savoury sauce in a crusty roll.",
    difficulty: "easy",
    time: 270,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["sandwiches-wraps-and-rolls", "pork", "lunch"],
    content: `Bifanas are a Portuguese snack bar classic, usually served with mustard and a cold drink. The long marinade does most of the work.

### Ingredients:

* 500 g pork loin, sliced 5 mm thick
* 150 ml dry white wine
* 5 garlic cloves, crushed
* 2 bay leaves
* 1 tbsp (7 g) sweet paprika
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 3 tbsp (45 ml) olive oil
* 1 onion, thinly sliced
* 4 crusty white rolls
* Mustard, to serve

### Instructions:

1. Mix the wine, garlic, bay leaves, paprika, salt and pepper. Add the pork, turn to coat, cover and chill for at least 4 hours, or overnight.
2. Heat the oil in a wide frying pan over medium heat and cook the onion for 8 minutes, until soft.
3. Lift the pork out of the marinade and brown it in the pan in two batches for 1–2 minutes per side.
4. Return all the pork to the pan, pour in the marinade and simmer for 10 minutes, until the sauce is reduced and the pork reaches 63 °C. Remove the bay leaves.
5. Split the rolls, fill with the pork, onion and a spoonful of the sauce, and serve with mustard.

### Tips:

* Slice the pork thinly, or ask a butcher to do it.
* Dip the cut sides of the rolls in the sauce for extra flavour.
* Do not cook it past 63 °C, or thin slices dry out.`,
  },
  {
    title: "Polvo à Lagareiro",
    slug: "polvo-a-lagareiro",
    description:
      "Portuguese octopus simmered until tender, then roasted with smashed potatoes, garlic and plenty of olive oil.",
    difficulty: "medium",
    time: 120,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["seafood", "dinner"],
    content: `The name refers to the olive oil press, or lagar, and the dish is generous with oil. Frozen octopus is often more tender than fresh because freezing breaks down the fibres.

### Ingredients:

* 1 kg octopus, cleaned and thawed if frozen
* 1 onion, halved
* 1 bay leaf
* 800 g small waxy potatoes
* 1 tsp (6 g) salt
* 150 ml olive oil
* 6 garlic cloves, lightly crushed
* 1/4 tsp ground black pepper
* 3 tbsp chopped fresh parsley
* Lemon wedges, to serve

### Instructions:

1. Put the octopus in a large pan with the onion and bay leaf and cover with cold water. Do not add salt. Bring to a simmer, cover and cook gently for 50–60 minutes, until a knife slides into the thickest part of a tentacle easily.
2. Meanwhile, boil the potatoes in salted water for 20 minutes, until tender. Drain.
3. Heat the oven to 200 °C. Put the potatoes in a roasting tin and press each one with the bottom of a glass until it splits open.
4. Cut the octopus into large pieces and add to the tin with the garlic, pepper and the oil. Turn to coat.
5. Roast for 25–30 minutes, turning once, until the octopus edges are browned and the potatoes crisp.
6. Scatter with parsley and serve with lemon.

### Tips:

* Leave the cooking water unsalted, as octopus is salty already.
* Keep the garlic whole or in large pieces so it does not burn.
* The octopus can be simmered a day ahead and kept in the fridge.`,
  },
  {
    title: "Arroz de Marisco",
    slug: "arroz-de-marisco",
    description:
      "Portuguese seafood rice: a soupy, tomato-based dish with prawns, clams and mussels, finished with fresh coriander.",
    difficulty: "medium",
    time: 50,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["rice", "seafood", "dinner"],
    content: `This is a wet, soupy rice, closer to a thick stew than to paella. Serve it in bowls as soon as the rice is cooked, since it keeps absorbing the liquid.

### Ingredients:

* 2 tbsp (30 ml) olive oil
* 1 onion, finely chopped
* 3 garlic cloves, finely chopped
* 1 tsp (3 g) sweet paprika
* 400 g ripe tomatoes, grated, skins discarded
* 100 ml dry white wine
* 1 bay leaf
* 250 g short-grain rice
* 900 ml hot fish stock
* 1 tsp (6 g) salt
* 300 g raw prawns, shell on
* 300 g clams, scrubbed
* 400 g mussels, scrubbed and debearded
* 30 g fresh coriander, chopped
* Lemon wedges, to serve

### Instructions:

1. Discard any clams or mussels that are open and do not close when tapped.
2. Heat the oil in a wide, deep pan over medium heat. Cook the onion for 6 minutes, until soft, then add the garlic and paprika for 1 minute.
3. Add the tomatoes and cook for 8 minutes, until thick. Pour in the wine and let it bubble for 2 minutes.
4. Add the bay leaf, rice, stock and salt. Bring to a simmer and cook for 10 minutes, stirring now and then.
5. Add the prawns, clams and mussels, cover and cook for 5 minutes, until the prawns are pink and the shells have opened. Discard any that stay shut.
6. Stir in half the coriander, rest for 2 minutes, then serve with the rest of the coriander and lemon.

### Tips:

* Use the prawn shells for stock if you are making your own.
* The rice should stay loose and saucy. Add a splash of hot water if it thickens.
* Add 1 tbsp of piri-piri sauce for heat.`,
  },
  {
    title: "Frango Piri-Piri",
    slug: "frango-piri-piri",
    description:
      "Portuguese spatchcocked chicken marinated in chilli, garlic, paprika and lemon, then roasted or grilled until crisp.",
    difficulty: "medium",
    time: 190,
    servings: 4,
    cuisines: ["portuguese"],
    categories: ["grill-and-barbecue", "chicken", "dinner"],
    content: `Piri-piri chicken is closely linked with the Algarve, though the chillies came from Portuguese contact with Africa. Flattening the bird cooks it evenly and gives you more crisp skin.

### Ingredients:

* 1 whole chicken, about 1.6 kg
* 3 fresh red chillies, roughly chopped
* 4 garlic cloves
* 1 tbsp (7 g) sweet paprika
* 4 tbsp (60 ml) olive oil
* 4 tbsp (60 ml) lemon juice
* 2 tbsp (30 ml) red wine vinegar
* 2 tsp (12 g) salt
* 1 tsp dried oregano

### Instructions:

1. Blend the chillies, garlic, paprika, oil, lemon juice, vinegar, salt and oregano into a rough paste. Keep a quarter for serving.
2. Place the chicken breast-side down and cut along both sides of the backbone with kitchen scissors. Remove the backbone, turn the bird over and press hard on the breastbone to flatten it.
3. Slash the thighs and breasts, rub the rest of the paste all over and under the skin, cover and chill for at least 2 hours, or overnight.
4. Heat the oven to 220 °C. Put the chicken on a rack in a roasting tin and roast for 45–55 minutes, until the skin is dark and crisp and the thickest part of the thigh reaches 74 °C.
5. Rest for 10 minutes, carve and serve with the reserved paste.

### Tips:

* Wash your hands and tools after handling raw chicken.
* To barbecue, cook over indirect heat with the lid closed for 45–55 minutes.
* Use fewer chillies if you want it milder.`,
  },
  {
    title: "Pão de Ló",
    slug: "pao-de-lo",
    description:
      "Portuguese sponge cake made with only eggs, sugar and flour, light and golden with a hint of lemon.",
    difficulty: "medium",
    time: 70,
    servings: 8,
    cuisines: ["portuguese"],
    categories: ["cakes", "desserts", "vegetarian"],
    content: `Pão de ló has no butter or baking powder; all the lift comes from air whisked into the eggs. Whisking is the key step, so do not rush it.

### Ingredients:

* 6 large eggs, at room temperature
* 150 g caster sugar
* 125 g plain flour
* 1 pinch of salt
* Zest of 1 lemon
* Butter, for greasing

### Instructions:

1. Heat the oven to 170 °C. Grease a 22 cm round tin and line the base and sides with baking parchment.
2. Whisk the eggs, sugar and salt with an electric mixer on high for 8–10 minutes, until pale, thick and tripled in volume. A trail from the whisk should stay on the surface for 3 seconds.
3. Sift the flour over the eggs in three batches, adding the lemon zest, and fold in gently with a large spoon so as not to knock out the air.
4. Pour into the tin and bake for 30–35 minutes, until golden and springy, and a skewer comes out clean.
5. Leave in the tin for 10 minutes, then turn out onto a rack to cool.

### Tips:

* Do not open the oven door for the first 25 minutes, or the cake may sink.
* In Portugal, some versions are left slightly soft in the middle. This recipe is baked through.
* Serve with whipped cream and berries, or on its own with coffee.`,
  },
  {
    title: "Lamb Tagine with Prunes",
    slug: "lamb-tagine-with-prunes",
    description:
      "Moroccan lamb slowly stewed with onions, saffron, cinnamon and ginger, finished with sweet prunes, honey and toasted almonds.",
    difficulty: "easy",
    time: 150,
    servings: 5,
    cuisines: ["moroccan"],
    categories: ["lamb", "stews", "dinner"],
    content: `The sweet and savoury mix of lamb, prunes and spice is typical of Moroccan cooking. A heavy casserole with a lid works well if you do not own a tagine.

### Ingredients:

* 1 kg boneless lamb shoulder, cut into 4 cm cubes
* 2 tbsp (30 ml) olive oil
* 2 onions, finely chopped
* 3 garlic cloves, crushed
* 1 tsp ground ginger
* 1 tsp ground cinnamon
* 1 tsp ground turmeric
* 1/2 tsp ground black pepper
* 1 pinch of saffron threads
* 1 1/4 tsp (7 g) salt
* 400 ml water
* 200 g pitted prunes
* 2 tbsp (40 g) honey
* 50 g flaked almonds, toasted
* 2 tbsp chopped fresh coriander

### Instructions:

1. Heat the oil in a heavy casserole over medium heat. Add the lamb, onions, garlic, ginger, cinnamon, turmeric, pepper, saffron and salt and stir for 5 minutes.
2. Pour in the water, bring to a simmer, cover and cook on low heat for 1 hour 15 minutes, until the lamb is nearly tender.
3. Add the prunes and honey and simmer uncovered for 30 minutes, stirring occasionally, until the sauce is thick and glossy.
4. Scatter with the almonds and coriander and serve with couscous or bread.

### Tips:

* Do not brown the lamb first, as the traditional method is a gentle stew.
* Add a splash of water if the sauce gets too thick before the lamb is tender.
* Toast the almonds in a dry pan for 2–3 minutes, shaking often.`,
  },
  {
    title: "Beghrir",
    slug: "beghrir",
    description:
      "Moroccan semolina pancakes cooked on one side only, covered in tiny holes and served with warm honey butter.",
    difficulty: "easy",
    time: 60,
    servings: 4,
    cuisines: ["moroccan"],
    categories: ["pancakes", "breakfast", "vegetarian"],
    content: `Beghrir, also called thousand-hole pancakes, are cooked on one side only. The bubbles rise through the thin batter and leave the surface covered in small holes that soak up butter and honey.

### Ingredients:

**For the pancakes:**

* 150 g fine semolina
* 50 g plain flour
* 7 g fast-action dried yeast
* 1 tsp baking powder
* 1 tbsp (12 g) sugar
* 1/2 tsp (3 g) salt
* 400 ml warm water

**For the honey butter:**

* 60 g butter
* 4 tbsp (80 g) honey

### Instructions:

1. Put all the pancake ingredients in a blender and blend for 2 minutes, until smooth. The batter should be as thin as single cream. Add a splash of water if it is thicker.
2. Leave the batter to rest for 30 minutes, until it is frothy.
3. Heat a non-stick frying pan over medium heat. Do not grease it.
4. Pour in a ladle of batter, about 60 ml, to make a 12 cm pancake. Cook for 2–3 minutes, without turning, until the surface is covered in holes and looks dry.
5. Slide the pancake onto a clean cloth, holes up. Repeat with the remaining batter, stirring it each time. You should get about 12.
6. Warm the butter and honey together and serve with the pancakes.

### Tips:

* Never flip them: the underside should be pale gold and the top dry.
* Do not stack them while hot, or they will stick.
* Stir the batter between pancakes, as the semolina settles.`,
  },
  {
    title: "Zaalouk",
    slug: "zaalouk",
    description:
      "Moroccan smoky aubergine and tomato salad cooked with garlic, cumin and paprika, served warm or cold with bread.",
    difficulty: "easy",
    time: 70,
    servings: 4,
    cuisines: ["moroccan"],
    categories: ["dips-and-sauces", "salads", "sides", "vegetarian"],
    content: `Zaalouk is part of the cooked salads served at the start of a Moroccan meal, and it keeps well in the fridge. Roasting the aubergines whole gives a deeper flavour than boiling.

### Ingredients:

* 2 aubergines (about 600 g)
* 4 ripe tomatoes (about 500 g), or a 400 g tin of chopped tomatoes
* 3 tbsp (45 ml) olive oil
* 4 garlic cloves, finely chopped
* 1 tsp ground cumin
* 1 tsp (3 g) sweet paprika
* 1/4 tsp chilli flakes
* 1 tsp (6 g) salt
* 2 tbsp chopped fresh coriander
* 1 tbsp (15 ml) lemon juice

### Instructions:

1. Heat the oven to 220 °C. Prick the aubergines with a fork, put them on a tray and roast for 35–40 minutes, until collapsed and soft.
2. Meanwhile, cut a cross in each tomato, cover with boiling water for 1 minute, then peel and chop them.
3. Peel the aubergines and chop the flesh roughly.
4. Heat the oil in a pan over medium heat. Add the garlic, cumin, paprika and chilli for 30 seconds, then the tomatoes and salt. Cook for 10 minutes, until thick.
5. Add the aubergine and mash it into the sauce with a fork. Cook for 10 minutes, stirring, until thick and jammy.
6. Stir in the coriander and lemon juice. Serve warm or cold with flatbread.

### Tips:

* It keeps for 4 days in the fridge, and the flavour improves.
* Drain tinned tomatoes briefly if they are very watery.
* Serve with grilled meat, or as part of a mezze spread.`,
  },
  {
    title: "Chicken Pastilla",
    slug: "chicken-pastilla",
    description:
      "Moroccan pie of spiced shredded chicken, egg and toasted almonds between crisp filo layers, dusted with sugar and cinnamon.",
    difficulty: "hard",
    time: 130,
    servings: 6,
    cuisines: ["moroccan"],
    categories: ["pies", "chicken", "dinner"],
    content: `Pastilla (also spelled bastilla) balances sweet and savoury: the dusting of icing sugar and cinnamon is deliberate. Moroccan cooks use warqa pastry, and filo is the easiest substitute.

### Ingredients:

**For the filling:**

* 1 kg bone-in chicken thighs, skin on
* 2 onions, finely chopped
* 3 garlic cloves, crushed
* 1 tsp ground ginger
* 1 tsp ground cinnamon
* 1 tsp ground turmeric
* 1/2 tsp ground black pepper
* 1 pinch of saffron threads
* 1 tsp (6 g) salt
* 300 ml water
* 4 eggs, beaten
* 3 tbsp chopped fresh parsley
* 100 g blanched almonds, toasted and roughly chopped

**For the pastry:**

* 270 g filo pastry (about 8 sheets)
* 80 g butter, melted

**To finish:**

* 2 tbsp (16 g) icing sugar
* 1 tsp ground cinnamon

### Instructions:

1. Put the chicken, onions, garlic, spices, salt and water in a wide pan. Bring to a simmer, cover and cook for 40 minutes, until the chicken reaches 74 °C and falls off the bone.
2. Lift out the chicken. Cook the liquid uncovered for 10–15 minutes, until about 150 ml is left. Shred the meat, discarding skin and bones.
3. Turn the heat to low and stir the eggs into the liquid for 3–4 minutes, until they are scrambled and fully set. Mix in the chicken, parsley and half the almonds and cool.
4. Heat the oven to 190 °C. Brush a 24 cm round tin with butter. Lay in 4 filo sheets, each brushed with butter, so the edges hang over the sides.
5. Spoon in the filling, level it and fold the overhanging pastry over. Cover with the remaining sheets, buttered, and tuck the edges under.
6. Bake for 25–30 minutes, until deep golden.
7. Turn out, dust with the icing sugar and cinnamon, and scatter with the rest of the almonds.

### Tips:

* Keep unused filo under a damp cloth.
* The filling can be made a day ahead, and kept in the fridge.
* If you like it sweeter, add 1 tbsp of honey to the filling.`,
  },
  {
    title: "Moroccan Mint Tea",
    slug: "moroccan-mint-tea",
    description:
      "Sweet Moroccan green tea brewed with plenty of fresh spearmint and poured from a height to make it froth.",
    difficulty: "easy",
    time: 10,
    servings: 4,
    cuisines: ["moroccan"],
    categories: ["drinks", "vegetarian"],
    content: `Mint tea is offered to guests as a sign of hospitality in Morocco, and is usually quite sweet. Gunpowder green tea is the traditional choice, because its tightly rolled leaves hold up to a long brew.

### Ingredients:

* 1 tbsp (5 g) gunpowder green tea
* 1 litre boiling water
* 20 g fresh spearmint, plus extra sprigs to serve
* 3 tbsp (40 g) sugar, or to taste

### Instructions:

1. Put the tea in a teapot and pour in 100 ml of the boiling water. Swirl for 30 seconds, then pour off and discard the water, keeping the leaves.
2. Add the mint, sugar and the remaining 900 ml of boiling water. Stir and leave for 4–5 minutes.
3. Pour a glass, return it to the pot, and repeat to mix. Taste and add sugar if needed.
4. Pour into small glasses from a height of 20–30 cm to make a little foam, and add a fresh mint sprig to each.

### Tips:

* Use spearmint, as peppermint is too sharp.
* Pour carefully from a height; the tea is very hot.
* Reduce the sugar to 1 tbsp for a lighter version.`,
  },
  {
    title: "Shiro Wot",
    slug: "shiro-wot",
    description:
      "Ethiopian chickpea stew thickened with ground chickpea flour and flavoured with berbere, garlic and onion.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["ethiopian"],
    categories: ["stews", "beans-and-lentils", "vegetarian"],
    content: `Shiro wot is a staple of Ethiopian fasting meals, which exclude meat and dairy. It is traditionally eaten with injera. Shiro powder is a spiced chickpea flour sold in African shops; plain chickpea flour with extra berbere makes a close substitute.

### Ingredients:

* 2 onions, finely chopped
* 3 tbsp (45 ml) sunflower oil
* 3 garlic cloves, finely chopped
* 1 tsp grated fresh ginger
* 2 tbsp (30 g) tomato paste
* 1 tbsp (8 g) berbere spice mix
* 700 ml cold water
* 100 g shiro powder, or 100 g chickpea flour plus 1 tbsp berbere
* 1 tsp (6 g) salt
* Injera, to serve

### Instructions:

1. Put the onions in a dry pan over medium heat and cook, stirring, for 8–10 minutes, until soft and starting to brown.
2. Add the oil, garlic and ginger and cook for 2 minutes. Add the tomato paste and berbere and cook for 3 minutes.
3. Whisk the shiro powder and the salt into the cold water until there are no lumps, then pour into the pan.
4. Simmer gently for 20 minutes, stirring often, until thick and smooth like porridge. Add water if it gets too thick.
5. Serve hot with injera.

### Tips:

* Pour the flour mixture in slowly while stirring.
* Check the berbere label, as heat varies. Add it gradually.
* It thickens as it cools, so loosen it with a little hot water when reheating.`,
  },
  {
    title: "Tibs",
    slug: "tibs",
    description:
      "Ethiopian sautéed beef strips with onions, green chilli and tomato, seasoned with berbere and served with injera.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["ethiopian"],
    categories: ["beef", "dinner"],
    content: `Tibs is a quick dish from Ethiopia and Eritrea, cooked in a hot pan and eaten with injera or bread. Use a tender cut so that it cooks fast.

### Ingredients:

* 600 g beef sirloin, cut into 2 cm strips
* 2 tbsp (30 g) butter
* 1 tbsp (15 ml) sunflower oil
* 2 onions, sliced
* 3 garlic cloves, finely chopped
* 1 tsp grated fresh ginger
* 1 tsp (3 g) berbere spice mix
* 1 tsp (6 g) salt
* 1 tomato, diced
* 2 green chillies, sliced
* 1 tbsp (15 ml) lemon juice
* Injera or flatbread, to serve

### Instructions:

1. Heat half the butter and the oil in a large frying pan over medium heat. Cook the onions for 6–8 minutes, until soft. Add the garlic and ginger for 1 minute, then remove everything to a plate.
2. Turn the heat to high and add the rest of the butter. Cook the beef in two batches for 2–3 minutes, until browned.
3. Return the onions to the pan with the berbere and salt. Stir for 1 minute.
4. Add the tomato, chillies and lemon juice and cook for 1–2 minutes, until the tomato is just soft.
5. Serve straight away with injera.

### Tips:

* Do not crowd the pan, or the beef will stew instead of browning.
* Pat the meat dry before it goes in the pan.
* Cook it for 1 minute longer for well-done meat.`,
  },
  {
    title: "Gomen",
    slug: "gomen",
    description:
      "Ethiopian braised collard greens cooked with onion, garlic, ginger and green chilli until soft and savoury.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["ethiopian"],
    categories: ["sides", "vegetarian"],
    content: `Gomen is one of the dishes on a vegetarian Ethiopian platter. Collard greens need a longer cook than spinach, which gives them a soft, silky texture.

### Ingredients:

* 800 g collard greens, thick stems removed and leaves shredded
* 3 tbsp (45 ml) sunflower oil
* 1 onion, finely chopped
* 4 garlic cloves, finely chopped
* 1 tsp grated fresh ginger
* 1 green chilli, sliced
* 1/2 tsp ground turmeric
* 1/2 tsp ground black pepper
* 1 tsp (6 g) salt
* 150 ml water

### Instructions:

1. Heat the oil in a large pan over medium heat. Cook the onion for 6 minutes, until soft.
2. Add the garlic, ginger, chilli, turmeric and pepper and cook for 2 minutes.
3. Add the greens in handfuls, stirring until each wilts. Add the salt and water.
4. Cover and cook on low heat for 20–25 minutes, until the greens are very tender. Remove the lid for the last 5 minutes if the pan is still wet.
5. Serve warm.

### Tips:

* Kale can replace collards, and needs about 15 minutes.
* Wash the leaves well, as they can be gritty.
* Add 1 tsp lemon juice at the end if you like some sharpness.`,
  },
  {
    title: "Atakilt Wat",
    slug: "atakilt-wat",
    description:
      "Mild Ethiopian stew of cabbage, carrots and potatoes cooked in turmeric, garlic and ginger.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["ethiopian"],
    categories: ["sides", "vegetarian"],
    content: `Atakilt wat is a gentle, golden vegetable dish, often served next to spicier stews. Cut the vegetables to a similar size so that they finish together.

### Ingredients:

* 4 tbsp (60 ml) sunflower oil
* 1 onion, finely chopped
* 3 garlic cloves, finely chopped
* 1 tsp grated fresh ginger
* 1 tsp (3 g) ground turmeric
* 1/2 tsp ground black pepper
* 1 green chilli, sliced
* 300 g carrots, cut into 2 cm chunks
* 400 g potatoes, cut into 2 cm chunks
* 400 g white cabbage, cut into 3 cm pieces
* 200 ml water
* 2 tsp (10 g) salt

### Instructions:

1. Heat the oil in a large, wide pan over medium heat. Cook the onion for 6 minutes, until soft.
2. Add the garlic, ginger, turmeric, pepper and chilli and cook for 1 minute.
3. Add the carrots, potatoes and water, cover and simmer for 12 minutes.
4. Add the cabbage and salt, cover and cook for 12–15 minutes, until the vegetables are tender.
5. Stir gently and serve with injera or rice.

### Tips:

* Do not stir too much, or the potatoes will break up.
* Leave out the chilli for a mild version.
* It tastes better on the next day.`,
  },
  {
    title: "Kik Alicha",
    slug: "kik-alicha",
    description:
      "Ethiopian yellow split pea stew, mild and creamy, flavoured with onion, garlic, ginger and turmeric.",
    difficulty: "easy",
    time: 70,
    servings: 4,
    cuisines: ["ethiopian"],
    categories: ["stews", "beans-and-lentils", "vegetarian"],
    content: `Alicha means mild in Amharic, so this stew has no berbere. It is a gentle contrast to spicier dishes on an Ethiopian vegetarian plate, and is eaten with injera.

### Ingredients:

* 250 g yellow split peas
* 3 tbsp (45 ml) sunflower oil
* 2 onions, finely chopped
* 4 garlic cloves, finely chopped
* 1 tsp grated fresh ginger
* 1 tsp (3 g) ground turmeric
* 1 litre water, plus more if needed
* 1 1/2 tsp (9 g) salt

### Instructions:

1. Rinse the split peas in several changes of cold water, until the water runs clear.
2. Heat the oil in a saucepan over medium heat. Cook the onions for 8 minutes, until soft but not brown.
3. Add the garlic, ginger and turmeric and cook for 1 minute.
4. Add the split peas and water and bring to a boil. Skim off any foam, reduce the heat, cover and simmer for 40–45 minutes, stirring now and then, until the peas break down and the stew is thick.
5. Add the salt for the last 10 minutes, with a splash of water if it gets dry.
6. Serve hot.

### Tips:

* Salt the peas towards the end, or they can stay firm.
* Mash lightly with a spoon for a smoother texture.
* It thickens as it cools. Thin it with a little hot water.`,
  },
  {
    title: "Pizza Marinara",
    slug: "pizza-marinara",
    description:
      "Neapolitan pizza with crushed tomato, garlic, oregano and olive oil and no cheese, on a puffy, chewy crust.",
    difficulty: "medium",
    time: 160,
    servings: 4,
    cuisines: ["italian"],
    categories: ["pizza", "dinner", "vegetarian"],
    content: `Marinara is one of the two classic pizzas of Naples, and has no cheese at all. The toppings are minimal, so the dough and tomatoes need to be good. The oven needs to be as hot as possible.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 325 ml lukewarm water
* 10 g salt
* 3 g fast-action dried yeast (1 tsp)

**For the topping:**

* 400 g tin whole peeled tomatoes
* 1/2 tsp (3 g) salt
* 4 garlic cloves, thinly sliced
* 2 tsp dried oregano
* 4 tbsp (60 ml) olive oil

### Instructions:

1. Mix the flour, salt and yeast. Add the water and knead for 10 minutes, until smooth and elastic. Cover and leave for 1 hour 30 minutes, until doubled.
2. Divide the dough into 4 balls and leave them covered for 30 minutes.
3. Put a baking tray or pizza stone in the oven and heat it to its highest setting, at least 240 °C, for 30 minutes.
4. Crush the tomatoes by hand with the salt.
5. Stretch each ball into a 28 cm round on a floured surface, then place on a sheet of baking parchment. Spread with a quarter of the tomatoes, leaving a 2 cm rim.
6. Scatter with a quarter of the garlic and oregano and drizzle with 1 tablespoon of oil.
7. Slide onto the hot tray and bake for 6–8 minutes, until the crust is puffed and spotted with brown. Repeat with the rest.

### Tips:

* Do not roll the dough with a rolling pin, or you will lose the air bubbles.
* Slice the garlic thinly, as thick pieces can burn.
* The dough can rest in the fridge for up to 24 hours for more flavour. Bring it to room temperature before shaping.`,
  },
  {
    title: "Pizza Pepperoni",
    slug: "pizza-pepperoni",
    description:
      "Thin, crisp-edged pizza with tomato sauce, mozzarella and slices of pepperoni that curl and crisp in the oven.",
    difficulty: "medium",
    time: 150,
    servings: 4,
    cuisines: ["italian"],
    categories: ["pizza", "dinner", "pork"],
    content: `Pepperoni is an Italian-American invention rather than a Neapolitan one. In a hot oven, the edges curl up and crisp and the fat colours the cheese. Use low-moisture mozzarella for the best melt without a watery base.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 320 ml lukewarm water
* 10 g salt
* 3 g fast-action dried yeast (1 tsp)
* 1 tbsp (15 ml) olive oil

**For the topping:**

* 200 g passata
* 1 garlic clove, crushed
* 1 tsp dried oregano
* 1/4 tsp (1.5 g) salt
* 250 g low-moisture mozzarella, grated
* 100 g sliced pepperoni
* Fresh basil leaves, to serve

### Instructions:

1. Mix the flour, salt and yeast. Add the water and oil and knead for 10 minutes, until smooth. Cover and leave for 1 hour 30 minutes, until doubled.
2. Divide into 4 balls and leave them covered for 20 minutes.
3. Heat a baking tray in the oven at its highest setting, at least 240 °C, for 30 minutes.
4. Mix the passata, garlic, oregano and salt.
5. Stretch each ball into a 28 cm round on baking parchment. Spread with a quarter of the sauce, leaving a 2 cm rim, then top with a quarter of the mozzarella and pepperoni.
6. Slide onto the hot tray and bake for 8–10 minutes, until the crust is golden and the cheese is bubbling and browned in places.
7. Scatter with basil and cut.

### Tips:

* Blot the pepperoni with kitchen paper if it releases a lot of fat.
* Do not overload the base. Too much sauce or cheese makes it soggy.
* Add a drizzle of honey and chilli flakes for hot honey pepperoni.`,
  },
  {
    title: "X-Salada",
    slug: "x-salada",
    description:
      "Brazilian lanchonete burger: a seared beef patty with melted cheese, lettuce, tomato and mayonnaise in a soft toasted bun.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["brazilian"],
    categories: ["burgers", "beef", "lunch", "dinner"],
    content: `The "X" is how Brazilians spell the sound of "cheese", and "salada" means the lettuce and tomato that go with it. Brazilian snack bars (lanchonetes) serve it in a soft, slightly sweet bun.

### Ingredients:

**For the patties:**

* 600 g beef mince (15–20% fat)
* 1 tsp (5 g) salt
* 1/2 tsp ground black pepper
* 1 tbsp (15 ml) neutral oil

**To assemble:**

* 4 soft burger buns
* 20 g butter, softened
* 4 slices cheese (Cheddar or mild processed cheese)
* 4 lettuce leaves
* 2 tomatoes, sliced
* 80 g mayonnaise

### Instructions:

1. Divide the mince into 4 portions of 150 g. Shape each into a patty about 11 cm wide and 1.5 cm thick, pressing a shallow dimple into the centre. Chill for 10 minutes.
2. Season both sides of the patties with the salt and pepper just before cooking.
3. Heat the oil in a large frying pan or griddle over high heat. Cook the patties for 3–4 minutes on one side, until well browned. Turn and cook for 3 minutes more, until the centre reaches 71 °C.
4. Lay a slice of cheese on each patty for the last minute, cover the pan and let it melt.
5. Split the buns, spread the cut sides with the butter and toast them in a dry pan for 1–2 minutes, until golden.
6. Spread mayonnaise on both halves of each bun. Layer lettuce, tomato, the patty with its cheese and the top of the bun. Serve straight away.

### Tips:

* Do not press the patties with a spatula while they cook, as this squeezes out the juices.
* Add a fried egg and a slice of ham to turn it into the lanchonete classic X-tudo.
* Salt the meat only just before cooking, or it turns dense.
* Cook the patties until they are no longer pink in the middle, with a core temperature of 71 °C.`,
  },
  {
    title: "Pizza Portuguesa",
    slug: "pizza-portuguesa",
    description:
      "Brazilian pizza with ham, mozzarella, sliced boiled eggs, onion, green pepper and olives on a tomato base.",
    difficulty: "medium",
    time: 150,
    servings: 4,
    cuisines: ["brazilian"],
    categories: ["pizza", "dinner"],
    content: `Despite the name, this pizza is a Brazilian favourite, found in pizzerias in São Paulo and all over the country. It is topped with ham, mozzarella, boiled egg, onion and olives. It is made here as two 30 cm pizzas.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 2 tsp (10 g) salt
* 300 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the topping:**

* 200 g passata
* 1 garlic clove, crushed
* 1/2 tsp dried oregano
* 250 g mozzarella, grated
* 150 g sliced cooked ham, torn
* 3 hard-boiled eggs, sliced
* 1 small red onion, thinly sliced
* 1 green pepper, cut into rings
* 12 green olives, sliced
* 1 tomato, thinly sliced

### Instructions:

1. Mix the flour, yeast and salt. Add the water and oil and knead for 8–10 minutes, until smooth and elastic.
2. Cover and leave for 1 hour 30 minutes, until doubled in size.
3. Heat the oven to its highest setting, at least 240 °C, with two baking trays inside.
4. Stir the passata with the garlic and oregano.
5. Halve the dough and roll or stretch each piece into a 30 cm round on baking paper.
6. Spread each with the passata, leaving a 2 cm border. Scatter over half the mozzarella, then the ham, onion, pepper, tomato, olives and eggs.
7. Slide the pizza with its paper onto a hot tray. Bake for 10–12 minutes, until the crust is golden and the cheese is bubbling. Bake the second pizza in the same way.

### Tips:

* Boil the eggs for 9 minutes, cool them in cold water, then peel and slice.
* Do not overload the base, or the middle stays soft.
* Many pizzerias serve it with oregano and extra olives on top.`,
  },
  {
    title: "Caipirinha",
    slug: "caipirinha",
    description:
      "Brazil's national cocktail: cachaça muddled with fresh lime and sugar, served over crushed ice.",
    difficulty: "easy",
    time: 5,
    servings: 2,
    cuisines: ["brazilian"],
    categories: ["drinks"],
    content: `Cachaça is a spirit distilled from fresh sugar cane juice, and the caipirinha is the drink Brazil is most known for. Press the limes gently, because crushing the white pith makes it bitter. Contains alcohol.

### Ingredients:

* 2 limes, each cut into 8 wedges
* 2 tbsp (25 g) caster sugar
* 120 ml cachaça
* 300 g crushed ice

### Instructions:

1. Put half the lime wedges and half the sugar in each short, sturdy glass.
2. Press with a muddler or wooden spoon, 5–6 times, until the juice is released and most of the sugar has dissolved.
3. Pour 60 ml of cachaça into each glass and stir.
4. Fill the glasses with crushed ice and stir again. Serve at once.

### Tips:

* Use a thin-skinned, juicy lime. Thick, dry ones give little juice and more bitterness.
* For crushed ice, wrap cubes in a clean tea towel and hit them with a rolling pin.
* Make one glass at a time, as the drink turns bitter if it sits.
* Replace the cachaça with vodka for a caipiroska.`,
  },
  {
    title: "Coxinha",
    slug: "coxinha",
    description:
      "Brazilian teardrop-shaped snacks: shredded chicken in a soft dough, coated in breadcrumbs and deep-fried until golden.",
    difficulty: "hard",
    time: 150,
    servings: 6,
    cuisines: ["brazilian"],
    categories: ["snacks", "chicken", "appetisers"],
    content: `Coxinhas (the name means "little thigh") are a staple of Brazilian bakeries and parties. The dough is made by cooking flour into poaching stock. This makes about 20.

### Ingredients:

**For the filling:**

* 400 g skinless, boneless chicken thighs
* 800 ml water
* 2 onions, 1 halved and 1 finely chopped
* 1 bay leaf
* 3 garlic cloves, finely chopped
* 1 tbsp (15 ml) neutral oil
* 1 tbsp (15 g) tomato purée
* 2 tbsp chopped parsley
* 100 g cream cheese
* 1/2 tsp ground black pepper

**For the dough:**

* 500 ml of the chicken stock
* 250 g plain flour
* 30 g butter
* 1/2 tsp (3 g) salt, plus 1 tsp (5 g) for the poaching water

**To coat and fry:**

* 2 eggs, beaten
* 150 g dry breadcrumbs
* 1 litre neutral oil, for deep-frying

### Instructions:

1. Put the chicken, water, halved onion, bay leaf and 1 tsp salt in a pan. Simmer for 25 minutes, until the chicken is cooked through at 74 °C. Lift out the chicken and strain the stock. Measure 500 ml for the dough and keep the rest.
2. Shred the chicken finely. Fry the chopped onion in the oil for 5 minutes, add the garlic for 1 minute, then the tomato purée, chicken, parsley and pepper. Cook for 3 minutes and leave to cool. Stir in the cream cheese.
3. Bring the 500 ml of stock to the boil with the butter and salt. Tip in all the flour at once and stir hard over low heat for 3–4 minutes, until the dough forms a smooth ball that leaves the sides of the pan.
4. Turn onto a board and knead for 2 minutes. Cover and cool for 20 minutes, until warm to handle.
5. Take 40 g pieces of dough and flatten each in your palm. Put a heaped tablespoon of filling in the middle, close the dough around it and mould into a teardrop, with the point at the top.
6. Dip each coxinha in the egg, then roll in the breadcrumbs. Chill for 30 minutes.
7. Heat the oil in a deep, heavy pan to 180 °C. The pan should be no more than half full. Fry 4 at a time for 3–4 minutes, turning, until deep golden. Drain on kitchen paper.

### Tips:

* If the dough is too sticky, knead in a spoonful of flour. If it cracks, add a splash of the warm stock.
* Chilling firms the coating, which helps it stay on in the oil.
* Use the leftover stock as the base for a soup.
* Keep the oil at 180 °C, since oil that is too cool makes them greasy.`,
  },
  {
    title: "Pabellón Criollo",
    slug: "pabellon-criollo",
    description:
      "Venezuela's national dish: shredded beef in a tomato sofrito with black beans, white rice and fried sweet plantain.",
    difficulty: "medium",
    time: 165,
    servings: 4,
    cuisines: ["venezuelan"],
    categories: ["beef", "dinner", "rice", "beans-and-lentils"],
    content: `The plate is built from four parts: the shredded beef (carne mechada), black beans, rice and slices of fried ripe plantain. The sweet plantain balances the savoury beef and beans.

### Ingredients:

**For the beef:**

* 700 g beef flank steak
* 1 onion, halved
* 2 garlic cloves, peeled
* 1 bay leaf
* 1 tsp (5 g) salt
* 1.2 litres water

**For the sofrito:**

* 2 tbsp (30 ml) neutral oil
* 1 onion, finely chopped
* 1 red pepper, finely chopped
* 4 garlic cloves, finely chopped
* 2 tomatoes, chopped
* 1 tbsp (15 g) tomato purée
* 1 tsp ground cumin
* 1/2 tsp (3 g) salt

**For the beans:**

* 2 x 400 g tins black beans, drained
* 1 tbsp (15 ml) neutral oil
* 1/2 onion, finely chopped
* 2 garlic cloves, finely chopped
* 1 tsp ground cumin
* 1 tbsp (15 g) brown sugar

**For the rice and plantain:**

* 300 g long-grain rice
* 450 ml water
* 1 tsp (5 g) salt
* 3 very ripe plantains, with mostly black skins
* 4 tbsp (60 ml) neutral oil

### Instructions:

1. Put the beef, halved onion, peeled garlic, bay leaf, salt and water in a large pan. Bring to the boil, skim, then simmer gently for 1 hour 45 minutes, until the meat pulls apart easily.
2. Lift out the beef and shred it with two forks. Keep 150 ml of the stock.
3. Heat the 2 tbsp of oil for the sofrito and fry the onion and pepper for 8 minutes, until soft. Add the garlic for 1 minute, then the tomatoes, purée, cumin and salt. Cook for 8 minutes, until thick.
4. Add the beef and the reserved stock and simmer for 10 minutes, until nearly dry.
5. For the beans, heat the oil in a pan and fry the onion for 5 minutes. Add the garlic and cumin for 1 minute, then the beans, sugar and 100 ml of water. Simmer for 10 minutes, until thick.
6. Rinse the rice until the water runs clear. Put it in a pan with the water and salt, bring to the boil, cover and cook on the lowest heat for 12 minutes. Leave covered for 10 minutes, then fluff.
7. Peel the plantains and cut them into 1.5 cm slices on the diagonal. Fry in the 4 tbsp of oil over medium heat for 2–3 minutes per side, until deep golden. Drain on kitchen paper.
8. Serve the beef, beans, rice and plantain in separate sections on each plate.

### Tips:

* Choose plantains with black skins. Yellow ones stay starchy and will not caramelise.
* Top with a fried egg to make it "a caballo" (on horseback).
* Cook the beef a day ahead. It shreds more easily when cold.
* A little grated white cheese over the plate is common.`,
  },
  {
    title: "Guasacaca",
    slug: "guasacaca",
    description:
      "Venezuelan green sauce of avocado, green pepper, coriander, parsley, garlic and vinegar, served with grilled meat and arepas.",
    difficulty: "easy",
    time: 45,
    servings: 6,
    cuisines: ["venezuelan"],
    categories: ["dips-and-sauces", "vegetarian"],
    content: `Guasacaca is the sauce that goes with Venezuelan barbecue. It is looser than guacamole because of the oil and vinegar. It makes about 400 ml.

### Ingredients:

* 2 ripe avocados
* 1 green pepper, deseeded and roughly chopped
* 30 g fresh coriander, stems and leaves
* 15 g flat-leaf parsley
* 2 garlic cloves
* 1/2 small onion, roughly chopped
* 3 tbsp (45 ml) white wine vinegar
* 4 tbsp (60 ml) olive oil
* 100 ml water
* 1 tsp (5 g) salt

### Instructions:

1. Halve and stone the avocados and scoop the flesh into a blender.
2. Add the pepper, coriander, parsley, garlic, onion, vinegar, oil, water and salt.
3. Blend for 30–45 seconds, until smooth and pourable. Add a splash more water if it is too thick.
4. Taste and add more salt or vinegar. Chill for 30 minutes before serving.

### Tips:

* Cover the surface with cling film touching the sauce. It keeps in the fridge for 2 days.
* Add a deseeded green chilli for heat.
* Serve with grilled meat, empanadas, fried plantain or arepas.`,
  },
  {
    title: "Asado Negro",
    slug: "asado-negro",
    description:
      "Venezuelan beef pot roast braised for 3 hours in a dark caramelised-sugar sauce with wine, onion and peppers.",
    difficulty: "medium",
    time: 240,
    servings: 6,
    cuisines: ["venezuelan"],
    categories: ["beef", "dinner"],
    content: `The beef is browned in caramelised sugar, which gives asado negro its dark sauce and its name, "black roast". It is a Sunday dish in Caracas, served with white rice and fried plantain.

### Ingredients:

* 1.2 kg beef topside or silverside, in one piece
* 3 tbsp (35 g) dark brown sugar
* 2 tbsp (30 ml) neutral oil
* 2 onions, sliced
* 1 red pepper, sliced
* 4 garlic cloves, crushed
* 2 tbsp (30 g) tomato purée
* 250 ml red wine
* 250 ml beef stock
* 2 tbsp (30 ml) Worcestershire sauce
* 1 bay leaf
* 1 tsp (5 g) salt
* 1/2 tsp ground black pepper

### Instructions:

1. Heat the oven to 150 °C. Pat the beef dry and rub with the salt and pepper.
2. Heat the oil with the sugar in a heavy casserole over medium heat. When the sugar melts and turns dark brown, after 2–3 minutes, put in the beef.
3. Brown the beef for 3–4 minutes on each side, until deep brown. Lift out.
4. Add the onions and pepper and cook for 6 minutes, scraping up the browned bits. Stir in the garlic and purée for 1 minute.
5. Pour in the wine, boil for 2 minutes, then add the stock, Worcestershire sauce and bay leaf. Return the beef.
6. Cover and cook in the oven for 3 hours, turning once, until a knife slides in easily.
7. Rest the beef for 15 minutes. Skim the fat from the sauce and, if thin, boil it for 5–10 minutes until glossy.
8. Slice the beef across the grain and spoon over the sauce.

### Tips:

* Watch the sugar closely. If it smokes and smells burnt, start again.
* Cook it a day ahead and reheat gently. It slices more cleanly when cold.
* Serve with rice and fried plantain.`,
  },
  {
    title: "Golfeados",
    slug: "golfeados",
    description:
      "Venezuelan sweet rolls filled with dark sugar syrup, aniseed and cinnamon, glazed and topped with grated white cheese.",
    difficulty: "medium",
    time: 165,
    servings: 12,
    cuisines: ["venezuelan"],
    categories: ["bread", "desserts", "breakfast"],
    content: `Golfeados are shaped like cinnamon rolls, but they are flattened, glazed with dark syrup and covered with salty grated cheese. Venezuelans use unrefined cane sugar (papelón). Dark brown sugar is the closest substitute.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 60 g caster sugar
* 1 tsp (5 g) salt
* 200 ml whole milk, lukewarm
* 2 eggs
* 60 g butter, softened
* zest of 1 orange

**For the syrup and filling:**

* 150 g dark brown sugar
* 80 ml water
* 1 tsp ground aniseed
* 1 tsp ground cinnamon

**To finish:**

* 100 g grated mozzarella
* 30 g finely grated Parmesan

### Instructions:

1. Mix the flour, yeast, sugar, salt and orange zest. Add the milk, 1 egg and the butter and knead for 10 minutes, until smooth and elastic.
2. Cover and leave for 1 hour, until doubled.
3. Simmer the brown sugar and water for 5 minutes, until syrupy. Remove from the heat and stir in the aniseed and cinnamon. Leave to cool.
4. Roll the dough into a 30 x 50 cm rectangle. Brush with half of the syrup, leaving a 1 cm border.
5. Roll up from the long side. Cut into 12 slices and place them cut side up on two lined trays, 4 cm apart. Flatten each slightly.
6. Cover and leave for 45 minutes. Heat the oven to 180 °C.
7. Brush with the remaining egg, beaten. Bake for 22–25 minutes, until deep golden.
8. Brush the hot rolls with the remaining syrup. Scatter over the mozzarella and Parmesan and serve warm.

### Tips:

* A little extra water in the syrup stops it setting hard as it cools.
* Bake them 4 cm apart so the sides brown.
* Eat on the day, or warm them in the oven at 160 °C for 5 minutes.`,
  },
  {
    title: "Reina Pepiada",
    slug: "reina-pepiada",
    description:
      "Venezuelan filled arepas: griddled maize cakes stuffed with shredded chicken, avocado, mayonnaise and coriander.",
    difficulty: "medium",
    time: 75,
    servings: 6,
    cuisines: ["venezuelan"],
    categories: ["sandwiches-wraps-and-rolls", "chicken", "lunch"],
    content: `The filling is said to be named after Susana Duijm, the Venezuelan who won Miss World in 1955. Use pre-cooked maize flour (masarepa). Ordinary cornmeal will not hold together.

### Ingredients:

**For the filling:**

* 400 g skinless chicken breast
* 2 ripe avocados
* 3 tbsp (45 g) mayonnaise
* 2 spring onions, finely sliced
* 15 g fresh coriander, chopped
* juice of 1 lime
* 1/2 tsp (3 g) salt

**For the arepas:**

* 250 g pre-cooked white maize flour (masarepa)
* 500 ml warm water
* 3/4 tsp (4 g) salt
* 1 tbsp (15 ml) neutral oil

### Instructions:

1. Put the chicken in a pan, cover with water and add a pinch of salt. Bring to the boil, then simmer gently for 15 minutes, until the centre reaches 74 °C. Cool, then shred finely.
2. Mash the avocados with the lime juice. Mix in the chicken, mayonnaise, spring onions, coriander and salt. Chill.
3. Stir the water and salt into the flour and mix to a soft dough. Rest for 5 minutes, then knead briefly.
4. Heat the oven to 180 °C. Divide the dough into 6 balls of about 125 g and flatten each to a 10 cm disc, 1.5 cm thick, smoothing any cracks at the edges.
5. Brush a frying pan with the oil and cook the arepas over medium heat for 5 minutes per side, until golden with a light crust.
6. Bake the arepas on a tray for 10 minutes, until they sound hollow when tapped.
7. Split each one open along the edge and stuff with the filling. Serve straight away.

### Tips:

* If the dough cracks when shaped, knead in a spoonful of water. If it sticks, add a spoonful of flour.
* Make the filling just before serving, since avocado browns.
* Use the leftover poaching liquid for soup.`,
  },
  {
    title: "Causa Limeña",
    slug: "causa-limena",
    description:
      "Cold Peruvian potato terrine seasoned with ají amarillo and lime, layered with tuna, avocado and mayonnaise.",
    difficulty: "medium",
    time: 115,
    servings: 6,
    cuisines: ["peruvian"],
    categories: ["appetisers", "seafood", "lunch"],
    content: `Causa is a cold potato dish from Lima, seasoned with ají amarillo, a yellow Peruvian chilli, and lime. The mashed potato is pressed into layers around a creamy filling. Ají amarillo paste is sold in jars in Latin American shops and online.

### Ingredients:

**For the potato:**

* 1 kg yellow-fleshed waxy potatoes, such as Charlotte
* 3 tbsp (45 g) ají amarillo paste
* 4 tbsp (60 ml) lime juice
* 4 tbsp (60 ml) neutral oil
* 1 tsp (5 g) salt

**For the filling and topping:**

* 2 x 145 g tins tuna in water, drained
* 4 tbsp (60 g) mayonnaise
* 1 ripe avocado, sliced
* 2 hard-boiled eggs, sliced
* 6 black olives, halved

### Instructions:

1. Boil the whole, unpeeled potatoes for 25–30 minutes, until a knife slides in easily. Drain and peel while still warm.
2. Mash or rice the potatoes until completely smooth. Mix in the ají amarillo paste, lime juice, oil and salt. Taste and adjust. The mash should hold together like soft dough.
3. Mix the tuna with the mayonnaise.
4. Line a 20 cm square tin with cling film. Press half the potato in as an even layer.
5. Spread the tuna mixture over it, then half the avocado. Press the remaining potato on top and smooth the surface.
6. Chill for 1 hour, until firm.
7. Turn out and cut into 6 pieces. Top with the egg, olives and remaining avocado.

### Tips:

* Mash the potatoes while hot. Cold potatoes go gluey.
* If you cannot find ají amarillo paste, use 1 tbsp mild chilli paste with 1 tsp turmeric.
* Serve it chilled, not ice cold.`,
  },
  {
    title: "Anticuchos",
    slug: "anticuchos",
    description:
      "Peruvian grilled beef skewers marinated in ají panca, cumin, garlic and vinegar, served with boiled potato and corn.",
    difficulty: "easy",
    time: 270,
    servings: 4,
    cuisines: ["peruvian"],
    categories: ["grill-and-barbecue", "beef", "dinner"],
    content: `Anticuchos are sold from street stalls in Peru and are traditionally made with beef heart. Sirloin is used here. Ají panca is a mild, smoky dried chilli. Its paste is sold in jars, and smoked paprika works as a substitute.

### Ingredients:

**For the skewers:**

* 700 g beef sirloin, cut into 3 cm cubes
* 3 tbsp (45 g) ají panca paste, or 2 tbsp smoked paprika
* 4 garlic cloves, crushed
* 3 tbsp (45 ml) red wine vinegar
* 3 tbsp (45 ml) neutral oil, plus more for brushing
* 1 tbsp ground cumin
* 1 tsp dried oregano
* 1 tsp (5 g) salt

**To serve:**

* 500 g small potatoes
* 2 corn on the cob, cut into 4 pieces each

### Instructions:

1. Mix the paste, garlic, vinegar, oil, cumin, oregano and salt. Coat the beef and marinate in the fridge for 4 hours.
2. If using wooden skewers, soak 8 of them in water for 30 minutes.
3. Boil the potatoes for 15–20 minutes and the corn for 10 minutes, until tender. Drain.
4. Thread the beef onto the skewers.
5. Heat a griddle pan or barbecue until very hot and brush with oil. Grill the skewers for 3–4 minutes per side, until browned outside and just cooked through.
6. Serve with the potatoes and corn.

### Tips:

* Do not marinate longer than 24 hours, as the vinegar makes the meat mushy.
* Pat the cubes lightly dry before grilling. They then brown instead of steaming.
* Brush with leftover marinade only before the last 2 minutes.
* Peruvians eat them with a hot ají sauce.`,
  },
  {
    title: "Arroz Chaufa",
    slug: "arroz-chaufa",
    description:
      "Peruvian-Chinese fried rice with chicken, egg, spring onion and red pepper, seasoned with soy, ginger and sesame oil.",
    difficulty: "easy",
    time: 165,
    servings: 4,
    cuisines: ["peruvian"],
    categories: ["rice", "chicken", "dinner"],
    content: `Chaufa comes from chifa, the Chinese-Peruvian cooking brought by Cantonese immigrants to Peru in the 19th century. Cold rice is essential, since freshly cooked rice turns mushy in the wok. Cook the rice at least 2 hours ahead.

### Ingredients:

* 300 g long-grain rice
* 450 ml water
* 300 g skinless chicken thighs, diced 1.5 cm
* 3 tbsp (45 ml) soy sauce
* 1 tbsp (15 ml) oyster sauce
* 3 tbsp (45 ml) neutral oil
* 3 eggs, beaten
* 4 spring onions, sliced, whites and greens separated
* 1 red pepper, diced
* 3 garlic cloves, finely chopped
* 1 tbsp grated fresh ginger
* 1 tsp (5 ml) sesame oil
* 1/2 tsp ground white pepper

### Instructions:

1. Rinse the rice until the water is clear. Cook with the water, covered, for 12 minutes over low heat, then leave covered for 10 minutes. Spread on a tray and chill for 2 hours, until cold.
2. Toss the chicken with 1 tbsp of the soy sauce.
3. Heat 1 tbsp of the oil in a large wok over high heat. Add the eggs and scramble for 30 seconds, until just set. Tip onto a plate.
4. Add another 1 tbsp of oil and stir-fry the chicken for 4–5 minutes, until cooked through at 74 °C. Remove.
5. Heat the remaining oil and fry the pepper, spring onion whites, garlic and ginger for 1 minute.
6. Add the rice, breaking up clumps, and stir-fry for 3 minutes. Add the remaining soy sauce, oyster sauce and white pepper.
7. Return the chicken and egg, add the spring onion greens and sesame oil, and toss for 1 minute.

### Tips:

* Use the biggest pan you have and cook in two batches if needed, as a crowded wok steams the rice.
* Keep the heat high and keep stirring.
* Cooked rice should be chilled quickly and used within 24 hours.`,
  },
  {
    title: "Papa a la Huancaína",
    slug: "papa-a-la-huancaina",
    description:
      "Peruvian boiled potatoes in a yellow sauce of white cheese, ají amarillo and evaporated milk, with egg and olives.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["peruvian"],
    categories: ["sides", "appetisers", "vegetarian"],
    content: `The sauce is named after Huancayo, a city in the Peruvian Andes. It is made from fresh white cheese blended with ají amarillo (a yellow chilli), and thickened with crackers. Ají amarillo paste is sold in jars in Latin American shops.

### Ingredients:

* 800 g yellow-fleshed potatoes, such as Charlotte
* 150 g queso fresco or feta
* 2 tbsp (30 g) ají amarillo paste
* 100 ml evaporated milk
* 4 plain crackers (about 30 g)
* 3 tbsp (45 ml) neutral oil
* 1 garlic clove
* 1 tsp lime juice
* 3 hard-boiled eggs, halved
* 8 black olives
* 4 lettuce leaves

### Instructions:

1. Boil the whole potatoes for 20–25 minutes, until tender. Drain, cool for 10 minutes, then peel and slice into thick rounds.
2. Blend the cheese, ají amarillo, evaporated milk, crackers, oil, garlic and lime juice until smooth and creamy like double cream. Add a spoonful of milk if too thick. Taste, and add salt only if needed, as the cheese is salty.
3. Arrange the lettuce on a platter and lay the potatoes on top.
4. Pour the sauce over the potatoes. Garnish with the eggs and olives.

### Tips:

* Feta is saltier than queso fresco, so do not add salt until you taste the sauce.
* Serve at room temperature, not hot.
* The sauce keeps for 3 days in the fridge and thickens as it chills.`,
  },
  {
    title: "Pisco Sour",
    slug: "pisco-sour",
    description:
      "Peruvian cocktail of pisco, lime juice, sugar syrup and egg white, shaken until foamy and finished with bitters.",
    difficulty: "easy",
    time: 5,
    servings: 2,
    cuisines: ["peruvian"],
    categories: ["drinks"],
    content: `Pisco is a grape brandy from Peru and Chile, and Peru celebrates a National Pisco Sour Day on the first Saturday of February. The egg white gives the foam. It uses raw egg, so avoid it if you are pregnant or the drink is for anyone vulnerable. Contains alcohol.

### Ingredients:

* 120 ml pisco
* 60 ml fresh lime juice
* 40 ml sugar syrup (equal parts sugar and water, dissolved)
* 1 egg white
* 200 g ice cubes
* 4 drops Angostura bitters

### Instructions:

1. Put the pisco, lime juice, syrup and egg white in a cocktail shaker without ice. Shake hard for 15 seconds.
2. Add the ice and shake for 15 seconds more, until the shaker is very cold.
3. Strain into two chilled glasses.
4. Let the foam settle for 30 seconds, then dot the bitters on top.

### Tips:

* Use fresh limes, not bottled juice. Limes with thin skins taste best.
* Shaking without ice first creates a thicker foam.
* Use a very fresh egg, or pasteurised egg white from a carton.`,
  },
  {
    title: "Choripán",
    slug: "choripan",
    description:
      "Argentine grilled chorizo in a crusty roll with a sharp, garlicky parsley chimichurri.",
    difficulty: "easy",
    time: 35,
    servings: 4,
    cuisines: ["argentine"],
    categories: [
      "sausages",
      "sandwiches-wraps-and-rolls",
      "grill-and-barbecue",
      "pork",
    ],
    content: `Choripán is a chorizo sausage in bread, the standard snack at Argentine barbecues and football matches. Use fresh pork chorizo for grilling, not the hard, cured Spanish type.

### Ingredients:

**For the chimichurri:**

* 30 g flat-leaf parsley, finely chopped
* 3 garlic cloves, finely chopped
* 1 tsp dried oregano
* 1/2 tsp chilli flakes
* 100 ml olive oil
* 3 tbsp (45 ml) red wine vinegar
* 1/2 tsp (3 g) salt

**For the sandwiches:**

* 4 fresh pork chorizo sausages (about 100 g each)
* 4 crusty bread rolls

### Instructions:

1. Stir the parsley, garlic, oregano, chilli, oil, vinegar and salt together. Leave for at least 20 minutes so the flavours blend.
2. Heat a barbecue, griddle or frying pan over medium heat.
3. Cook the sausages for 15–20 minutes, turning often, until browned and the centre reaches 71 °C.
4. Split each sausage lengthwise, not quite all the way through, so it opens like a book.
5. Toast the cut sides of the rolls for 1 minute on the grill.
6. Put a sausage in each roll and spoon over the chimichurri.

### Tips:

* Cook on a moderate heat. Too hot and the skin splits before the middle is cooked.
* Make the chimichurri by hand, not in a blender, to keep the parsley texture.
* Keep leftover chimichurri in the fridge for 3 days.`,
  },
  {
    title: "Milanesa Napolitana",
    slug: "milanesa-napolitana",
    description:
      "Argentine breaded beef cutlet topped with tomato sauce, ham and mozzarella, then baked until bubbling.",
    difficulty: "medium",
    time: 50,
    servings: 4,
    cuisines: ["argentine"],
    categories: ["beef", "dinner"],
    content: `Despite its name, the napolitana is generally said to come from Buenos Aires, not Naples. It is a breaded cutlet like a schnitzel, with a topping of tomato, ham and cheese. Serve it with chips or mashed potato.

### Ingredients:

**For the cutlets:**

* 4 beef rump or topside steaks (about 150 g each)
* 2 garlic cloves, crushed
* 2 tbsp chopped parsley
* 2 eggs, beaten
* 120 g dry breadcrumbs
* 100 g plain flour
* 1 tsp (5 g) salt
* 150 ml neutral oil, for frying

**For the topping:**

* 200 g passata
* 1/2 tsp dried oregano
* 4 slices cooked ham
* 200 g mozzarella, sliced

### Instructions:

1. Place each steak between sheets of cling film and pound to 5 mm thick.
2. Stir the garlic and parsley into the eggs with half the salt. Season the flour with the remaining salt.
3. Coat each cutlet in the flour, then egg, then breadcrumbs, pressing so the crumbs stick. Rest for 10 minutes.
4. Heat the oven grill to 220 °C. Heat the oil in a large frying pan over medium-high heat.
5. Fry the cutlets 2 at a time for 2–3 minutes per side, until golden. Drain on kitchen paper and put on a baking tray.
6. Spread passata on each cutlet, sprinkle with oregano and add a slice of ham and the mozzarella.
7. Bake for 6–8 minutes, until the cheese is melted and bubbling.

### Tips:

* The oil should be about 1 cm deep, hot enough that the coating sizzles.
* Resting the coated cutlets helps the crumbs stay on.
* Pound evenly. Thin patches overcook.`,
  },
  {
    title: "Locro",
    slug: "locro",
    description:
      "Argentine winter stew of dried white maize, white beans, squash, beef, pork and chorizo, served with a spicy oil.",
    difficulty: "medium",
    time: 950,
    servings: 8,
    cuisines: ["argentine"],
    categories: ["stews", "beef", "pork", "dinner"],
    content: `Locro is traditionally eaten on 25 May, Argentina's national day, and through the cold months. The dried maize and beans need to be soaked overnight. The stew should be thick and almost porridge-like.

### Ingredients:

**For the stew:**

* 250 g dried white maize (hominy)
* 150 g dried white beans
* 500 g beef shin, cut into 4 cm pieces
* 200 g pork belly, cut into 3 cm cubes
* 200 g fresh chorizo sausage
* 600 g butternut squash, peeled and diced
* 1 onion, chopped
* 3 garlic cloves, chopped
* 1 tbsp (7 g) sweet paprika
* 1 tsp ground cumin
* 2 tsp (10 g) salt
* 2.5 litres water

**For the spicy oil (quiquirimba):**

* 4 tbsp (60 ml) neutral oil
* 3 spring onions, finely sliced
* 1 tsp sweet paprika
* 1/2 tsp chilli flakes

### Instructions:

1. Soak the maize and beans in plenty of cold water overnight, for at least 12 hours. Drain.
2. Put them in a large pot with the beef, pork, onion, garlic, paprika, cumin and water. Bring to the boil, skim the scum, then cover and simmer gently for 1 hour 30 minutes.
3. Add the squash, chorizo and salt. Simmer uncovered for 1 hour, stirring often, until the maize is tender and the stew is thick. Add hot water if it gets too thick.
4. Lift out the chorizo, slice it, and stir back in. Check the pork and chorizo are cooked, at 71 °C in the centre.
5. For the oil, warm the oil with the spring onions, paprika and chilli for 2 minutes, until sizzling.
6. Ladle the locro into bowls and spoon a little oil over each.

### Tips:

* Stir often towards the end, since it can catch on the base.
* Mash a few pieces of squash into the stew to thicken it.
* It tastes even better the next day.`,
  },
  {
    title: "Fugazzeta",
    slug: "fugazzeta",
    description:
      "Argentine stuffed pizza from Buenos Aires: a thick crust filled with mozzarella and topped with soft onions.",
    difficulty: "medium",
    time: 150,
    servings: 6,
    cuisines: ["argentine"],
    categories: ["pizza", "dinner", "vegetarian"],
    content: `Italian immigrants in Buenos Aires made fugazzeta by adding cheese to fugazza, a flat bread topped with onions. It has two layers of dough with melted mozzarella between them, and no tomato sauce. It makes one 26 cm pizza.

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 7 g fast-action dried yeast
* 2 tsp (10 g) salt
* 300 ml lukewarm water
* 2 tbsp (30 ml) olive oil, plus more for the tin

**For the filling and topping:**

* 400 g low-moisture mozzarella, sliced
* 3 large onions (about 600 g), thinly sliced
* 3 tbsp (45 ml) olive oil
* 1 tsp dried oregano
* 1/2 tsp (3 g) salt

### Instructions:

1. Mix the flour, yeast and salt. Add the water and oil and knead for 8–10 minutes, until smooth.
2. Cover and leave for 1 hour 30 minutes, until doubled.
3. Meanwhile, cook the onions with the oil and salt in a pan over medium-low heat for 10 minutes, until soft but not coloured. Cool.
4. Heat the oven to 220 °C. Oil a 26 cm round cake tin, 5 cm deep.
5. Divide the dough into one-third and two-thirds. Roll the larger piece to fit the tin with a 2 cm overhang. Press it in.
6. Fill with the mozzarella. Roll the smaller piece to a 26 cm disc, lay it over the cheese and fold the edges together to seal.
7. Spread the onions on top, sprinkle with oregano and prick the top 4–5 times with a fork.
8. Bake for 28–30 minutes, until golden. Rest for 5 minutes before cutting.

### Tips:

* Use low-moisture mozzarella, as fresh mozzarella makes the filling wet.
* Seal the edges well, or cheese will leak out.
* Take care with the first bite. The filling is very hot.`,
  },
  {
    title: "Provoleta",
    slug: "provoleta",
    description:
      "Argentine barbecue starter: a thick slice of provolone cheese grilled until crisp outside and molten inside, with oregano.",
    difficulty: "easy",
    time: 15,
    servings: 4,
    cuisines: ["argentine"],
    categories: ["appetisers", "grill-and-barbecue", "vegetarian"],
    content: `Provoleta is served first at an Argentine asado, while the meat is still cooking. The cheese is a thick slice of provolone, and it must be cooked quickly over high heat.

### Ingredients:

* 250 g provolone, in a single slice 2 cm thick
* 1 tsp dried oregano
* 1/2 tsp chilli flakes
* 1 tbsp (15 ml) olive oil
* 4 thick slices crusty bread
* 1 tbsp (15 g) honey, optional

### Instructions:

1. Heat the oven to 220 °C. Put a small cast-iron pan or ovenproof dish over high heat and brush with the oil.
2. Put the cheese in the hot pan and cook for 2–3 minutes, until the underside forms a golden crust.
3. Scatter over the oregano and chilli flakes and bake for 5 minutes, until it is soft and bubbling in the centre.
4. Toast the bread for 2 minutes under the grill, turning once.
5. Serve straight from the pan, with the bread to scoop and a drizzle of honey if you like.

### Tips:

* Use provolone, not mozzarella, which melts to a stringy mass.
* Eat within 5 minutes, as it sets as it cools.
* Serve on a board with a spoon, as it is soft.`,
  },
  {
    title: "Jamaican Patties",
    slug: "jamaican-patties",
    description:
      "Flaky turmeric-yellow pastry turnovers filled with spiced beef, thyme and scotch bonnet.",
    difficulty: "medium",
    time: 130,
    servings: 8,
    cuisines: ["jamaican"],
    categories: ["pies", "mince", "snacks"],
    content: `Jamaican patties get their yellow colour from turmeric in the pastry. The beef filling is spiced with curry powder, thyme and scotch bonnet. This makes 8 patties.

### Ingredients:

**For the pastry:**

* 400 g plain flour
* 1 tsp (5 g) salt
* 1 tbsp curry powder
* 1 tsp ground turmeric
* 200 g cold butter, cubed
* 120 ml iced water

**For the filling:**

* 1 tbsp (15 ml) neutral oil
* 1 onion, finely chopped
* 2 garlic cloves, finely chopped
* 1/2 scotch bonnet pepper, deseeded and finely chopped
* 500 g beef mince
* 1 tbsp curry powder
* 1 tsp dried thyme
* 1 tsp (5 g) salt
* 150 ml water
* 40 g dry breadcrumbs

**To finish:**

* 1 egg, beaten

### Instructions:

1. Mix the flour, salt, curry powder and turmeric. Rub in the butter until it looks like coarse crumbs with some pea-sized pieces. Stir in the iced water to form a dough. Wrap and chill for 30 minutes.
2. Heat the oil and fry the onion for 5 minutes. Add the garlic and scotch bonnet for 1 minute.
3. Add the mince and cook for 8 minutes, breaking it up, until browned and cooked through at 71 °C. Stir in the curry powder, thyme, salt and water and simmer for 10 minutes, until nearly dry.
4. Stir in the breadcrumbs and cool the filling completely.
5. Heat the oven to 200 °C. Roll out the dough to 3 mm thick and cut eight 15 cm circles, re-rolling the offcuts.
6. Put 3 tbsp of filling on one half of each circle, brush the edge with egg and fold over. Press and crimp with a fork.
7. Put on a lined tray, brush with egg and prick the tops once. Bake for 25–30 minutes, until golden.

### Tips:

* Keep the butter cold for a flaky crust. Chill again if the dough gets soft.
* Wear gloves when handling scotch bonnet, and wash your hands after.
* Let them cool for 10 minutes before eating, as the filling stays very hot.
* Freeze unbaked patties for up to 1 month and bake from frozen for 35 minutes.`,
  },
  {
    title: "Ackee and Saltfish",
    slug: "ackee-and-saltfish",
    description:
      "Jamaica's national dish: salt cod sautéed with ackee, onion, tomato, thyme and scotch bonnet.",
    difficulty: "medium",
    time: 1500,
    servings: 4,
    cuisines: ["jamaican"],
    categories: ["breakfast", "seafood"],
    content: `Ackee is the national fruit of Jamaica, and cooked it scrambles like soft egg. Use tinned ackee. Unripe fresh ackee is poisonous. The salt cod needs 24 hours of soaking, so start the day before. The dish is usually served with fried dumplings or boiled green banana.

### Ingredients:

* 300 g salt cod
* 540 g tin ackee, drained
* 3 tbsp (45 ml) neutral oil
* 1 onion, sliced
* 2 spring onions, sliced
* 2 garlic cloves, chopped
* 1/2 scotch bonnet pepper, deseeded and finely chopped
* 3 sprigs fresh thyme
* 1 red pepper, diced
* 2 tomatoes, diced
* 1/2 tsp ground black pepper

### Instructions:

1. Soak the salt cod in cold water for 24 hours in the fridge, changing the water 4 times.
2. Cover with fresh water, bring to the boil and simmer for 15 minutes. Drain, remove the skin and bones, and flake.
3. Heat the oil in a large frying pan over medium heat. Fry the onion, spring onions and red pepper for 5 minutes, until soft.
4. Add the garlic, scotch bonnet and thyme for 1 minute, then the tomatoes for 3 minutes.
5. Stir in the saltfish and black pepper and cook for 3 minutes.
6. Fold in the ackee very gently and cook for 3–4 minutes, until heated through. Remove the thyme stalks. Do not add salt until you taste it.

### Tips:

* Fold the ackee rather than stirring, or it breaks into mush.
* Taste the cod after soaking. If still very salty, soak it longer.
* Wash your hands after handling scotch bonnet.`,
  },
  {
    title: "Festival",
    slug: "festival",
    description:
      "Jamaican sweet fried dumplings made with flour and cornmeal, crisp outside and soft inside, eaten with jerk or fish.",
    difficulty: "easy",
    time: 60,
    servings: 5,
    cuisines: ["jamaican"],
    categories: ["bread", "sides", "vegetarian"],
    content: `Festival is a long, slightly sweet fried dumpling that Jamaicans eat with jerk chicken and escovitch fish. Fine cornmeal gives it a crisp edge. This makes 10.

### Ingredients:

* 250 g plain flour
* 100 g fine yellow cornmeal
* 2 tbsp (25 g) caster sugar
* 1 tsp baking powder
* 1/2 tsp (3 g) salt
* 1/2 tsp ground nutmeg
* 1 tsp vanilla extract
* 180 ml whole milk
* 1 litre neutral oil, for deep-frying

### Instructions:

1. Mix the flour, cornmeal, sugar, baking powder, salt and nutmeg.
2. Stir in the vanilla and milk and knead for 3 minutes, until a smooth, soft dough forms. Add a splash more milk if it is dry.
3. Cover and rest for 30 minutes.
4. Divide into 10 pieces of about 55 g and roll each into a 12 cm sausage with tapered ends.
5. Heat the oil in a deep, heavy pan, no more than half full, to 170 °C.
6. Fry 3–4 at a time for 4–5 minutes, turning, until deep golden. Drain on kitchen paper.

### Tips:

* Keep the oil at 170 °C. If hotter, the outside burns before the middle cooks.
* Eat them warm. They go soft after a few hours.
* The sugar is mild. Add 1 tbsp more for a sweeter festival.`,
  },
  {
    title: "Escovitch Fish",
    slug: "escovitch-fish",
    description:
      "Jamaican fried fish topped with a hot pickle of vinegar, onion, carrot, scotch bonnet and allspice.",
    difficulty: "medium",
    time: 70,
    servings: 4,
    cuisines: ["jamaican"],
    categories: ["seafood", "dinner"],
    content: `Escovitch comes from the Spanish escabeche, in which fried fish is preserved in a vinegar pickle. In Jamaica it is a Good Friday and Sunday dish, served with festival or bammy.

### Ingredients:

**For the fish:**

* 4 snapper or sea bream fillets (about 180 g each), skin on
* 1 tsp (5 g) salt
* 1 tsp ground black pepper
* 3 tbsp plain flour
* 150 ml neutral oil, for frying

**For the pickle:**

* 150 ml white vinegar
* 100 ml water
* 1 onion, thinly sliced
* 1 carrot, cut into thin matchsticks
* 1/2 scotch bonnet pepper, thinly sliced
* 8 allspice berries
* 1 tsp (5 g) sugar
* 1/2 tsp (3 g) salt

### Instructions:

1. Pat the fish dry and rub with the salt and pepper. Dust with the flour.
2. Simmer the vinegar, water, allspice, sugar and salt for 5 minutes. Add the onion, carrot and scotch bonnet and simmer for 3 minutes, until just softened. Keep warm.
3. Heat the oil in a wide frying pan over medium-high heat.
4. Fry the fillets skin-side down for 4 minutes, until crisp, then turn and cook for 2–3 minutes, until the flesh is opaque and flakes easily. Drain on kitchen paper.
5. Put the fish on a platter and spoon the hot pickle and liquid over. Leave for 30 minutes before serving.

### Tips:

* Pat the fish very dry so the skin crisps.
* The pickle keeps in the fridge for 5 days.
* Wear gloves when slicing scotch bonnet.`,
  },
  {
    title: "Jamaican Rum Cake",
    slug: "jamaican-rum-cake",
    description:
      "Dense, moist cake with rum-soaked dried fruit and warming spice, soaked with a buttery rum glaze while hot.",
    difficulty: "medium",
    time: 190,
    servings: 12,
    cuisines: ["jamaican"],
    categories: ["cakes", "desserts"],
    content: `Jamaican rum cake descends from the Christmas black cake, itself a relative of British plum pudding. This simpler version soaks the dried fruit in dark rum and the finished cake in a rum glaze. Contains alcohol. It fills a 20 cm round tin.

### Ingredients:

**For the fruit:**

* 200 g mixed dried fruit (raisins, currants, chopped prunes)
* 100 ml dark rum

**For the cake:**

* 225 g butter, softened, plus more for the tin
* 225 g dark brown sugar
* 4 eggs
* 225 g plain flour
* 1 1/2 tsp baking powder
* 1 tsp mixed spice
* 1 tsp vanilla extract
* zest of 1 orange
* 3 tbsp (45 ml) milk

**For the glaze:**

* 50 g butter
* 50 g dark brown sugar
* 50 ml water
* 60 ml dark rum

### Instructions:

1. Warm the dried fruit and 100 ml of rum in a small pan for 2 minutes. Cover and leave for 1 hour.
2. Heat the oven to 160 °C. Grease and line a 20 cm round tin, 8 cm deep.
3. Beat the butter and sugar for 3–4 minutes, until pale and fluffy. Beat in the eggs one at a time, adding a spoonful of the flour with each.
4. Fold in the remaining flour, baking powder and spice, then the vanilla, zest, milk and the soaked fruit with any rum left.
5. Spoon into the tin and level. Bake for 1 hour 10 minutes, until a skewer comes out clean. Cover with foil after 45 minutes if browning too fast.
6. Boil the glaze ingredients for 3 minutes. Prick the hot cake all over with a skewer and spoon over the glaze slowly.
7. Cool in the tin for 30 minutes, then turn out.

### Tips:

* It keeps well wrapped for 5 days and tastes better on day 2.
* For a version without alcohol, use orange juice for the soak and glaze.
* Pour the glaze in stages so it soaks in.`,
  },
  {
    title: "Chicken Yassa",
    slug: "chicken-yassa",
    description:
      "Senegalese chicken marinated in lemon, mustard and a lot of onion, then browned and simmered until the onions turn sweet.",
    difficulty: "medium",
    time: 320,
    servings: 6,
    cuisines: ["west-african"],
    categories: ["chicken", "dinner", "rice"],
    content: `Yassa comes from the Casamance region of Senegal. It is cooked with about as much onion as chicken. Marinate it for at least 4 hours.

### Ingredients:

**For the chicken:**

* 1.2 kg bone-in chicken thighs
* 5 large onions (about 900 g), sliced
* juice of 4 lemons (about 120 ml)
* 3 tbsp (45 g) Dijon mustard
* 4 garlic cloves, crushed
* 4 tbsp (60 ml) neutral oil
* 1/2 scotch bonnet pepper, deseeded and chopped
* 1 1/2 tsp (8 g) salt
* 1/2 tsp ground black pepper
* 100 g green olives
* 150 ml water

**To serve:**

* 300 g long-grain rice
* 450 ml water

### Instructions:

1. Mix the onions with the lemon juice, mustard, garlic, 2 tbsp of the oil, scotch bonnet, salt and pepper. Add the chicken and turn to coat. Cover and marinate in the fridge for 4 hours.
2. Lift the chicken from the marinade, scraping the onions back into the bowl. Pat the chicken dry.
3. Heat the remaining oil in a wide pot. Brown the chicken for 4–5 minutes per side. Remove.
4. Add the onions and marinade and cook over medium heat for 10 minutes, until softened.
5. Return the chicken with the water and olives. Cover and simmer gently for 35–40 minutes, until the chicken reaches 74 °C at the thickest point and the onions are very soft. Uncover for the last 10 minutes if the sauce is thin.
6. Meanwhile, rinse the rice and cook it with the 450 ml water, covered, for 12 minutes on low heat, then rest for 10 minutes.
7. Serve the chicken and onions over the rice.

### Tips:

* Pat the chicken dry before browning, since wet chicken will not colour.
* Taste the sauce at the end and add salt only if needed. The olives are salty.
* Wash your hands after handling the scotch bonnet.`,
  },
  {
    title: "Mafé",
    slug: "mafe",
    description:
      "West African peanut stew of beef, sweet potato, carrot and cabbage in a tomato and peanut sauce.",
    difficulty: "easy",
    time: 130,
    servings: 6,
    cuisines: ["west-african"],
    categories: ["stews", "beef", "dinner"],
    content: `Mafé is a peanut stew eaten in Senegal, Mali and The Gambia, usually served over rice. Use smooth peanut butter with no added sugar. The stew thickens as it simmers.

### Ingredients:

* 600 g beef stewing steak, cut into 3 cm cubes
* 2 tbsp (30 ml) neutral oil
* 1 onion, chopped
* 3 garlic cloves, chopped
* 2 tbsp (30 g) tomato purée
* 400 g tin chopped tomatoes
* 120 g smooth peanut butter, unsweetened
* 800 ml hot water
* 1 whole scotch bonnet pepper
* 400 g sweet potato, cut into 3 cm chunks
* 200 g carrots, cut into 3 cm chunks
* 200 g white cabbage, cut into wedges
* 1 1/2 tsp (8 g) salt

### Instructions:

1. Heat the oil in a large pot over medium-high heat. Brown the beef in two batches for 5 minutes each. Remove.
2. Cook the onion for 5 minutes, then the garlic and tomato purée for 2 minutes.
3. Add the tomatoes and cook for 5 minutes.
4. Mix the peanut butter with 200 ml of the hot water until smooth, then stir it into the pot with the rest of the water, the beef, the whole scotch bonnet and the salt.
5. Cover and simmer gently for 1 hour, stirring now and then, until the beef is nearly tender.
6. Add the sweet potato and carrots and simmer for 15 minutes. Add the cabbage and cook for 15 minutes, until all are tender.
7. Remove the scotch bonnet. Taste and adjust the salt.

### Tips:

* Keep the scotch bonnet whole for flavour with mild heat. Burst it for a hotter stew.
* Stir often, since peanut butter sticks to the base.
* Serve with rice.`,
  },
  {
    title: "Suya",
    slug: "suya",
    description:
      "Nigerian grilled beef skewers coated in a dry rub of ground peanuts, paprika, ginger and cayenne.",
    difficulty: "easy",
    time: 180,
    servings: 4,
    cuisines: ["west-african"],
    categories: ["grill-and-barbecue", "beef", "snacks"],
    content: `Suya is a street food from northern Nigeria, associated with the Hausa. The beef is sliced thin, coated in yaji (a peanut spice mix) and grilled until charred at the edges. It is served with raw onion and tomato.

### Ingredients:

**For the yaji spice mix:**

* 60 g roasted unsalted peanuts, finely ground
* 2 tbsp (14 g) sweet paprika
* 1 tbsp ground ginger
* 1 tbsp garlic powder
* 1 tbsp onion powder
* 1 tsp cayenne pepper
* 1 tsp (5 g) salt

**For the skewers:**

* 600 g beef sirloin, sliced 5 mm thick
* 3 tbsp (45 ml) neutral oil
* 1 red onion, sliced into rings
* 2 tomatoes, sliced

### Instructions:

1. Mix all the yaji ingredients.
2. Toss the beef with the oil and two-thirds of the yaji. Cover and marinate in the fridge for 2 hours.
3. Soak 8 wooden skewers in water for 30 minutes.
4. Thread the beef onto the skewers in folds.
5. Heat a barbecue or griddle pan until very hot. Grill the skewers for 2–3 minutes per side, until charred and cooked through.
6. Sprinkle with the remaining yaji and serve with the onion and tomato.

### Tips:

* Slice the beef across the grain. Freezing it for 30 minutes first makes slicing easier.
* Do not overcook, since thin slices dry out quickly.
* Whole peanuts can be ground in a spice grinder, but stop before they turn to paste.`,
  },
  {
    title: "Akara",
    slug: "akara",
    description:
      "West African black-eyed pea fritters: skinned beans whipped with onion and chilli, then deep-fried until crisp.",
    difficulty: "medium",
    time: 270,
    servings: 6,
    cuisines: ["west-african"],
    categories: ["snacks", "beans-and-lentils", "vegetarian"],
    content: `Akara is a Yoruba breakfast and street food from Nigeria, also eaten in Ghana, Benin and Brazil as acarajé. The skins must be removed, and the batter whipped to make the fritters light. This makes about 20.

### Ingredients:

* 250 g dried black-eyed peas
* 1 small onion, roughly chopped
* 1/2 scotch bonnet pepper, deseeded
* 1 tsp (5 g) salt
* 100 ml cold water
* 1 litre neutral oil, for deep-frying

### Instructions:

1. Soak the peas in plenty of cold water for 4 hours.
2. Rub the peas between your hands under water so the skins float off. Skim them away and repeat 2–3 times. Drain.
3. Blend the peas with the onion, scotch bonnet, salt and water to a thick, fairly smooth paste.
4. Beat the batter with a whisk or wooden spoon for 3–4 minutes, until it looks lighter and fluffy.
5. Heat the oil in a deep, heavy pan, no more than half full, to 180 °C.
6. Drop in heaped tablespoons of batter, 5–6 at a time, and fry for 3–4 minutes, turning, until deep golden and crisp. Drain on kitchen paper.

### Tips:

* Add water a tablespoon at a time. The batter should drop from the spoon without running.
* Fry one test fritter first to check the salt.
* Serve hot with pap or bread.`,
  },
  {
    title: "Red Red",
    slug: "red-red",
    description:
      "Ghanaian black-eyed pea stew cooked in a tomato and palm oil sauce, served with fried ripe plantain.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["west-african"],
    categories: ["stews", "beans-and-lentils", "vegetarian", "dinner"],
    content: `Red red gets its name from the red palm oil and the tomato sauce it is cooked in. It is a staple in Ghana. Palm oil is sold in African shops. If you cannot find it, use neutral oil with a teaspoon of paprika.

### Ingredients:

**For the stew:**

* 3 x 400 g tins black-eyed peas, drained and rinsed
* 4 tbsp (60 ml) red palm oil
* 2 onions, chopped
* 3 garlic cloves, chopped
* 1 tbsp grated fresh ginger
* 400 g tin chopped tomatoes
* 2 tbsp (30 g) tomato purée
* 1/2 scotch bonnet pepper, finely chopped
* 300 ml water
* 1 tsp (5 g) salt

**For the plantain:**

* 3 very ripe plantains, with mostly black skins
* 4 tbsp (60 ml) neutral oil

### Instructions:

1. Heat the palm oil in a large pot over medium heat. Cook the onions for 8 minutes, until soft.
2. Add the garlic and ginger for 1 minute, then the tomatoes, purée and scotch bonnet. Cook for 8 minutes, until thickened.
3. Add the peas, water and salt. Simmer for 15 minutes, until thick, mashing a few peas against the side.
4. Peel the plantains and cut into 1.5 cm slices on the diagonal. Fry in the neutral oil over medium heat for 2–3 minutes per side, until deep golden. Drain.
5. Serve the stew with the plantain.

### Tips:

* Use plantains that are almost black. Yellow ones stay starchy.
* Do not skip the tomato cooking time, as raw tomato tastes sharp.
* Wash your hands after handling scotch bonnet.`,
  },
  {
    title: "Pelmeni",
    slug: "pelmeni",
    description:
      "Small Russian dumplings of thin egg dough around spiced pork and beef, boiled and served with butter, sour cream and dill.",
    difficulty: "hard",
    time: 100,
    servings: 4,
    cuisines: ["russian"],
    categories: ["dumplings", "mince", "dinner"],
    content: `Pelmeni are smaller and thinner than most dumplings, and the filling is raw meat that cooks inside the dough in the boiling water. They freeze well, so it is worth making a double batch.

### Ingredients:

**For the dough:**

* 300 g plain flour, plus extra for dusting
* 1 large egg
* 120 ml cold water
* 1/2 tsp (3 g) salt

**For the filling:**

* 250 g minced pork
* 150 g minced beef
* 1 small onion, finely grated
* 3 tbsp (45 ml) cold water
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper

**To serve:**

* 40 g butter, melted
* 150 g sour cream
* 2 tbsp chopped fresh dill

### Instructions:

1. Mix the flour and salt, add the egg and water and knead for 8–10 minutes into a firm, smooth dough. Wrap and rest for 30 minutes.
2. Mix the pork, beef, onion, water, salt and pepper for the filling and beat it with your hand for 2 minutes until sticky. Keep it cold.
3. Roll the dough out thinly, about 1.5 mm, on a floured surface. Cut out 5 cm circles with a cutter or a glass, re-rolling the offcuts.
4. Put 1 level teaspoon of filling on each circle, fold it over into a half-moon and pinch the edge shut. Pull the two corners together and pinch them to make a little hat. Keep the finished ones on a floured tray, not touching.
5. Bring a large pan of water to the boil with 1 tablespoon of salt. Add about a third of the pelmeni, stir once and simmer gently. Cook for 5–6 minutes after they float to the top; frozen ones need 8–10 minutes. The filling must reach 71 °C.
6. Lift out with a slotted spoon, toss with melted butter and serve with sour cream and dill.

### Tips:

* To freeze, set the tray in the freezer for 1 hour until hard, then bag them. Cook straight from frozen.
* Keep the dough you are not using under a bowl so it does not dry out.
* A splash of vinegar or a little mustard on the side is a common addition.`,
  },
  {
    title: "Syrniki",
    slug: "syrniki",
    description:
      "Russian curd cheese fritters, golden outside and soft inside, served with sour cream and jam for breakfast.",
    difficulty: "easy",
    time: 30,
    servings: 4,
    cuisines: ["russian"],
    categories: ["pancakes", "breakfast", "vegetarian"],
    content: `Syrniki are made from tvorog, a dry curd cheese, and very little flour. The cheese must be dry, or the mixture will be too wet to shape. Quark drained in a sieve works if you cannot find tvorog.

### Ingredients:

* 500 g tvorog or full-fat quark, well drained
* 1 large egg
* 2 tbsp (25 g) sugar
* 1/4 tsp salt
* 1/2 tsp vanilla extract
* 4 tbsp (40 g) plain flour, plus 30 g for coating
* 3 tbsp (45 ml) neutral oil for frying
* 150 g sour cream, to serve
* 100 g raspberry or cherry jam, to serve

### Instructions:

1. Press the cheese through a sieve into a bowl to break up lumps. If it looks wet, drain it for 30 minutes first.
2. Stir in the egg, sugar, salt, vanilla and 40 g flour until you have a soft, thick dough.
3. Spread the 30 g flour on a plate. With floured hands, shape about 12 patties, each 6 cm across and 2 cm thick, and coat them lightly.
4. Heat the oil in a large non-stick frying pan over medium-low heat. Fry the syrniki in two batches for 3–4 minutes per side, until deep golden.
5. Drain on kitchen paper and serve warm with sour cream and jam.

### Tips:

* Keep the heat moderate: high heat browns the outside before the middle sets.
* Do not add more flour than needed. More flour makes them heavy.
* A handful of raisins or a little lemon zest in the mixture is a good variation.`,
  },
  {
    title: "Solyanka",
    slug: "solyanka",
    description:
      "A sour, salty Russian soup of mixed smoked meats and sausage, pickled cucumbers, olives and capers, finished with lemon and sour cream.",
    difficulty: "medium",
    time: 45,
    servings: 4,
    cuisines: ["russian"],
    categories: ["soups", "sausages"],
    content: `Solyanka is built on contrast: smoky meat, sharp pickles and brine, and a squeeze of lemon. Because the sausage, olives and pickles are all salty, taste before adding any salt.

### Ingredients:

* 1 tbsp (15 ml) neutral oil
* 1 onion, finely chopped
* 2 tbsp (30 g) tomato purée
* 1.2 litres beef stock
* 200 g smoked sausage, sliced
* 150 g cooked ham, cut into strips
* 150 g cooked beef, cut into strips
* 2 pickled cucumbers, diced (about 150 g)
* 100 ml pickling brine from the jar
* 80 g pitted green olives, halved
* 1 tbsp (10 g) capers
* 1 bay leaf
* 4 tbsp sour cream, to serve
* 4 lemon slices, to serve
* 2 tbsp chopped fresh dill, to serve

### Instructions:

1. Heat the oil in a large pan and soften the onion for 5 minutes. Add the tomato purée and cook for 2 minutes.
2. Add the sausage and cook for 3 minutes until it starts to colour.
3. Pour in the stock, add the bay leaf and bring to the boil. Simmer for 10 minutes.
4. Add the ham, beef, cucumbers, brine, olives and capers. Simmer for 10 minutes more.
5. Taste, adding a little more brine for sourness or salt if needed. Remove the bay leaf.
6. Ladle into bowls and top each with sour cream, a lemon slice and dill.

### Tips:

* Use whatever smoked and cooked meats you have, up to about 500 g in total.
* The soup tastes better the next day. Reheat gently.
* Add the lemon at the table: it turns bitter if simmered.`,
  },
  {
    title: "Olivier Salad",
    slug: "olivier-salad",
    description:
      "Russian potato salad with diced ham, eggs, pickled cucumber, peas and carrot in mayonnaise, the usual centrepiece of a New Year table.",
    difficulty: "easy",
    time: 105,
    servings: 6,
    cuisines: ["russian"],
    categories: ["salads", "sides"],
    content: `Olivier is a salad of small, even dice: the neater the cutting, the better it looks. Everything must be cold before it meets the mayonnaise.

### Ingredients:

* 400 g waxy potatoes, unpeeled
* 2 carrots (about 150 g), unpeeled
* 4 large eggs
* 200 g cooked ham, finely diced
* 150 g pickled cucumbers, finely diced
* 150 g tinned or frozen peas, drained or thawed
* 3 spring onions, thinly sliced
* 150 g mayonnaise
* 1/2 tsp salt
* 1/4 tsp ground black pepper
* 1 tbsp chopped fresh dill

### Instructions:

1. Put the potatoes and carrots in a pan of cold salted water. Bring to the boil and simmer for 20–25 minutes, until a knife slides in easily. Drain.
2. Boil the eggs separately for 10 minutes, then cool them in cold water.
3. Chill the potatoes and carrots for at least 30 minutes, then peel and cut into 7 mm dice. Peel and dice the eggs the same way.
4. Combine the potatoes, carrots, eggs, ham, cucumbers, peas and spring onions in a large bowl.
5. Add the mayonnaise, salt, pepper and dill and fold gently until just coated.
6. Chill for at least 30 minutes before serving.

### Tips:

* Cook the vegetables in their skins so they stay firm and do not take up water.
* Pat the pickled cucumber dry so the salad does not turn watery.
* Eat within 2 days and keep it refrigerated.`,
  },
  {
    title: "Pirozhki",
    slug: "pirozhki",
    description:
      "Soft baked Russian buns filled with cabbage and boiled egg, glazed and golden, for lunch or a snack.",
    difficulty: "medium",
    time: 155,
    servings: 6,
    cuisines: ["russian"],
    categories: ["pies", "bread", "snacks", "vegetarian"],
    content: `Pirozhki can be fried or baked; baking gives a lighter, less greasy bun. Cabbage and egg is one of the most common fillings, and the cabbage must be cooked until dry so the dough stays crisp underneath.

### Ingredients:

**For the dough:**

* 500 g plain flour
* 7 g sachet fast-action dried yeast
* 50 g sugar
* 1 tsp (6 g) salt
* 250 ml warm milk
* 1 large egg
* 60 g butter, melted

**For the filling:**

* 2 tbsp (30 ml) neutral oil
* 1 onion, finely chopped
* 400 g white cabbage, finely shredded
* 3 hard-boiled eggs, chopped
* 1/2 tsp salt
* 1/4 tsp ground black pepper
* 2 tbsp chopped fresh dill

**To finish:**

* 1 egg yolk beaten with 1 tbsp (15 ml) milk

### Instructions:

1. Mix the flour, yeast, sugar and salt. Add the milk, egg and butter and knead for 10 minutes into a soft, slightly sticky dough. Cover and leave for 1 hour, until doubled.
2. For the filling, soften the onion in the oil for 5 minutes. Add the cabbage, salt and pepper and cook for 15 minutes over medium heat, stirring, until soft and dry. Cool, then stir in the eggs and dill.
3. Heat the oven to 200 °C and line two trays with baking paper.
4. Divide the dough into 12 pieces. Flatten each to a 10 cm circle, put 2 tablespoons of filling in the middle, pinch the edges together and place seam-side down on the trays.
5. Cover and leave for 20 minutes. Brush with the yolk glaze.
6. Bake for 18–20 minutes, until deep golden. Cool slightly on a rack.

### Tips:

* Cool the filling fully before using or it will melt the dough.
* Brush the warm buns with a little melted butter for a softer crust.
* Rice and egg, or mashed potato and onion, are other common fillings.`,
  },
  {
    title: "Palacsinta",
    slug: "palacsinta",
    description:
      "Thin Hungarian pancakes rolled with apricot jam or ground walnuts and dusted with icing sugar.",
    difficulty: "easy",
    time: 60,
    servings: 4,
    cuisines: ["hungarian"],
    categories: ["pancakes", "desserts", "vegetarian"],
    content: `Hungarian palacsinta are thin and slightly stretchy, closer to crêpes than to thick American pancakes. A splash of sparkling water in the batter makes them lighter and more tender.

### Ingredients:

**For the pancakes:**

* 250 g plain flour
* 2 large eggs
* 500 ml milk
* 100 ml sparkling water
* 1 tbsp (12 g) sugar
* 1/4 tsp salt
* 2 tbsp (30 ml) neutral oil, plus extra for the pan

**For the filling:**

* 150 g apricot jam
* 100 g ground walnuts mixed with 50 g sugar (optional, for the walnut version)

**To serve:**

* 2 tbsp icing sugar

### Instructions:

1. Whisk the flour, sugar and salt with the eggs and half the milk until smooth. Whisk in the rest of the milk, the sparkling water and the oil. Rest for 30 minutes.
2. Heat a 22 cm non-stick frying pan over medium heat and brush with oil.
3. Pour in about 60 ml batter, tilt the pan to cover the base and cook for 1 minute until the edge lifts. Flip and cook for 30 seconds.
4. Stack the pancakes on a plate as you go, brushing the pan with oil only when needed. You should get about 12.
5. Spread each pancake with jam, or sprinkle with the walnut and sugar mix. Roll or fold in quarters.
6. Dust with icing sugar and serve warm.

### Tips:

* The first pancake is often a test: adjust the heat or thin the batter with a spoonful of milk.
* Stacked pancakes keep in a covered dish in a warm oven at 100 °C.
* Warm the jam briefly so it spreads without tearing the pancake.`,
  },
  {
    title: "Lecsó",
    slug: "lecso",
    description:
      "Hungarian stew of peppers, tomatoes and onions with paprika and smoked sausage, served with fresh bread.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["hungarian"],
    categories: ["stews", "sausages", "dinner"],
    content: `Lecsó is a summer dish, best when peppers and tomatoes are in season. Traditionally the pale yellow Hungarian peppers are used; ordinary yellow or green peppers also work. Add the paprika off the heat, because it turns bitter if it scorches.

### Ingredients:

* 2 tbsp (30 ml) sunflower oil
* 2 onions, sliced
* 600 g yellow or green peppers, cored and cut into strips
* 500 g ripe tomatoes, chopped
* 200 g smoked sausage, sliced 5 mm thick
* 2 tsp (5 g) sweet paprika
* 1 tsp (6 g) salt
* 1 pinch sugar
* 4 slices fresh bread, to serve

### Instructions:

1. Heat the oil in a wide pan over medium heat and soften the onions for 8 minutes without browning.
2. Take the pan off the heat, stir in the paprika for 10 seconds, then add the peppers and put it back on the heat.
3. Cook the peppers for 10 minutes, stirring now and then.
4. Add the tomatoes, salt and sugar. Cover and simmer for 15 minutes, until the peppers are soft.
5. Stir in the sausage and cook uncovered for 5 minutes until it is hot and the sauce has thickened a little.
6. Taste for salt and serve with the bread.

### Tips:

* Peel the tomatoes if you like: score a cross, pour boiling water over for 30 seconds, then slip off the skins.
* Stir in 3 lightly beaten eggs at the end for a more filling dish.
* It keeps for 4 days in the fridge and reheats well.`,
  },
  {
    title: "Halászlé",
    slug: "halaszle",
    description:
      "Hungarian fisherman's soup of carp and onions in a deep red paprika broth, made hot or mild to taste.",
    difficulty: "medium",
    time: 60,
    servings: 4,
    cuisines: ["hungarian"],
    categories: ["soups", "seafood", "dinner"],
    content: `Halászlé is cooked in a river-fishing style: onions boil down to make the base, sweet paprika gives it colour, and the fish goes in whole pieces. Carp is traditional, and some versions mix in catfish or pike. Ask the fishmonger to scale, gut and cut it into steaks.

### Ingredients:

* 1.2 kg carp or other freshwater fish, cut into steaks and fish head included
* 3 onions (about 400 g), roughly chopped
* 1.2 litres water
* 1 green pepper, sliced
* 1 tomato, chopped
* 2 1/2 tbsp (20 g) sweet paprika
* 1 tsp hot paprika or 1 small hot chilli, chopped (optional)
* 2 tsp (10 g) salt

### Instructions:

1. Put the onions, water, pepper, tomato and salt in a wide pot. Boil for 20 minutes, until the onions are very soft.
2. Add the fish head and any trimmings and simmer for 10 minutes. Lift them out and pull off any meat; discard the bones.
3. Stir in both paprikas and the picked meat.
4. Add the fish steaks, bring back to a very gentle simmer and cook for 12–15 minutes, until the flesh is opaque and flakes. The thickest part should reach 63 °C.
5. Do not stir: shake the pot gently so the fish stays whole.
6. Taste for salt and serve hot in deep bowls.

### Tips:

* Warn guests about small bones, as carp has many.
* Keep the broth below a rolling boil or the fish will break apart.
* Fresh bread and a little soured cream on the side suit it well.`,
  },
  {
    title: "Dobos Torte",
    slug: "dobos-torte",
    description:
      "Hungarian cake of six thin sponge layers filled with chocolate buttercream and topped with a hard caramel glaze.",
    difficulty: "hard",
    time: 270,
    servings: 10,
    cuisines: ["hungarian"],
    categories: ["cakes", "desserts", "vegetarian"],
    content: `The Dobos torte was first shown in Budapest in 1885, and the glossy caramel top is what sets it apart. The thin layers are baked one or two at a time, so plan on an afternoon.

### Ingredients:

**For the sponge:**

* 6 large eggs, separated
* 150 g caster sugar
* 150 g plain flour, sifted
* 1 tsp vanilla extract
* 1 pinch salt

**For the chocolate buttercream:**

* 4 egg yolks
* 100 g caster sugar
* 100 ml milk
* 200 g dark chocolate, melted and cooled
* 250 g soft unsalted butter

**For the caramel top:**

* 150 g caster sugar
* 1 tsp lemon juice
* 1 tsp neutral oil, for the knife

### Instructions:

1. Draw six 20 cm circles on sheets of baking paper, turn the paper over and heat the oven to 200 °C.
2. Beat the yolks with half the sugar and the vanilla for 5 minutes until pale. In a clean bowl whisk the whites with the salt to soft peaks, adding the rest of the sugar until stiff and glossy. Fold the whites and flour into the yolks.
3. Spread a sixth of the batter thinly within a circle. Bake for 5–6 minutes until pale gold. Slide off the paper to cool and repeat for the other layers.
4. For the buttercream, whisk the yolks and sugar in a pan, add the milk and stir over low heat for 6–8 minutes until it coats the spoon and reaches 82 °C. Strain, cool to room temperature, then beat in the chocolate.
5. Beat in the butter a spoonful at a time until fluffy.
6. Pick the neatest layer for the top. Sandwich the remaining five with buttercream and coat the sides with the rest. Chill for 30 minutes.
7. Melt the sugar with the lemon juice in a pan until amber. Pour it quickly over the reserved top layer lying on baking paper, spread with an oiled knife and mark 10 portions before it sets. Set it on the cake.
8. Chill for 3 hours before slicing.

### Tips:

* Wet the knife with hot water to cut the caramel cleanly.
* Work quickly with the caramel: it hardens in about 1 minute.
* Keep the cake in the fridge and eat within 4 days.`,
  },
  {
    title: "Körözött",
    slug: "korozott",
    description:
      "A Hungarian paprika-spiced curd cheese spread with butter, onion and caraway, eaten on rye bread.",
    difficulty: "easy",
    time: 75,
    servings: 6,
    cuisines: ["hungarian"],
    categories: ["dips-and-sauces", "appetisers", "vegetarian"],
    content: `Körözött is an everyday spread that is orange from paprika and sharp from raw onion. Traditionally it uses sheep's milk cheese; quark makes a milder, easier version.

### Ingredients:

* 250 g quark or soft sheep's cheese
* 100 g soft butter
* 1 small onion, very finely chopped
* 1 tbsp (7 g) sweet paprika
* 1 tsp caraway seeds, lightly crushed
* 1 tsp (5 g) Dijon mustard
* 1/2 tsp salt
* 4 slices rye bread, to serve
* 1 red pepper and 4 radishes, sliced, to serve

### Instructions:

1. Mash the quark and butter together with a fork until smooth.
2. Stir in the onion, paprika, caraway, mustard and salt.
3. Taste and adjust the salt, remembering that sheep's cheese is already salty.
4. Chill for at least 1 hour so the flavours blend and it firms up.
5. Spread thickly on the rye bread and serve with the pepper and radishes.

### Tips:

* Soak the chopped onion in cold water for 5 minutes and drain to soften its bite.
* It keeps 4 days in the fridge.
* A spoonful of capers or chopped chives is a common addition.`,
  },
  {
    title: "Currywurst",
    slug: "currywurst",
    description:
      "Berlin street food: grilled sausage sliced and covered in a spiced tomato and curry sauce, with chips.",
    difficulty: "easy",
    time: 35,
    servings: 4,
    cuisines: ["german"],
    categories: ["sausages", "snacks", "dinner"],
    content: `Currywurst is a sliced sausage under a warm tomato sauce spiced with curry powder, sold from kiosks across Germany. The sauce is quick and keeps for a week, so make extra.

### Ingredients:

**For the sauce:**

* 1 tbsp (15 ml) neutral oil
* 1 small onion, finely chopped
* 1 garlic clove, crushed
* 2 tbsp (30 g) tomato purée
* 200 ml passata
* 100 ml water
* 1 tbsp (15 ml) white wine vinegar
* 1 tbsp (15 g) brown sugar
* 2 tsp (4 g) mild curry powder
* 1/2 tsp sweet paprika
* 1 tsp (5 ml) Worcestershire sauce
* 1/4 tsp salt

**For the sausages:**

* 4 pork bratwurst (about 480 g)
* 1 tbsp (15 ml) neutral oil
* 1 tsp (2 g) curry powder, for dusting
* 600 g frozen oven chips

### Instructions:

1. Heat the oven and bake the chips following the pack instructions.
2. Soften the onion in the sauce oil for 5 minutes. Add the garlic and tomato purée and cook for 1 minute.
3. Stir in the passata, water, vinegar, sugar, curry powder, paprika, Worcestershire sauce and salt. Simmer for 15 minutes until thick, then blend smooth if you like.
4. Meanwhile fry the sausages in the oil over medium heat for 12–15 minutes, turning, until browned and the centre reaches 71 °C.
5. Cut the sausages into 2 cm slices and pile onto plates with the chips.
6. Spoon the sauce over and dust with curry powder.

### Tips:

* Use a smooth, mild curry powder; strong blends overwhelm the sauce.
* Add a little more water if the sauce thickens too much as it sits.
* Serve with a bread roll to mop up the sauce.`,
  },
  {
    title: "Flammkuchen",
    slug: "flammkuchen",
    description:
      "Thin crisp Alsatian flatbread topped with crème fraîche, onion and smoked bacon, baked in a very hot oven.",
    difficulty: "easy",
    time: 45,
    servings: 4,
    cuisines: ["german"],
    categories: ["pizza", "dinner"],
    content: `Flammkuchen comes from the Alsace and Baden border region. The dough has no yeast and is rolled paper-thin, so the whole thing cooks in under 10 minutes.

### Ingredients:

**For the dough:**

* 250 g plain flour, plus extra for dusting
* 1/2 tsp (3 g) salt
* 120 ml water
* 2 tbsp (30 ml) olive oil

**For the topping:**

* 200 g crème fraîche
* 1 pinch grated nutmeg
* 1/4 tsp salt
* 1/4 tsp ground black pepper
* 1 onion, very thinly sliced
* 150 g smoked bacon lardons

### Instructions:

1. Mix the flour and salt, add the water and oil and knead for 3 minutes until smooth. Cover and rest for 20 minutes.
2. Heat the oven to its highest setting, at least 240 °C, with two baking trays inside.
3. Stir the crème fraîche with the nutmeg, salt and pepper.
4. Halve the dough and roll each piece into a very thin rectangle about 30 × 20 cm on baking paper.
5. Spread with crème fraîche, leaving a 1 cm border, and scatter with onion and lardons.
6. Slide the paper onto the hot trays and bake for 8–10 minutes, until the edges are blistered and the bacon is crisp. Serve at once.

### Tips:

* Roll as thin as you can: thick dough turns bready instead of crisp.
* For a vegetarian version, replace the bacon with sliced mushrooms and thyme.
* Cut with a pizza wheel and eat while hot.`,
  },
  {
    title: "Vanillekipferl",
    slug: "vanillekipferl",
    description:
      "Crumbly vanilla and almond crescent biscuits, rolled in vanilla sugar while still warm, a Christmas favourite in Germany and Austria.",
    difficulty: "medium",
    time: 120,
    servings: 12,
    cuisines: ["german"],
    categories: ["biscuits-and-cookies", "desserts", "vegetarian"],
    content: `Vanillekipferl are short, fragile biscuits that melt in the mouth. The dough is crumbly and needs to be cold, and the biscuits must be coated while warm so the sugar sticks. This makes about 40.

### Ingredients:

**For the dough:**

* 280 g plain flour
* 100 g ground almonds
* 70 g caster sugar
* 210 g cold butter, cubed
* 1 egg yolk
* 1 vanilla pod, seeds scraped, or 2 tsp vanilla extract
* 1 pinch salt

**For the coating:**

* 60 g icing sugar
* 1 tbsp (12 g) vanilla sugar

### Instructions:

1. Rub the butter into the flour, almonds, sugar, vanilla seeds and salt until crumbly. Add the egg yolk and press into a dough, handling it as little as possible.
2. Wrap and chill for 1 hour.
3. Heat the oven to 180 °C and line two trays with baking paper.
4. Pinch off hazelnut-sized pieces, roll into 6 cm sausages with slightly thinner ends and bend into crescents. Place 2 cm apart.
5. Bake for 10–12 minutes, until the edges are pale gold. The tops should stay pale.
6. Mix the icing sugar and vanilla sugar in a shallow dish. Leave the biscuits for 3 minutes, then roll them carefully in the sugar while still warm. Cool on a rack.

### Tips:

* If the dough warms and cracks, chill it for 15 minutes.
* They are fragile, so lift with a palette knife.
* Keep in a tin for up to 3 weeks.`,
  },
  {
    title: "Rouladen",
    slug: "rouladen",
    description:
      "German beef rolls filled with mustard, bacon, onion and gherkin, then braised in red wine gravy until tender.",
    difficulty: "medium",
    time: 150,
    servings: 4,
    cuisines: ["german"],
    categories: ["beef", "dinner"],
    content: `Rouladen are thin slices of beef rolled around a savoury filling and braised slowly, so the meat turns tender and the braising liquid becomes the gravy. Ask the butcher for four slices of topside cut 5 mm thick.

### Ingredients:

* 4 slices beef topside, 5 mm thick (about 600 g)
* 2 tbsp (30 g) Dijon mustard
* 8 thin rashers streaky bacon (about 80 g)
* 1 large onion, thinly sliced
* 4 small gherkins (about 100 g)
* 1 tsp salt
* 1/2 tsp ground black pepper
* 2 tbsp (30 ml) neutral oil
* 1 carrot, diced (about 100 g)
* 1 tbsp (15 g) tomato purée
* 150 ml red wine
* 400 ml beef stock
* 800 g potatoes, boiled, to serve

### Instructions:

1. Heat the oven to 160 °C.
2. Lay the beef out flat, season with the salt and pepper and spread each slice with mustard. Top with 2 bacon rashers, a quarter of the onion and a gherkin.
3. Roll up from a short side and secure with cocktail sticks or kitchen string.
4. Heat the oil in an ovenproof casserole and brown the rolls on all sides for 6–8 minutes. Remove them.
5. Add the carrot and any remaining onion and cook for 5 minutes. Stir in the tomato purée and wine and boil for 2 minutes.
6. Add the stock and return the rolls. Cover and braise in the oven for 1 hour 30 minutes, turning once, until tender.
7. Lift out the rolls and remove the sticks. Boil the sauce on the hob for 5 minutes to thicken and strain if you want it smooth. Serve over the rolls with the potatoes.

### Tips:

* Pound thicker slices with a rolling pin until they are even.
* Red cabbage is the usual side dish.
* Braised rouladen reheat well and are better the next day.`,
  },
  {
    title: "Adjarian Khachapuri",
    slug: "khachapuri",
    description:
      "Georgian boat-shaped bread filled with melted cheese and finished with an egg yolk and butter, torn and dipped.",
    difficulty: "medium",
    time: 110,
    servings: 2,
    cuisines: ["georgian"],
    categories: ["bread", "breakfast", "vegetarian"],
    content: `This is the boat-shaped khachapuri from Adjara, on the Black Sea coast. You tear the crust and dip it into the melted cheese, egg and butter in the middle. Sulguni is the cheese used in Georgia; mozzarella and feta together give a similar salty, stretchy result.

### Ingredients:

**For the dough:**

* 350 g strong white bread flour, plus extra for dusting
* 7 g sachet fast-action dried yeast
* 1 tsp (5 g) sugar
* 1 tsp (6 g) salt
* 200 ml warm milk
* 2 tbsp (30 ml) neutral oil

**For the filling:**

* 250 g grated low-moisture mozzarella
* 150 g feta, crumbled
* 2 egg yolks
* 30 g butter

### Instructions:

1. Mix the flour, yeast, sugar and salt. Add the milk and oil and knead for 8–10 minutes into a soft, smooth dough. Cover and leave for 1 hour, until doubled.
2. Heat the oven to 230 °C with a baking tray inside. Mix the mozzarella and feta.
3. Halve the dough and roll each piece into an oval about 30 cm long. Roll the long edges inward into thick ropes, pinch the ends together to make a boat shape and press the middle flat.
4. Fill each boat with half the cheese, piling it up.
5. Slide onto the hot tray and bake for 12–15 minutes, until the crust is deep golden and the cheese is bubbling.
6. Make a well in the middle of each, drop in a yolk and half the butter, and bake for 2 minutes more. Stir at the table.

### Tips:

* Raw or lightly cooked egg yolk is not suitable for people who should avoid it. Bake for 5 minutes longer to set it if in doubt.
* Use low-moisture mozzarella, not the kind in brine, or the filling turns watery.
* Eat while hot.`,
  },
  {
    title: "Khinkali",
    slug: "khinkali",
    description:
      "Georgian dumplings with a twisted top, filled with spiced beef and pork and a juicy broth, boiled and eaten with plenty of black pepper.",
    difficulty: "hard",
    time: 100,
    servings: 4,
    cuisines: ["georgian"],
    categories: ["dumplings", "mince", "dinner"],
    content: `Khinkali are filled with raw meat and cold water, which turns to broth as they cook. They are eaten by hand: hold one by the twisted knob, bite a small hole, drink the broth, then eat the rest. The knob is left on the plate.

### Ingredients:

**For the dough:**

* 400 g plain flour, plus extra for dusting
* 200 ml cold water
* 1/2 tsp (3 g) salt

**For the filling:**

* 300 g minced beef
* 200 g minced pork
* 1 onion (about 150 g), very finely grated
* 150 ml cold water
* 1 1/4 tsp (7 g) salt
* 1 tsp ground cumin
* 1 tsp ground black pepper
* 3 tbsp (20 g) chopped fresh coriander

**To serve:**

* Ground black pepper

### Instructions:

1. Knead the flour, water and salt for 10 minutes into a stiff dough. Wrap and rest for 30 minutes.
2. Mix the beef, pork, onion, salt, cumin, pepper and coriander. Add the water a little at a time, beating until the mixture is loose and wet. Keep it cold.
3. Divide the dough into 20 pieces and roll each into a 12 cm circle, thicker in the middle than at the edge.
4. Put 2 tablespoons of filling in the middle. Pleat the edge in small folds all round, turning and pulling each fold toward the centre, then pinch them together at the top into a knob.
5. Bring a very large pan of salted water to a gentle boil. Cook the khinkali in batches for 12 minutes, stirring once to stop them sticking. The filling must reach 71 °C.
6. Lift out with a slotted spoon, drain and serve hot with plenty of black pepper.

### Tips:

* Work with a few circles at a time, keeping the rest under a cloth.
* If a dumpling leaks, the dough was too thin or the pleat was not sealed.
* Uncooked khinkali freeze well on a tray and cook from frozen for 15 minutes.`,
  },
  {
    title: "Kharcho",
    slug: "kharcho",
    description:
      "Georgian beef and rice soup thickened with ground walnuts and flavoured with sour plum, garlic and herbs.",
    difficulty: "medium",
    time: 140,
    servings: 6,
    cuisines: ["georgian"],
    categories: ["soups", "beef", "rice"],
    content: `Kharcho is a thick, tangy soup with walnuts blended in, which give it body and richness. Tkemali, a sour plum sauce, supplies the tang; tomato purée with lemon juice is a fair substitute.

### Ingredients:

* 600 g beef shin or chuck, cut into 3 cm cubes
* 1.5 litres water
* 1 tbsp (15 ml) neutral oil
* 1 large onion (about 200 g), finely chopped
* 3 garlic cloves, crushed
* 2 tbsp (30 g) tomato purée
* 3 tbsp (45 g) tkemali, or 1 tbsp (15 ml) lemon juice
* 100 g walnuts, finely ground
* 70 g long-grain rice
* 1 tbsp (7 g) khmeli-suneli or a mix of ground coriander, fenugreek and paprika
* 1 1/2 tsp (9 g) salt
* 40 g fresh coriander, chopped

### Instructions:

1. Put the beef and water in a large pan, bring to the boil and skim off the foam. Simmer gently, partly covered, for 1 hour 45 minutes, until the beef is tender.
2. Meanwhile soften the onion in the oil for 8 minutes. Add the garlic and tomato purée and cook for 2 minutes.
3. Add the onion mixture, tkemali, walnuts, spice mix and salt to the pan.
4. Stir in the rice and simmer for 15 minutes, until it is tender.
5. Stir in half the coriander and simmer for 2 minutes. Taste for salt and sourness.
6. Serve hot, topped with the remaining coriander.

### Tips:

* Grind the walnuts in a food processor, short bursts so they do not turn to paste.
* Add a little hot water if the soup thickens too much on standing.
* Bread or mchadi, Georgian cornbread, goes well with it.`,
  },
  {
    title: "Badrijani Nigvzit",
    slug: "badrijani-nigvzit",
    description:
      "Georgian aubergine rolls spread with garlicky walnut paste and topped with pomegranate seeds, served cold.",
    difficulty: "medium",
    time: 70,
    servings: 6,
    cuisines: ["georgian"],
    categories: ["appetisers", "vegetarian"],
    content: `The name means aubergine with walnuts. The slices are roasted instead of fried here, which uses much less oil and gives the same soft texture. Serve them cold, the rolls well chilled.

### Ingredients:

**For the aubergines:**

* 3 aubergines (about 900 g)
* 3 tbsp (45 ml) neutral oil
* 1 tsp (5 g) salt

**For the walnut paste:**

* 150 g walnuts
* 2 garlic cloves
* 1 tsp ground coriander
* 1/2 tsp chilli flakes
* 1 tbsp (15 ml) white wine vinegar
* 80 ml water
* 1/2 tsp (3 g) salt

**To finish:**

* 30 g fresh coriander, chopped
* 50 g pomegranate seeds

### Instructions:

1. Heat the oven to 220 °C. Cut the aubergines lengthwise into 7 mm slices, sprinkle with the 1 tsp salt and leave for 20 minutes. Pat dry.
2. Brush both sides with the oil and lay on lined trays. Roast for 20–25 minutes, turning once, until soft and golden.
3. Blend the walnuts, garlic, coriander, chilli, vinegar, water and the 1/2 tsp salt until a thick, spreadable paste. Add more water a spoonful at a time if needed.
4. Cool the aubergine slices for 10 minutes. Spread a spoonful of walnut paste along each, leaving the ends clear, and roll up.
5. Chill for 20 minutes, then arrange on a plate and scatter with coriander and pomegranate seeds.

### Tips:

* Slices thicker than 1 cm do not fold neatly.
* Fry in a pan instead if you prefer; use extra oil and 3 minutes per side.
* They keep 2 days in the fridge.`,
  },
  {
    title: "Lobio",
    slug: "lobio",
    description:
      "Georgian kidney bean stew with onion, walnuts, garlic and fresh coriander, eaten with bread.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["georgian"],
    categories: ["stews", "beans-and-lentils", "vegetarian"],
    content: `Lobio is the Georgian word for beans, and the stew is a staple everywhere in the country. Tinned beans make it quick. The walnuts and herbs set it apart from other bean dishes.

### Ingredients:

* 2 tbsp (30 ml) neutral oil
* 2 onions (about 250 g), finely chopped
* 4 garlic cloves, crushed
* 2 x 400 g tins kidney beans, drained and rinsed
* 100 ml water
* 60 g walnuts, finely chopped
* 1 tsp ground coriander
* 1 tsp (3 g) khmeli-suneli or dried fenugreek leaves
* 1/2 tsp chilli flakes
* 1 tbsp (15 ml) red wine vinegar
* 3/4 tsp (4 g) salt
* 30 g fresh coriander, chopped

### Instructions:

1. Heat the oil in a pan and cook the onions for 10 minutes over medium heat, until golden.
2. Add the garlic, ground coriander, khmeli-suneli and chilli and cook for 1 minute.
3. Add the beans and water. Simmer gently for 15 minutes.
4. Crush about a quarter of the beans against the side of the pan with a spoon to thicken the sauce.
5. Stir in the walnuts, vinegar and salt and cook for 3 minutes.
6. Stir in the coriander and serve warm, with bread.

### Tips:

* Use 250 g dried beans if you prefer: soak overnight, drain, boil hard for 10 minutes, then simmer for about 1 hour until tender. Never cook kidney beans in a slow cooker.
* It tastes better the next day.
* Add a little hot water if it dries out when reheating.`,
  },
  {
    title: "Spinach Pkhali",
    slug: "pkhali",
    description:
      "Georgian cold spinach and walnut balls with garlic and coriander, topped with pomegranate seeds.",
    difficulty: "easy",
    time: 60,
    servings: 6,
    cuisines: ["georgian"],
    categories: ["appetisers", "vegetarian"],
    content: `Pkhali is a cold Georgian starter of chopped vegetables bound with ground walnuts. Spinach is the common version, and beetroot and aubergine are others. It is usually served as part of a spread of small dishes.

### Ingredients:

* 500 g fresh spinach
* 100 g walnuts
* 2 garlic cloves
* 1 small onion (about 80 g), very finely chopped
* 1 tsp ground coriander
* 1 tbsp (15 ml) red wine vinegar
* 1/2 tsp (3 g) salt
* 40 g pomegranate seeds, to serve

### Instructions:

1. Bring a large pan of water to the boil and blanch the spinach for 2 minutes. Drain and cool under cold water.
2. Squeeze the spinach firmly in a clean cloth until very dry, then chop finely.
3. Blend the walnuts and garlic to a fine paste, adding 2 tablespoons of water if it is too dry.
4. Mix the spinach, walnut paste, onion, coriander, vinegar and salt well.
5. Shape into 12 balls and flatten slightly. Chill for 30 minutes.
6. Top each with pomegranate seeds before serving.

### Tips:

* Dry the spinach very well or the balls will not hold their shape.
* Serve with bread or as part of a plate of cold dishes.
* Keeps for 2 days in the fridge.`,
  },
  {
    title: "Chakhokhbili",
    slug: "chakhokhbili",
    description:
      "Georgian chicken stew braised with tomatoes, onions, garlic and fresh herbs, with no added water.",
    difficulty: "medium",
    time: 75,
    servings: 4,
    cuisines: ["georgian"],
    categories: ["stews", "chicken", "dinner"],
    content: `Chakhokhbili is a chicken braised in its own juices and in tomato, with a lot of fresh herbs added at the end. The name comes from the word for pheasant, which it was once made with. It needs ripe tomatoes, so make it in summer.

### Ingredients:

* 8 bone-in chicken thighs (about 1 kg)
* 1 tbsp (15 ml) neutral oil
* 30 g butter
* 3 onions (about 400 g), sliced
* 800 g ripe tomatoes, chopped
* 3 garlic cloves, crushed
* 1 red chilli, chopped
* 1 tbsp (7 g) khmeli-suneli or dried fenugreek leaves
* 1 1/2 tsp (9 g) salt
* 40 g fresh coriander, chopped
* 20 g fresh basil, chopped

### Instructions:

1. Season the chicken with half the salt. Heat the oil in a wide pan and brown the thighs skin-side down for 6–8 minutes, then turn and brown for 3 minutes. Remove.
2. Pour off excess fat. Melt the butter in the pan and cook the onions for 8 minutes.
3. Add the tomatoes, garlic, chilli, spice and remaining salt. Cook for 5 minutes.
4. Return the chicken, cover and simmer on low for 35 minutes, until the chicken reaches 74 °C and the sauce is thick. Stir now and then.
5. Stir in the coriander and basil and cook for 3 minutes.
6. Serve with bread or boiled potatoes.

### Tips:

* No water is added: if the tomatoes are dry, add 50 ml.
* Peel the tomatoes first for a smoother sauce.
* Skim excess fat from the surface before serving.`,
  },
  {
    title: "Shkmeruli",
    slug: "shkmeruli",
    description:
      "Georgian chicken fried until crisp, then simmered in a milk and garlic sauce.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["georgian"],
    categories: ["chicken", "dinner"],
    content: `Shkmeruli is named after the village of Shkmeri in Racha, and it is a simple dish: chicken in a garlic sauce. There are eight cloves of garlic here, and it is not harsh, because the long simmer softens it. Keep the heat low so the milk does not curdle.

### Ingredients:

* 1 kg chicken thighs and drumsticks, bone in
* 1 1/2 tsp (9 g) salt
* 1/2 tsp ground black pepper
* 1 tbsp (15 ml) neutral oil
* 30 g butter
* 8 garlic cloves (about 40 g), halved
* 250 ml whole milk
* 100 ml double cream
* 15 g fresh coriander, chopped

### Instructions:

1. Season the chicken with the salt and pepper.
2. Heat the oil in a large lidded frying pan over medium-high heat and brown the chicken skin-side down for 8 minutes, then turn and brown for 4 minutes.
3. Add the butter and garlic and cook for 1 minute.
4. Pour in the milk and cream, bring to a bare simmer, then cover and cook on low for 20 minutes.
5. Uncover and simmer for 5–8 minutes, until the sauce coats a spoon and the chicken reaches 74 °C.
6. Scatter with coriander and serve with bread.

### Tips:

* If the sauce looks split, stir in 1 tablespoon of cold milk off the heat.
* Use a wide pan so the sauce reduces rather than boils.
* Serve with plenty of bread.`,
  },
  {
    title: "Ghormeh Sabzi",
    slug: "ghormeh-sabzi",
    description:
      "Iranian herb stew of lamb, kidney beans and a lot of fresh parsley, coriander and fenugreek, soured with dried limes.",
    difficulty: "medium",
    time: 150,
    servings: 6,
    cuisines: ["persian"],
    categories: ["stews", "lamb", "dinner"],
    content: `Ghormeh sabzi is dark green and sour, with a deep herb flavour. The herbs are fried slowly until they darken and lose their raw edge, so do not skip that step. Dried limes, sold in Middle Eastern shops, give the sourness.

### Ingredients:

* 600 g boneless lamb shoulder, cut into 3 cm cubes
* 3 tbsp (45 ml) neutral oil
* 2 onions (about 300 g), chopped
* 1/2 tsp ground turmeric
* 150 g fresh parsley, finely chopped
* 100 g fresh coriander, finely chopped
* 100 g spring onions, finely chopped
* 2 tbsp (6 g) dried fenugreek leaves
* 400 g tin kidney beans, drained and rinsed
* 4 dried limes, pierced with a knife
* 700 ml water
* 2 tsp (10 g) salt
* 300 g basmati rice, to serve

### Instructions:

1. Heat half the oil and brown the lamb for 8 minutes. Add the onions and turmeric and cook for 8 minutes.
2. Add the water, bring to the boil, cover and simmer for 45 minutes.
3. Meanwhile fry the parsley, coriander, spring onions and fenugreek in the remaining oil over medium heat for 15–20 minutes, until dark green and fragrant.
4. Stir the herbs, beans, dried limes and salt into the lamb.
5. Cover and simmer for 1 hour, until the lamb is very tender and the oil rises to the surface. Taste for salt and sourness.
6. Cook the rice according to the pack and serve with the stew.

### Tips:

* If the stew is too sour, remove the limes. If it is not sour enough, add 1 tbsp lime juice.
* Never skip browning the herbs.
* Keeps 4 days and tastes better after a day.`,
  },
  {
    title: "Fesenjan",
    slug: "fesenjan",
    description:
      "Iranian chicken stew in a thick sauce of ground walnuts and pomegranate molasses, sweet, sour and rich.",
    difficulty: "medium",
    time: 110,
    servings: 4,
    cuisines: ["persian"],
    categories: ["stews", "chicken", "dinner"],
    content: `Fesenjan is a dark brown stew with a deep, nutty and sour flavour. Pomegranate molasses varies in sharpness between brands, so start with less and add more at the end.

### Ingredients:

* 250 g walnuts
* 2 tbsp (30 ml) neutral oil
* 2 onions (about 300 g), finely chopped
* 700 g boneless, skinless chicken thighs, halved
* 1/2 tsp ground turmeric
* 1/2 tsp ground cinnamon
* 500 ml chicken stock
* 100 ml pomegranate molasses
* 2 tbsp (25 g) sugar
* 1 tsp (5 g) salt
* 300 g basmati rice, to serve

### Instructions:

1. Heat the oven to 180 °C. Toast the walnuts on a tray for 8 minutes, then cool and grind in a food processor to a coarse paste.
2. Heat the oil in a heavy pan and cook the onions for 10 minutes, until golden. Add the chicken, turmeric, cinnamon and salt and cook for 5 minutes.
3. Add the walnuts, stock, molasses and sugar and bring to a simmer.
4. Cover and cook very gently for 1 hour, stirring from time to time so the walnuts do not catch. The sauce should be thick and the oil should rise to the top. Chicken must reach 74 °C.
5. Taste, adding more molasses or sugar to balance.
6. Cook the rice according to the pack and serve with the stew.

### Tips:

* Do not burn the walnuts: bitter nuts make a bitter stew.
* Add water if it thickens too much.
* It tastes better the next day.`,
  },
  {
    title: "Tahdig",
    slug: "tahdig",
    description:
      "Persian steamed rice with a crisp, golden saffron crust on the bottom, turned out whole.",
    difficulty: "hard",
    time: 90,
    servings: 6,
    cuisines: ["persian"],
    categories: ["rice", "sides", "vegetarian"],
    content: `Tahdig means "bottom of the pot", and the crisp layer is often the best part of the meal. A non-stick pot makes turning out much easier. The rice is soaked, partly boiled, then steamed.

### Ingredients:

* 300 g basmati rice
* 2 tbsp (30 g) salt for the water, plus 1/2 tsp for the rice
* 1/2 tsp saffron threads, ground and mixed with 3 tbsp hot water
* 3 tbsp (45 g) plain yoghurt
* 1 egg yolk
* 3 tbsp (45 ml) neutral oil
* 30 g butter, melted

### Instructions:

1. Rinse the rice in cold water until it runs clear. Soak in water with 1 tbsp of the salt for 30 minutes, then drain.
2. Boil 2 litres of water with the remaining salt. Add the rice and boil for 5–6 minutes, until the grains are soft outside but still firm inside. Drain.
3. Mix 100 g of the rice with the yoghurt, yolk, half the saffron water and the 1/2 tsp salt.
4. Heat the oil in a 22 cm non-stick pot over medium heat. Spread the yoghurt rice over the base in a flat layer.
5. Pile the rest of the rice on top in a mound. Poke 5 holes with a spoon handle, drizzle with butter and the remaining saffron water.
6. Wrap the lid in a clean tea towel, cover and cook over medium heat for 10 minutes, then on low for 40 minutes.
7. Set the pot in 2 cm of cold water for 2 minutes. Run a spatula around the edge and turn out onto a plate, crust up.

### Tips:

* If the crust is pale, it needs more time; if it smells burnt, the heat is too high.
* Keep the lid on while steaming.
* Thin slices of potato in the oil are another common base.`,
  },
  {
    title: "Kuku Sabzi",
    slug: "kuku-sabzi",
    description:
      "Persian baked herb frittata packed with parsley, coriander and dill, served warm or cold with flatbread.",
    difficulty: "easy",
    time: 50,
    servings: 4,
    cuisines: ["persian"],
    categories: ["appetisers", "breakfast", "vegetarian"],
    content: `Kuku sabzi is more herbs than egg: the eggs only just hold the greens together. It is traditionally eaten at Nowruz, the Persian new year. Chop the herbs very finely, by hand, because they turn to a paste in a food processor.

### Ingredients:

* 6 large eggs
* 100 g fresh parsley, finely chopped
* 100 g fresh coriander, finely chopped
* 100 g fresh dill, finely chopped
* 4 spring onions, finely chopped
* 1 tbsp (8 g) plain flour
* 1/2 tsp baking powder
* 1/2 tsp ground turmeric
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 30 g walnuts, chopped
* 30 g dried barberries (optional)
* 3 tbsp (45 ml) neutral oil

### Instructions:

1. Heat the oven to 180 °C. Put 2 tablespoons of the oil in a 22 cm ovenproof non-stick frying pan and heat in the oven for 5 minutes.
2. Beat the eggs with the flour, baking powder, turmeric, salt and pepper.
3. Stir in the herbs, spring onions, walnuts and barberries until thick and green.
4. Pour into the hot pan and smooth the top. Drizzle with the remaining oil.
5. Bake for 25 minutes, until firm in the middle and the edges are golden.
6. Rest for 5 minutes, then cut into wedges.

### Tips:

* Serve with yoghurt, flatbread and fresh herbs.
* It keeps for 3 days in the fridge and is good cold.
* Dry the washed herbs well or the kuku will be watery.`,
  },
  {
    title: "Joojeh Kabab",
    slug: "joojeh-kabab",
    description:
      "Iranian saffron and lemon chicken skewers marinated in yoghurt and onion, grilled until golden.",
    difficulty: "medium",
    time: 270,
    servings: 4,
    cuisines: ["persian"],
    categories: ["grill-and-barbecue", "chicken", "dinner"],
    content: `Joojeh kabab is chicken marinated for several hours in yoghurt, onion, lemon and saffron, which keeps it tender and gives it a golden colour. Thighs stay juicier than breast on the grill.

### Ingredients:

* 800 g boneless chicken thighs, cut into 4 cm pieces
* 1 onion (about 150 g), finely grated
* 150 g plain yoghurt
* 2 tbsp (30 ml) lemon juice
* 1/2 tsp saffron threads, ground and mixed with 3 tbsp hot water
* 2 tbsp (30 ml) neutral oil
* 1 1/2 tsp (9 g) salt
* 1/2 tsp ground black pepper
* 1/2 tsp ground turmeric
* 8 cherry tomatoes
* 20 g butter, melted, for brushing

### Instructions:

1. Mix the onion, yoghurt, lemon juice, saffron water, oil, salt, pepper and turmeric. Add the chicken and mix well.
2. Cover and chill for at least 4 hours or overnight.
3. If using wooden skewers, soak them in water for 30 minutes.
4. Thread the chicken onto skewers, with a tomato at the end of each.
5. Cook on a hot grill or barbecue for 12–15 minutes, turning every 3 minutes and brushing with butter, until golden at the edges. The chicken must reach 74 °C.
6. Rest for 3 minutes and serve.

### Tips:

* Do not marinate longer than 24 hours: lemon makes the meat mushy.
* Wipe excess marinade off before grilling so it does not burn.
* Serve with rice, grilled tomatoes and flatbread.`,
  },
  {
    title: "Ash Reshteh",
    slug: "ash-reshteh",
    description:
      "Thick Iranian soup of noodles, beans, lentils and fresh herbs, finished with fried onion, mint and yoghurt-like kashk.",
    difficulty: "medium",
    time: 90,
    servings: 6,
    cuisines: ["persian"],
    categories: ["soups", "noodles", "beans-and-lentils", "vegetarian"],
    content: `Ash reshteh is a filling, herby soup that is eaten in cold weather and at Nowruz. Reshteh are flat wheat noodles from Iranian shops; broken linguine works as a stand-in. Kashk is a tangy fermented whey, with plain yoghurt as a milder substitute.

### Ingredients:

**For the soup:**

* 2 tbsp (30 ml) neutral oil
* 2 onions (about 300 g), chopped
* 1 tsp ground turmeric
* 1.6 litres water
* 100 g dried green lentils
* 400 g tin chickpeas, drained
* 400 g tin kidney beans, drained
* 150 g reshteh or linguine, broken in half
* 250 g spinach, chopped
* 60 g fresh parsley, chopped
* 60 g fresh coriander, chopped
* 60 g fresh dill, chopped
* 3 spring onions, chopped
* 1 1/2 tsp (9 g) salt

**For the topping:**

* 1 onion, thinly sliced
* 3 garlic cloves, sliced
* 2 tbsp (30 ml) neutral oil
* 1 tbsp (2 g) dried mint
* 100 g kashk or plain yoghurt

### Instructions:

1. Heat the oil and cook the onions for 8 minutes. Add the turmeric and cook for 1 minute.
2. Add the water and lentils, bring to the boil and simmer for 25 minutes.
3. Add the chickpeas, kidney beans, parsley, coriander, dill, spring onions and spinach. Simmer for 15 minutes.
4. Add the noodles and salt and cook for 10 minutes more, stirring often so they do not stick. The soup should be thick.
5. For the topping, fry the sliced onion in the oil for 10 minutes until golden. Add the garlic for the last 2 minutes, then the mint for 20 seconds.
6. Ladle the soup into bowls and top with the fried onion mixture and spoonfuls of kashk.

### Tips:

* Add water if the soup becomes too thick as it stands.
* Do not boil the mint or it turns bitter.
* Kashk is salty: taste before adding more salt.`,
  },
  {
    title: "Zereshk Polo",
    slug: "zereshk-polo",
    description:
      "Iranian saffron rice with sweet-sour barberries, served with braised chicken.",
    difficulty: "hard",
    time: 120,
    servings: 6,
    cuisines: ["persian"],
    categories: ["rice", "chicken", "dinner"],
    content: `Zereshk polo is a festive Iranian dish: saffron rice with bright red barberries, served with chicken braised in saffron. Barberries are tart and burn easily, so cook them only briefly.

### Ingredients:

**For the chicken:**

* 800 g bone-in chicken thighs
* 1 onion (about 150 g), sliced
* 2 tbsp (30 ml) neutral oil
* 1/2 tsp ground turmeric
* 1 tsp (6 g) salt
* 250 ml water
* 1/2 tsp saffron threads, ground and mixed with 3 tbsp hot water, divided

**For the rice:**

* 300 g basmati rice
* 2 tbsp (30 g) salt
* 30 g butter
* 2 tbsp (30 ml) neutral oil

**For the barberries:**

* 60 g dried barberries
* 20 g butter
* 1 tbsp (12 g) sugar
* 30 g slivered pistachios

### Instructions:

1. Rinse the rice until the water runs clear and soak it in water with 1 tbsp of salt for 30 minutes. Soak the barberries in cold water for 10 minutes, then drain.
2. Brown the onion in the oil for 8 minutes. Add the chicken and turmeric and brown for 5 minutes. Add the salt, water and half the saffron water, cover and simmer for 35 minutes. The chicken must reach 74 °C.
3. Boil 2 litres of water with the remaining salt. Boil the drained rice for 5–6 minutes until just tender outside. Drain.
4. Heat the oil and butter in a non-stick pot, layer in the rice in a mound and pierce with a spoon handle. Wrap the lid in a tea towel, cover and cook for 10 minutes on medium, then 35 minutes on low.
5. Melt the barberry butter in a pan, add the barberries and sugar and stir for 1 minute only. Remove.
6. Mix a few spoons of rice with the remaining saffron water. Pile the rest on a platter, top with saffron rice, barberries and pistachios, and serve with the chicken.

### Tips:

* Barberries scorch in seconds: stay at the pan.
* Dried cranberries are a fair substitute, with less sugar.
* The crust at the pot's bottom is good to serve too.`,
  },
  {
    title: "Mast-o-Khiar",
    slug: "mast-o-khiar",
    description:
      "Persian cucumber and yoghurt dip with dried mint, walnuts and raisins, served cold.",
    difficulty: "easy",
    time: 40,
    servings: 4,
    cuisines: ["persian"],
    categories: ["dips-and-sauces", "sides", "vegetarian"],
    content: `Mast-o-khiar is a cooling yoghurt dish that is served beside rich rice dishes and kebabs. The raisins and walnuts are a traditional touch, and the dried mint is important.

### Ingredients:

* 500 g thick plain yoghurt
* 1 cucumber (about 250 g), finely diced
* 1 small garlic clove, crushed
* 2 tbsp (6 g) dried mint
* 30 g raisins
* 30 g walnuts, chopped
* 1 tbsp chopped fresh dill
* 1/2 tsp (3 g) salt
* 1/4 tsp ground black pepper

### Instructions:

1. Put the diced cucumber in a sieve with a pinch of the salt and leave for 10 minutes. Press to drain.
2. Stir the yoghurt with the garlic, 1 tbsp of the mint, salt and pepper.
3. Stir in the cucumber, raisins and half the walnuts.
4. Chill for at least 30 minutes.
5. Top with the dill, remaining mint and walnuts and serve.

### Tips:

* Use Greek-style yoghurt; thin yoghurt makes a runny dip.
* It can be thinned with a splash of cold water to make a soup.
* Keeps for 2 days in the fridge.`,
  },
];

export const hasLocalImage = (path: string) =>
  existsSync(new URL(`../../public${path}`, import.meta.url));

// shortcut: content whose picture isn't generated yet stays out of the seed; drop these filters once every image exists
export const MORE_RECIPES = ALL_MORE_RECIPES.filter(({ slug }) =>
  hasLocalImage(`/mock/recipes/${slug}.webp`),
);

const pendingSlugs = new Set(
  ALL_MORE_RECIPES.filter((recipe) => !MORE_RECIPES.includes(recipe)).map(
    ({ slug }) => slug,
  ),
);
export const isPendingRecipe = (slug: string) => pendingSlugs.has(slug);

/** Turns links to recipes left out of the seed into plain text */
export const unlinkPendingRecipes = (markdown: string) =>
  markdown.replace(/\[([^\]]+)\]\(\/recipe\/([\w-]+)\)/g, (link, text, slug) =>
    isPendingRecipe(slug) ? text : link,
  );

/** Drops recipe sections whose recipes were all left out of the seed */
export const hasRecipes = (section: object) =>
  !("recipeFeed" in section) ||
  (section.recipeFeed as { recipeIds?: number[] }).recipeIds?.length !== 0;
