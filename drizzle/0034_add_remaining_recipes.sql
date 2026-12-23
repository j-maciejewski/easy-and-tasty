INSERT INTO "easy-and-tasty_cuisine" ("name", "slug", "description", "publishedAt")
SELECT v.name, v.slug, v.description, now() FROM (VALUES
  ($t$Italian$t$, 'italian', $t$Known for pasta, pizza, and rich sauces like marinara and pesto.$t$),
  ($t$Chinese$t$, 'chinese', $t$Famous for stir-fries, dumplings, and a balance of sweet and savory flavors.$t$),
  ($t$Indian$t$, 'indian', $t$Rich, aromatic spices used in curries, biryanis, and tandoori dishes.$t$),
  ($t$Thai$t$, 'thai', $t$Famous for its balance of sweet, sour, salty, and spicy flavors in dishes like pad Thai and curries.$t$),
  ($t$French$t$, 'french', $t$Sophisticated cuisine known for techniques like sautéing and sauces like béchamel and hollandaise.$t$),
  ($t$Spanish$t$, 'spanish', $t$Known for tapas, paella, and the use of olive oil and fresh seafood.$t$),
  ($t$Greek$t$, 'greek', $t$Mediterranean cuisine rich in olive oil, herbs, lamb, and dishes like moussaka and souvlaki.$t$),
  ($t$Vietnamese$t$, 'vietnamese', $t$Light, fresh flavors with an emphasis on herbs, in dishes like pho and spring rolls.$t$),
  ($t$Lebanese$t$, 'lebanese', $t$Middle Eastern cuisine with dishes like hummus, falafel, and kebabs.$t$),
  ($t$Turkish$t$, 'turkish', $t$Known for kebabs, mezes, and baklava, with a balance of sweet and savory.$t$),
  ($t$American$t$, 'american', $t$A melting pot of global influences, known for burgers, steaks, and BBQ.$t$),
  ($t$Brazilian$t$, 'brazilian', $t$Famous for grilled meats, stews like feijoada, and tropical flavors.$t$),
  ($t$Russian$t$, 'russian', $t$Known for hearty dishes like borscht, beef stroganoff, and pelmeni.$t$),
  ($t$Venezuelan$t$, 'venezuelan', $t$Famous for arepas, pabellón criollo, and rich flavors influenced by indigenous, African, and Spanish traditions.$t$),
  ($t$West African$t$, 'west-african', $t$Known for bold flavors, rich stews, and staple ingredients like yams, plantains, and peanuts.$t$),
  ($t$Indonesian$t$, 'indonesian', $t$A diverse cuisine featuring bold spices, rich curries, satays, and staple ingredients like rice and coconut.$t$),
  ($t$British$t$, 'british', $t$Comforting classics like fish and chips, pies, roasts, and afternoon tea bakes.$t$),
  ($t$Hungarian$t$, 'hungarian', $t$Hearty dishes built on sweet and smoky paprika, like goulash and paprikash.$t$),
  ($t$German$t$, 'german', $t$Robust fare featuring sausages, sauerkraut, noodles, and rich cakes.$t$),
  ($t$Peruvian$t$, 'peruvian', $t$A fusion of Andean, Spanish, and Asian influences, famous for ceviche and ají peppers.$t$),
  ($t$Argentine$t$, 'argentine', $t$Celebrated for grilled beef, chimichurri, empanadas, and dulce de leche.$t$),
  ($t$Ethiopian$t$, 'ethiopian', $t$Richly spiced stews called wots, served with spongy injera flatbread.$t$),
  ($t$Jamaican$t$, 'jamaican', $t$Bold Caribbean flavors with jerk spice, scotch bonnets, allspice, and coconut.$t$),
  ($t$Filipino$t$, 'filipino', $t$A tangy, savory cuisine of adobo, pancit, and lumpia with Spanish and Chinese roots.$t$),
  ($t$Portuguese$t$, 'portuguese', $t$Atlantic seafood, garlicky soups, smoky chouriço and custard tarts.$t$),
  ($t$Swedish$t$, 'swedish', $t$Meatballs with lingonberries, cured fish and cardamom buns for coffee breaks.$t$),
  ($t$Georgian$t$, 'georgian', $t$Cheese breads, soup dumplings and stews with walnuts, herbs and garlic.$t$),
  ($t$Persian$t$, 'persian', $t$Saffron rice with a crisp crust, herb stews and grilled kebabs.$t$)
) AS v(name, slug, description)
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO "easy-and-tasty_category" ("name", "slug", "description", "publishedAt")
SELECT v.name, v.slug, v.description, now() FROM (VALUES
  ($t$Breakfast$t$, 'breakfast', $t$Meals typically eaten in the morning, like eggs and pancakes.$t$),
  ($t$Lunch$t$, 'lunch', $t$A midday meal, usually lighter than dinner.$t$),
  ($t$Dinner$t$, 'dinner', $t$The main meal of the day, often eaten in the evening.$t$),
  ($t$Biscuits and Cookies$t$, 'biscuits-and-cookies', $t$Sweet, baked treats, often crunchy or soft.$t$),
  ($t$Pancakes$t$, 'pancakes', $t$Flat cakes made from batter, often served with syrup.$t$),
  ($t$Sandwiches, Wraps and Rolls$t$, 'sandwiches-wraps-and-rolls', $t$Quick, handheld meals with fillings like meat, cheese, or veggies.$t$),
  ($t$Appetisers$t$, 'appetisers', $t$Small dishes served before the main course to stimulate appetite.$t$),
  ($t$Soups$t$, 'soups', $t$Liquid-based dishes, often served hot and made from broth or vegetables.$t$),
  ($t$Salads$t$, 'salads', $t$Cold dishes made with raw or cooked vegetables, often with dressings.$t$),
  ($t$Sides$t$, 'sides', $t$Complementary dishes served alongside main courses.$t$),
  ($t$Snacks$t$, 'snacks', $t$Small, light foods eaten between meals for quick energy.$t$),
  ($t$Burgers$t$, 'burgers', $t$Sandwiches with a patty, typically beef, served with various toppings.$t$),
  ($t$Pizza$t$, 'pizza', $t$Flatbreads topped with sauce, cheese, and various toppings, baked to perfection.$t$),
  ($t$Pies$t$, 'pies', $t$Savory or sweet dishes baked with a pastry crust, filled with meat or fruit.$t$),
  ($t$Desserts$t$, 'desserts', $t$Sweet dishes served after meals, like cakes or ice cream.$t$),
  ($t$Mince$t$, 'mince', $t$Ground meat dishes, often used in a variety of recipes.$t$),
  ($t$Lamb$t$, 'lamb', $t$Dishes made from lamb meat, often roasted or grilled.$t$),
  ($t$Chicken$t$, 'chicken', $t$Poultry-based dishes, versatile and used in many global cuisines.$t$),
  ($t$Seafood$t$, 'seafood', $t$Dishes made with fish, shrimp, or other oceanic ingredients.$t$),
  ($t$Rice$t$, 'rice', $t$Dishes centered around cooked rice, a staple in many cultures.$t$),
  ($t$Pork$t$, 'pork', $t$Dishes made from pork, including roasts, ribs, and bacon.$t$),
  ($t$Sausages$t$, 'sausages', $t$Ground meat encased in skin, often grilled or fried.$t$),
  ($t$Beef$t$, 'beef', $t$Dishes made with cuts of beef, often roasted, grilled, or stewed.$t$),
  ($t$Bread$t$, 'bread', $t$Baked goods made from dough, a staple in many meals.$t$),
  ($t$Stews$t$, 'stews', $t$Slow-simmered dishes of meat, beans, or vegetables in a rich sauce.$t$),
  ($t$Noodles$t$, 'noodles', $t$Noodle dishes from around the world, from soups to stir-fries.$t$),
  ($t$Drinks$t$, 'drinks', $t$Hot and cold drinks, from spiced teas to refreshing coolers.$t$),
  ($t$Dips and Sauces$t$, 'dips-and-sauces', $t$Dips, spreads, and sauces to serve with bread, vegetables, or mains.$t$),
  ($t$Cakes$t$, 'cakes', $t$Layer cakes, sponges, and cheesecakes for celebrations and teatime.$t$),
  ($t$Vegetarian$t$, 'vegetarian', $t$Dishes without meat or fish, from quick lunches to dinners.$t$),
  ($t$Dumplings$t$, 'dumplings', $t$Filled and unfilled dumplings, boiled, steamed or fried.$t$),
  ($t$Grill and Barbecue$t$, 'grill-and-barbecue', $t$Skewers, steaks and marinated meats for high heat and smoke.$t$),
  ($t$Beans and Lentils$t$, 'beans-and-lentils', $t$Soups, stews and dips built on beans, lentils and chickpeas.$t$)
) AS v(name, slug, description)
ON CONFLICT DO NOTHING;
--> statement-breakpoint
CREATE TEMP TABLE "new_recipe" ON COMMIT DROP AS
SELECT * FROM (VALUES
  (0, $t$Gazpacho$t$, $t$Chilled Andalusian tomato soup, blended until silky with cucumber, pepper, sherry vinegar and good olive oil.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAiVgM6dwko1JFR4LW6gfZM0mc5TPtVXAS7daz', $t$Gazpacho is Andalusia's chilled summer soup: raw tomatoes, cucumber, pepper, garlic and bread blended with olive oil and sherry vinegar. It is a drink as much as a soup, served ice-cold on the hottest days. Ripe, in-season tomatoes are essential, and blending in the oil slowly gives the emulsified, pale-orange, velvety texture.

**Prep:** 20 min · **Rest:** 120 min (chilling)

### Equipment:

* High-speed blender
* Fine sieve
* Large jug or bowl

### Ingredients:

**For the soup:**

* 1 kg ripe vine tomatoes, cored and roughly chopped
* 1 small cucumber (about 200 g), peeled and chopped
* 1 green pepper (about 150 g), deseeded and chopped
* 1 garlic clove (about 5 g), peeled, germ removed
* 60 g day-old white bread, crusts removed, torn
* 80 ml extra virgin olive oil, plus extra to serve
* 2 tbsp (30 ml) sherry vinegar, plus more to taste
* 1 1/2 tsp (9 g) fine salt, plus more to taste
* 100 ml cold water, if needed

**To serve:**

* 1/4 cucumber, finely diced
* 1/4 green pepper, finely diced
* 2 slices bread, cut into croutons and fried in olive oil
* 1 hard-boiled egg, chopped (optional)

### Instructions:

1. Put the tomatoes, cucumber, pepper and garlic in a large bowl with 1 tsp of the salt. Toss and leave for 10 minutes. The salt draws out juices that flavour the soup.
2. Soak the torn bread in 3 tbsp cold water for 2 minutes, until soft, then squeeze lightly.
3. Add the vegetables, their juices and the bread to the blender. Blend on high for 2 minutes, until completely smooth, working in two batches if needed.
4. With the blender running on low, slowly pour in the olive oil over 30 seconds, until the soup turns pale orange and creamy.
5. Add the sherry vinegar and blend for 10 seconds. Taste and adjust the salt and vinegar.
6. For a silky texture, pour the soup through the fine sieve into the jug, pressing with a ladle. Discard the skins and seeds left behind.
7. Thin with the water if it is too thick; it should pour like single cream.
8. Cover and chill for at least 2 hours, until very cold. Serve within 1 day.
9. Taste again just before serving, since chilling dulls the seasoning. Pour into bowls and top with diced vegetables, croutons and a drizzle of olive oil.

### Tips:

* Use the best tomatoes you can find. Out of season, add 1 tbsp tomato paste and 1/2 tsp sugar.
* Remove the germ from the garlic to avoid harsh flavours.
* The bread thickens the soup and stabilises the emulsion. Leave it out for a thinner, lighter version.
* Chill the serving bowls for 10 minutes for the coldest start.

### Make ahead and storage:

* Keeps for 3 days in the fridge in a sealed jar. Shake before serving, as it may separate.
* Freeze in ice cube trays for 1 month and blend with ice before serving.

### Variations:

* Add a 100 g slice of watermelon for a sweeter, fruitier version.
* Serve in glasses as an aperitif.

### To serve:

* In chilled bowls or glasses, with the garnishes in separate bowls at the table so everyone can add their own.
* With a drizzle of your best olive oil and a few flakes of sea salt on the surface.
* Serve before a main of grilled fish or ham and cheese, as is the custom in Andalusia on hot days.$t$, 4, 'gazpacho', 140, ARRAY['spanish']::text[], ARRAY['soups','lunch','vegetarian']::text[]),
  (1, $t$Mercimek Çorbası$t$, $t$Smooth Turkish red lentil soup finished with sizzling paprika butter and a squeeze of lemon.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA37cRU5vrGeZTapY15yEQvNzo6jJFxIUKiHwn', $t$Mercimek çorbası is Turkey's red lentil soup, served in every lokanta and eaten daily during Ramadan. Lentils, onion, carrot and potato cook to a smooth, velvety purée, brightened with lemon and finished with sizzling paprika butter. A little tomato paste and cumin add depth without making it heavy, and blending properly gives that restaurant-smooth finish.

**Prep:** 10 min · **Cook:** 30 min

### Equipment:

* Medium heavy saucepan (3 litre)
* Stick blender or standard blender
* Small pan for the paprika butter

### Ingredients:

**For the soup:**

* 250 g split red lentils, rinsed
* 1 large onion (about 200 g), finely chopped
* 1 large carrot (about 150 g), diced
* 1 medium potato (about 150 g), peeled and diced
* 2 tbsp (30 ml) olive oil
* 1 tbsp (15 g) tomato paste
* 1 tsp (2 g) ground cumin
* 1.2 litres hot vegetable or chicken stock
* 1 tsp (6 g) fine salt, plus more to taste
* 1/2 tsp (1 g) freshly ground black pepper

**For the paprika butter:**

* 3 tbsp (45 g) unsalted butter
* 1 tsp (2 g) Turkish chilli flakes (pul biber) or sweet paprika
* 1/2 tsp (1 g) dried mint

**To serve:**

* 1 lemon, cut into wedges
* Crusty bread

### Instructions:

1. Rinse the lentils under cold running water in a sieve for 1 minute, until the water runs clear. Drain.
2. Heat the olive oil in the saucepan over medium heat. Add the onion and cook for 5 minutes, stirring, until soft and translucent but not coloured.
3. Add the carrot and potato and cook for 3 minutes. Stir in the tomato paste and cumin and cook for 1 minute, until the paste darkens slightly and smells fragrant.
4. Add the lentils, stock, salt and pepper. Bring to the boil, skimming off any foam, then lower the heat.
5. Simmer, partly covered, for 18–20 minutes, stirring occasionally, until the lentils and vegetables are completely soft and falling apart.
6. Purée the soup with the stick blender for 1–2 minutes, until completely smooth. Add hot water, 50 ml at a time, if too thick; it should coat a spoon but still be pourable.
7. Return to low heat for 2 minutes. Taste and add salt and a squeeze of lemon juice.
8. For the paprika butter, melt the butter in the small pan over medium heat until foaming, about 1–2 minutes. Add the chilli flakes and mint and swirl for 15–20 seconds, until the butter turns deep red and smells toasty. Do not let it burn.
9. Ladle the soup into 4 bowls and drizzle with the paprika butter. Serve with lemon wedges and bread.

### Tips:

* Do not add salt too early if using a salty stock.
* Soup thickens as it cools; keep extra stock to loosen it.
* Add 1/2 tsp ground sumac for a more tart, authentic flavour.
* A squeeze of lemon at the table is not optional; it lifts the flavour.

### Make ahead and storage:

* Keeps for 4 days in the fridge, or 3 months in the freezer, without the butter.
* Reheat gently on the hob for 8–10 minutes, adding a splash of water.

### Variations:

* Add 1 tsp harissa or a pinch of cayenne for more heat.
* Replace the potato with 100 g bulgur for a thicker, more rustic soup.$t$, 4, 'mercimek-corbasi', 40, ARRAY['turkish']::text[], ARRAY['soups','lunch','vegetarian','beans-and-lentils']::text[]),
  (2, $t$Caldo Verde$t$, $t$Portuguese potato soup with finely shredded kale and slices of smoky chouriço.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAaI3cB5JM6NWLh8O0pKRzAoe7ilUEjTwIyC3b', $t$Caldo verde is Portugal's national soup, from the Minho in the north, where it is served at weddings, festivals and late-night suppers. It is simple: a smooth potato purée, finely shredded collard greens and slices of smoky chouriço, finished with a drizzle of olive oil. The greens must be cut as thin as threads and added at the very end so they stay bright and just tender.

**Prep:** 10 min · **Cook:** 35 min

### Equipment:

* Large saucepan or Dutch oven (4 litre)
* Stick blender or standard blender
* Sharp knife or mandoline for the kale

### Ingredients:

**For the soup:**

* 3 tbsp (45 ml) extra virgin olive oil, divided
* 1 large onion (about 200 g), finely chopped
* 3 garlic cloves (about 15 g), minced
* 700 g floury potatoes, peeled and cut into 3 cm chunks
* 1.2 litres water or light chicken stock
* 2 tsp (12 g) fine salt, plus more to taste
* 1/2 tsp (1 g) freshly ground black pepper
* 250 g collard greens (couve galega) or cavolo nero, tough stalks removed
* 150 g chouriço, cut into 5 mm slices

**To serve:**

* Extra virgin olive oil, for drizzling
* Broa (Portuguese corn bread) or crusty bread

### Instructions:

1. Roll the greens into tight cigars and slice as finely as you can, into threads about 2 mm thick. Rinse and drain.
2. Heat 2 tbsp olive oil in the saucepan over medium heat. Add the onion and cook for 6–8 minutes, stirring, until soft and translucent. Stir in the garlic for 1 minute.
3. Add the potatoes, water and salt. Bring to the boil, reduce to a steady simmer and cook, partly covered, for 15–18 minutes, until the potatoes are completely tender and fall apart when pressed.
4. Meanwhile, fry the chouriço slices in a dry frying pan over medium heat for 4–5 minutes, turning, until crisp at the edges and the red fat has been released. Set aside on kitchen paper.
5. Purée the soup with the stick blender for 1–2 minutes, until completely smooth and thick. If it is too thick, add hot water, 50 ml at a time; it should be like double cream.
6. Return the soup to a gentle simmer and stir in the shredded greens. Cook for 4–5 minutes, until they are bright green and tender but still have some bite.
7. Taste and adjust the salt and pepper. Add the remaining 1 tbsp olive oil.
8. Ladle into bowls and top with a few slices of crisp chouriço and a drizzle of olive oil. Serve with the bread.

### Tips:

* Slicing the kale paper-thin is the signature of the dish. Thick strips turn tough.
* Starchy potatoes give a creamy body without cream.
* Do not cook the greens for longer than 5 minutes, or they turn grey and bitter.
* Add the chouriço to the soup for the last 2 minutes if you prefer it softer.

### Make ahead and storage:

* The potato base keeps for 4 days in the fridge, and freezes for 3 months. Add the greens when reheating.
* Reheat gently and simmer the greens for 4 minutes.

### Variations:

* Leave out the chouriço for a vegetarian soup, and add 1 tsp smoked paprika.
* Use spring greens or curly kale if collards are unavailable.$t$, 4, 'caldo-verde', 45, ARRAY['portuguese']::text[], ARRAY['soups','sausages']::text[]),
  (3, $t$Roasted Butternut Squash Soup$t$, $t$Velvety squash soup made by roasting the vegetables first, so they taste sweet and nutty rather than watery.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAvSB3RlxQ5bLMZBVRxTcoiUzAKrSkJspy0q7a', $t$Butternut squash soup is at its best when the vegetables are roasted first. The oven caramelises the squash, onion and garlic, turning a watery soup into one that tastes sweet, nutty and deep. A small amount of apple and a pinch of nutmeg round it out, and a swirl of cream gives it a velvety finish.

**Prep:** 15 min · **Cook:** 50 min

### Equipment:

* Large roasting tray
* Large saucepan (3 litre)
* Stick blender or standard blender
* Sharp, heavy knife for the squash

### Ingredients:

* 1 large butternut squash (about 1.2 kg), peeled, deseeded and cut into 3 cm chunks (about 800 g prepared)
* 1 large onion (about 200 g), cut into wedges
* 1 medium carrot (about 120 g), cut into chunks
* 1 small eating apple (about 130 g), peeled, cored and quartered
* 4 garlic cloves (about 20 g), unpeeled
* 3 tbsp (45 ml) olive oil
* 1 tsp (2 g) ground cumin
* 1/4 tsp (0.5 g) freshly grated nutmeg
* 1 tsp (6 g) fine salt, plus more to taste
* 1/2 tsp (1 g) freshly ground black pepper
* 900 ml hot vegetable or chicken stock
* 60 ml double cream, plus extra to serve (optional)
* 2 tbsp (about 20 g) pumpkin seeds, toasted, to garnish

### Instructions:

1. Heat the oven to 200°C (180°C fan) and place a rack in the middle. Toss the squash, onion, carrot and apple with the oil, cumin, nutmeg, salt and pepper in the roasting tray. Add the garlic cloves, unpeeled, to the tray.
2. Spread everything in a single layer, so it roasts rather than steams. Use two trays if needed.
3. Roast for 35–40 minutes, turning once halfway, until the squash is very tender and the edges are browned and caramelised.
4. Squeeze the soft garlic from its skins into the saucepan. Add all the roasted vegetables and any sticky juices, scraping the tray.
5. Pour in 700 ml of the stock and bring to a gentle simmer over medium heat. Cook for 5 minutes to marry the flavours.
6. Purée with the stick blender for 1–2 minutes, until completely smooth. Add the remaining stock a little at a time, until the soup flows thickly from the spoon.
7. Stir in the cream, if using, and warm over low heat for 2 minutes. Do not boil after adding cream.
8. Taste and adjust the salt and pepper. If the soup tastes flat, add a squeeze of lemon juice or a few drops of sherry vinegar.
9. Ladle into bowls and top with a swirl of cream and toasted pumpkin seeds.

### Tips:

* Cut the vegetables the same size so they roast evenly.
* Do not overcrowd the tray, or the vegetables will steam and the soup will taste bland.
* For a vegan version, use coconut milk or leave out the cream.
* A 1/2 tsp smoked paprika or a spoonful of curry paste in the roasting oil gives a different character.

### Make ahead and storage:

* Keeps for 4 days in the fridge and 3 months in the freezer, without the cream.
* Reheat gently, adding a splash of stock for 8–10 minutes.

### Variations:

* Add a thumb of fresh ginger (15 g) to the roasting tray for a warming kick.
* Replace the squash with pumpkin or sweet potato.

### To serve:

* With crusty sourdough or cheese on toast for a hearty lunch.
* Top with crisp sage leaves fried in 1 tbsp butter for 30 seconds, until crisp and dark green, or a spoonful of chilli oil for a warmer finish.$t$, 4, 'butternut-squash-soup', 65, ARRAY['american']::text[], ARRAY['soups','lunch','vegetarian']::text[]),
  (4, $t$Tortilla Española$t$, $t$Thick Spanish omelette of potatoes and onion cooked slowly in olive oil, then set until just tender in the middle.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAhOu5A6SatcgYn0VMDQwXqzsx39HjpZThd28o', $t$Tortilla española is Spain's thick potato and onion omelette, a fixture of every bar counter and picnic. The potatoes are poached slowly in plenty of olive oil until silky, then bound with beaten egg and cooked until set outside and still tender and creamy in the middle. The flip, using a plate, looks daunting but takes seconds once the omelette is ready.

**Prep:** 15 min · **Cook:** 35 min · **Rest:** 5 min

### Equipment:

* 24 cm non-stick frying pan, with sloping sides
* Large flat plate, slightly larger than the pan
* Large bowl
* Slotted spoon

### Ingredients:

* 700 g waxy potatoes (such as Charlotte or Desirée), peeled and thinly sliced, about 3 mm thick
* 1 large onion (about 200 g), halved and thinly sliced
* 150 ml olive oil (mild extra virgin), plus 1 tbsp for finishing
* 6 large eggs
* 1 1/2 tsp (9 g) fine salt, divided

### Instructions:

1. Season the potato and onion slices with 1 tsp of the salt in a large bowl and toss, so the slices are evenly seasoned.
2. Heat the 150 ml oil in the frying pan over medium heat for 2 minutes. The oil is ready when a slice of potato sizzles gently.
3. Add the potatoes and onions in layers. Cook for 18–20 minutes over medium-low heat, turning every 3–4 minutes with the slotted spoon, until the potatoes are completely tender and just breaking up, but not browned. The oil should bubble softly, not fry.
4. Meanwhile, beat the eggs with the remaining 1/2 tsp salt in the large bowl for about 1 minute, until uniform and slightly frothy.
5. Drain the potato mixture in a sieve set over a bowl, saving the oil. Tip the warm potatoes into the beaten eggs and mix gently. Leave for 5 minutes, so the potato absorbs some egg.
6. Wipe the pan clean, add 1 tbsp of the reserved oil and heat over medium heat for 1 minute. Pour in the mixture and spread flat.
7. Cook for 4–5 minutes, shaking the pan, and running a spatula around the edges to tuck in a neat shape, until the underside is golden and the edges look set but the top is still wet.
8. Put the plate over the pan. Holding firmly with a cloth, flip the pan over so the tortilla drops onto the plate. Add another 1 tsp oil to the pan, and slide the tortilla back in, uncooked side down.
9. Tuck in the edges with the spatula and cook for 3–4 minutes, until golden. The centre should still be soft and slightly wobbly.
10. Slide onto a clean plate and rest for 5 minutes. Serve warm or at room temperature, cut into 6 wedges.

### Tips:

* Cook the potatoes gently. Browning gives a different, crisper tortilla.
* A slightly runny centre (jugosa) is traditional. For a firmer one, cook 2 minutes longer on each side.
* Reserve the strained oil; it can be reused for frying.
* If the tortilla sticks, the pan was not hot enough or lacked oil.

### Make ahead and storage:

* Keeps for 3 days in the fridge, wrapped. It tastes better at room temperature, so take it out 30 minutes before serving.
* Do not freeze.

### Variations:

* Leave out the onion for a purist version.
* Stir in 100 g chorizo, 100 g peas or roasted red pepper before adding the eggs.$t$, 6, 'tortilla-espanola', 55, ARRAY['spanish']::text[], ARRAY['lunch','appetisers','vegetarian']::text[]),
  (5, $t$Bánh Mì$t$, $t$Crisp Vietnamese baguette filled with lemongrass pork, quick-pickled carrot and daikon, cucumber, coriander and chilli.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAucgCXriLFnEQ5m8WlN9OXHKoTAp0gPuGweBr', $t$Bánh mì is Vietnam's answer to the French baguette: a thin, crackly roll stuffed with grilled pork, tangy pickles, herbs and a smear of mayonnaise. This version uses lemongrass pork, which caramelises quickly in a hot pan. The pickles and the marinade both need 30 minutes, so make them side by side while you prepare everything else.

**Prep:** 20 min · **Cook:** 10 min · **Rest:** 30 min

### Equipment:

* Large heavy frying pan or cast-iron griddle pan
* Sharp knife for slicing the pork thinly
* Baking tray
* Two medium bowls and a lidded jar for the pickles

### Ingredients:

**For the quick pickles:**

* 150 g carrot, peeled and cut into thin matchsticks
* 150 g daikon (mooli), peeled and cut into thin matchsticks
* 120 ml rice vinegar
* 120 ml warm water
* 2 tbsp (25 g) caster sugar
* 1 tsp (5 g) fine salt

**For the pork:**

* 500 g pork shoulder steaks, trimmed and sliced 5 mm thick
* 2 lemongrass stalks, outer leaves removed, tender part finely chopped
* 3 garlic cloves, finely chopped
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (15 ml) soy sauce
* 1 tbsp (15 g) soft brown sugar
* 2 tbsp (30 ml) neutral oil, divided

**To assemble:**

* 4 small, light baguettes (about 100 g each)
* 80 g mayonnaise
* 1/2 cucumber (about 150 g), cut into long thin strips
* 1 red chilli, thinly sliced
* 30 g fresh coriander, with stems, roughly torn

### Instructions:

1. Whisk the vinegar, warm water, sugar and salt in a bowl until the sugar and salt have dissolved. Pack the carrot and daikon into a jar, pour over the liquid so it covers them and leave for 30 minutes.
2. Freeze the pork steaks for 15 minutes if you have time, since firm meat is easier to slice thinly. Slice across the grain into strips about 5 mm thick.
3. Mix the pork with the lemongrass, garlic, fish sauce, soy sauce, brown sugar and half the oil. Massage with your hands for 1 minute, then leave to marinate for 30 minutes.
4. Heat the oven to 200°C (180°C fan) and put a baking tray on the middle shelf. Prepare the cucumber, chilli and coriander while the pork marinates.
5. Warm the baguettes on the tray for 4–5 minutes, until the crust crackles when squeezed and the crumb is hot. Do not let them colour.
6. Heat a large frying pan over high heat for 2 minutes until very hot. Add half the remaining oil, then half the pork spread in a single layer.
7. Cook for 2–3 minutes per side without moving it, until browned and slightly charred at the edges and no pink remains inside. Tip onto a plate and repeat with the remaining oil and pork, wiping out the pan if the marinade has burnt.
8. Split each baguette along one side, leaving the other side as a hinge. Pull out a little of the soft crumb to make room for the filling, then spread the inside of both halves with mayonnaise.
9. Drain the pickles well. Layer the pork in each baguette with a generous handful of pickles, the cucumber, chilli and coriander. Eat straight away while the bread is still crisp.

### Tips:

* Slice the pork thinly and cook it in two batches. Crowding the pan steams the meat instead of browning it.
* Light, airy baguettes with a thin crust work best. A dense sourdough loaf makes the roll hard work to bite through.
* Dry the pickles on kitchen paper after draining so they do not make the bread soggy.
* Add a few drops of chilli sauce or a spoonful of pâté under the mayonnaise for a more traditional filling.

### Make ahead and storage:

* The pickles keep in a sealed jar in the fridge for up to 2 weeks and are good on rice bowls and salads.
* Marinated raw pork keeps in the fridge for up to 24 hours. Cooked pork keeps for 2 days and can be reheated in a hot pan for 2 minutes.

### Variations:

* For a vegetarian version, marinate 400 g pressed firm tofu in slices, use soy sauce instead of fish sauce and fry for 3–4 minutes per side until golden.$t$, 4, 'banh-mi', 60, ARRAY['vietnamese']::text[], ARRAY['sandwiches-wraps-and-rolls','lunch','pork']::text[]),
  (6, $t$Fresh Spring Rolls (Gỏi Cuốn)$t$, $t$Soft rice-paper rolls with prawns, rice noodles and herbs, served with a warm peanut and hoisin dip.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA0qpsbvU1e2gCLDXqYJMbkEZwR5j8Gn7K6uTf', $t$Gỏi cuốn are the cool, unfried spring rolls of southern Vietnam: soft rice paper wrapped around prawns, rice noodles, lettuce and plenty of herbs. They taste fresh and light, and the warm peanut and hoisin dip gives them richness. Rolling gets easier with practice, so the first one or two may be loose, but by the third you will have the knack.

**Prep:** 35 min · **Cook:** 10 min

### Equipment:

* Wide, shallow dish for soaking the wrappers
* Large board or clean work surface
* Medium saucepan or kettle
* Clean damp tea towel

### Ingredients:

**For the rolls:**

* 12 rice paper wrappers (22 cm)
* 300 g cooked, peeled king prawns
* 100 g dried thin rice vermicelli
* 1 small soft lettuce (about 150 g), leaves separated and tough ribs removed
* 1 large carrot (about 120 g), peeled and cut into thin matchsticks
* 1/2 cucumber (about 150 g), deseeded and cut into thin strips
* 20 g fresh mint leaves
* 20 g fresh coriander, leaves and tender stems

**For the peanut dip:**

* 80 g smooth peanut butter
* 3 tbsp (45 ml) hoisin sauce
* 1 tbsp (15 ml) lime juice
* 80 ml hot water
* 1 tbsp (10 g) roasted peanuts, finely chopped
* 1 tsp chilli sauce, optional

### Instructions:

1. Bring a kettle of water to the boil. Put the vermicelli in a heatproof bowl, cover with boiling water and leave for 5 minutes, or for the time on the packet, until soft and white with no hard core.
2. Drain the noodles, rinse under cold running water to stop them cooking and shake dry. Snip through them a few times with scissors so they are easy to roll.
3. Cut the prawns in half lengthways. Lay out the lettuce, noodles, carrot, cucumber, herbs and prawns in rows within reach of your board.
4. Whisk the peanut butter, hoisin, lime juice and hot water until smooth and the consistency of double cream. Add a little more hot water if it is too thick. Stir in the chilli sauce if using and scatter over the peanuts.
5. Fill a wide dish with warm tap water. Dip one wrapper in for about 5 seconds, until it just begins to soften but still feels slightly firm. It keeps softening on the board.
6. Lay the wrapper on a clean, damp board. Put a lettuce leaf on the lower third, then a small handful of noodles, some carrot and cucumber, and a few mint and coriander leaves.
7. Fold the bottom edge up over the filling and tuck it in tightly. Fold in the two sides, then roll forward once.
8. Lay 3 prawn halves, pink side down, in a row just above the roll, then continue rolling tightly to the end. The prawns show through the wrapper.
9. Place the finished roll on a plate under a damp tea towel and repeat with the remaining wrappers, keeping the rolls from touching.
10. Serve at room temperature with the dip, cutting each roll in half on the diagonal if you like.

### Tips:

* Overfilled rolls split. Keep the filling to a neat line about 8 cm long.
* Oversoaked wrappers tear and stick. If a wrapper feels sticky and floppy, discard it and start again.
* Rolls that touch will stick together. Leave a gap or put a lettuce leaf between them.

### Make ahead and storage:

* Rolls keep for up to 2 hours under a damp tea towel at room temperature. For longer, wrap each one in cling film and refrigerate for up to 24 hours, then let them stand for 10 minutes before eating.
* The dip keeps for 3 days in the fridge. Loosen it with a splash of hot water before serving.

### Variations:

* Swap the prawns for strips of fried tofu, or for sliced cooked chicken or pork, and use the same herbs.$t$, 4, 'fresh-spring-rolls', 45, ARRAY['vietnamese']::text[], ARRAY['appetisers','lunch','seafood']::text[]),
  (7, $t$Lahmacun$t$, $t$Thin, crisp Turkish flatbreads baked with a spiced lamb, tomato and pepper topping and rolled up with parsley and lemon.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAmpgVpo9Lm4OQxpB3SDaWbzsA1Y02w5lhXGnf', $t$Lahmacun is the thin, crisp Turkish flatbread topped with a spiced lamb, tomato and pepper paste. It is baked very hot and quickly, then rolled up around fresh parsley, red onion and lemon. The topping is blitzed to a spreadable paste, and the dough rolled paper-thin so the base crisps while the meat stays juicy.

**Prep:** 40 min · **Cook:** 30 min · **Rest:** 40 min

### Equipment:

* 2 large baking trays (or pizza stone) that fit into the oven
* Food processor
* Rolling pin
* Baking paper

### Ingredients:

**For the dough:**

* 400 g strong white bread flour, plus extra for dusting
* 7 g fast-action dried yeast
* 1 tsp (5 g) fine salt
* 1 tsp (4 g) caster sugar
* 240 ml lukewarm water
* 2 tbsp (30 ml) olive oil, plus extra for the bowl

**For the topping:**

* 300 g minced lamb (about 20% fat)
* 1 onion (about 150 g), quartered
* 1 red pepper (about 150 g), deseeded and roughly chopped
* 2 ripe tomatoes (about 200 g), deseeded and quartered
* 2 garlic cloves, peeled
* 20 g flat-leaf parsley, leaves and stems
* 2 tbsp (30 g) tomato purée
* 1 tsp sweet paprika
* 1 tsp ground cumin
* 1/2 tsp chilli flakes
* 1 tsp (5 g) fine salt

**To serve:**

* 1 small red onion (about 100 g), very thinly sliced
* 20 g flat-leaf parsley, leaves picked
* 1 lemon, cut into wedges

### Instructions:

1. Stir the flour, yeast, salt and sugar together in a large bowl. Add the water and oil and mix to a rough dough, then knead on a lightly floured surface for 8 minutes, until smooth and elastic.
2. Put the dough in an oiled bowl, cover and leave in a warm place for 40 minutes, until doubled in size.
3. Meanwhile, put the onion, pepper, tomatoes, garlic and parsley in a food processor and pulse until finely chopped but not liquid. Tip into a sieve and press out the excess juice, otherwise the base will be soggy.
4. Mix the drained vegetables with the lamb, tomato purée, paprika, cumin, chilli flakes and salt, working it with your hands until it forms a spreadable paste. Chill until needed.
5. Put two baking trays upside down in the oven and heat to 250°C (230°C fan), or as high as it will go, for at least 20 minutes.
6. Knock back the dough and divide it into 4 equal pieces (about 150 g each). On a floured surface, roll each one into an oval or round about 3 mm thick, as thin as you can without tearing.
7. Spread a quarter of the topping thinly over each base, right to the edge, in a layer about 3 mm thick. Work on baking paper so you can slide each one onto the hot tray.
8. Bake 2 lahmacun at a time on the hot trays for 6–8 minutes, until the edges are golden and crisp and the lamb is cooked through and slightly browned in places. Repeat with the other two.
9. Top each with red onion and parsley, squeeze over lemon, roll up and eat straight away.

### Tips:

* A thin layer of topping is essential. Thick meat stays raw in the middle and makes the base soggy.
* If the base puffs up, press it down gently with a spatula. It will crisp as it settles.
* Bake on the top shelf so the base crisps without drying the topping.

### Make ahead and storage:

* The topping keeps in the fridge for 24 hours. Cooked lahmacun keep for 2 days in the fridge, or freeze for up to 2 months. Reheat in a hot oven or dry frying pan for 3–4 minutes.

### Variations:

* For a vegetarian version, replace the lamb with 200 g finely chopped walnuts and an extra tablespoon of tomato purée.$t$, 4, 'lahmacun', 110, ARRAY['turkish']::text[], ARRAY['lunch','mince','lamb','bread']::text[]),
  (8, $t$Nasi Goreng$t$, $t$Indonesian fried rice, dark and savoury from sweet soy sauce and shrimp paste, topped with a crisp fried egg.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAUPQEIS9X6EFcIVOa4MrCtqfRWlgQhKx8LzHs', $t$Nasi goreng is Indonesia's everyday fried rice, built on kecap manis, shallots, garlic and chilli and topped with a fried egg. It was invented to use up leftover rice, and cold, dry rice is essential here: freshly cooked rice turns gluey. The whole dish cooks in 10 minutes once the paste is made, so have everything chopped before you begin.

**Prep:** 15 min · **Cook:** 10 min

### Equipment:

* Large wok or heavy frying pan
* Small non-stick frying pan for the eggs
* Small food processor or pestle and mortar

### Ingredients:

**For the paste:**

* 3 shallots (about 100 g), roughly chopped
* 3 garlic cloves, peeled
* 2 red chillies, roughly chopped
* 1 tsp (5 g) shrimp paste, optional
* 1 tbsp (15 ml) neutral oil

**For the rice:**

* 400 g cooked and cooled long-grain rice (from about 160 g raw), preferably refrigerated overnight
* 2 tbsp (30 ml) neutral oil, divided
* 150 g cooked chicken or small raw prawns, optional
* 3 tbsp (45 ml) kecap manis
* 1 tbsp (15 ml) soy sauce
* 2 spring onions, thinly sliced
* 100 g frozen peas, thawed
* 2 large eggs, for frying
* Salt, to taste

**To serve:**

* 1/2 cucumber, sliced
* 1 tomato, cut into wedges
* 2 tbsp fried shallots, optional
* Prawn crackers, optional

### Instructions:

1. Break up the cold rice with your fingers so there are no clumps. Mix the kecap manis and soy sauce in a small cup and have the peas, spring onions and chicken or prawns ready by the stove.
2. Blitz the shallots, garlic, chillies and shrimp paste with the 1 tbsp oil to a coarse paste, or pound it in a mortar.
3. Heat 1 tbsp of the cooking oil in a wok over medium-high heat. Fry the paste for 2 minutes, stirring constantly, until it smells fragrant and the raw edge has gone.
4. Add the chicken or prawns, if using. Stir-fry for 2 minutes for raw prawns until pink, or 1 minute for cooked chicken until hot.
5. Turn the heat to high. Add the rice and stir-fry for 3 minutes, pressing out clumps with the back of a spatula, until the grains are hot and separate.
6. Pour in the sauce and add the peas. Toss for 1–2 minutes until the rice is evenly dark brown and a few grains catch and crisp. Add the spring onions and taste for salt.
7. While the rice finishes, heat the remaining oil in a small frying pan over medium-high heat. Crack in the eggs and fry for 2–3 minutes, spooning hot oil over the whites, until the edges are lacy and brown and the yolk is still runny.
8. Divide the rice between two plates, top each with a fried egg and serve with cucumber, tomato, fried shallots and prawn crackers.

### Tips:

* Cook rice a day ahead and spread on a tray to cool, then chill. Or spread freshly cooked rice thinly and chill for 1 hour.
* Without kecap manis, simmer 3 tbsp soy sauce with 1 tbsp brown sugar for 1 minute.
* Keep the heat high and avoid overloading the pan so the rice fries instead of steaming.

### Make ahead and storage:

* The paste keeps for 3 days in the fridge or 1 month in the freezer. Leftover rice keeps for 1 day in the fridge and must be reheated until piping hot.

### Variations:

* Omit the chicken and shrimp paste, and add 150 g firm tofu or extra vegetables for a vegetarian dish.$t$, 2, 'nasi-goreng', 25, ARRAY['indonesian']::text[], ARRAY['rice','dinner','lunch']::text[]),
  (9, $t$Caesar Salad$t$, $t$Crisp romaine, garlicky croutons and Parmesan in a proper anchovy and lemon dressing, made in one bowl.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAUJjkXg9X6EFcIVOa4MrCtqfRWlgQhKx8LzHs', $t$Caesar salad was created in Tijuana in the 1920s and is built on crisp cos lettuce, garlicky anchovy dressing, crunchy croutons and a shower of Parmesan. This version uses a soft-boiled egg yolk and mayonnaise to make the dressing creamy without any raw egg. The croutons are baked in the oven, so there is nothing to fry.

**Prep:** 15 min · **Cook:** 15 min

### Equipment:

* Baking tray
* Small saucepan
* Large salad bowl
* Small food processor or bowl and whisk

### Ingredients:

**For the croutons:**

* 3 thick slices of day-old white bread or ciabatta (about 150 g), cut into 2 cm cubes
* 2 tbsp (30 ml) olive oil
* 1 garlic clove, crushed
* 1/4 tsp fine salt

**For the dressing:**

* 1 large egg
* 4 anchovy fillets in oil, drained
* 1 small garlic clove, grated
* 3 tbsp (45 g) mayonnaise
* 1 tbsp (15 ml) lemon juice, plus more to taste
* 1 tsp Dijon mustard
* 1 tsp Worcestershire sauce
* 3 tbsp (45 ml) extra virgin olive oil
* 30 g Parmesan, finely grated
* Freshly ground black pepper

**For the salad:**

* 2 large cos or romaine lettuces (about 600 g), outer leaves discarded
* 30 g Parmesan, shaved with a vegetable peeler

### Instructions:

1. Heat the oven to 200°C (180°C fan). Toss the bread cubes with the olive oil, garlic and salt on a baking tray.
2. Bake for 10–12 minutes, shaking the tray halfway, until the croutons are golden and crisp all the way through. Leave to cool on the tray.
3. Meanwhile, bring a small pan of water to a rolling boil. Lower in the egg and boil for 6 minutes, then cool under cold running water for 1 minute and peel. The white should be set with a soft, jammy yolk.
4. Mash the anchovies and garlic to a paste with the back of a fork, or blitz them in a small food processor. Add the egg yolk and white, mayonnaise, lemon juice, mustard and Worcestershire sauce and mix until smooth.
5. Whisk or blend in the olive oil in a thin stream until the dressing is thick and creamy. Stir in the grated Parmesan and season generously with pepper. Add salt only if needed, since the anchovies and cheese are salty. Loosen with 1–2 tsp of cold water if it is too thick.
6. Separate the lettuce leaves, wash and dry them thoroughly, then tear any large ones into bite-sized pieces. Wet leaves will water down the dressing.
7. Put the lettuce in a large bowl, add the dressing and toss with your hands until every leaf is lightly coated.
8. Add the croutons and half the shaved Parmesan and toss once more. Divide among four plates and finish with the remaining Parmesan and a grind of pepper.

### Tips:

* Dress the salad just before serving, or the leaves wilt and the croutons go soft.
* Keep the lettuce in the fridge until the last moment. Cold, dry leaves stay crisp.
* The soft-boiled egg is cooked, but pregnant women and young children may prefer to leave out the yolk and use extra mayonnaise.

### Make ahead and storage:

* The dressing keeps for 2 days in a covered jar in the fridge.
* Croutons keep for 3 days in an airtight tin. Re-crisp them for 3 minutes in a hot oven if they have softened.

### Variations:

* For a main course, top each portion with 1 sliced grilled chicken breast (about 150 g), cooked for 6–7 minutes per side until the juices run clear and the internal temperature reaches 75°C.$t$, 4, 'caesar-salad', 30, ARRAY['american']::text[], ARRAY['salads','lunch']::text[]),
  (10, $t$Salade Niçoise$t$, $t$A full meal from the south of France: tuna, eggs, green beans, tomatoes and olives with a mustard and anchovy dressing.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAOuOOtV2g6xYLQNuXPicv3s4hOZrfotUmBHTM', $t$Salade niçoise comes from Nice and is made from tuna, eggs, anchovies, tomatoes, olives and tender green beans. Purists leave out cooked potatoes, but they make the salad more filling and most people expect them. The key is to cook each element correctly and dress the warm potatoes so they absorb the vinaigrette.

**Prep:** 15 min · **Cook:** 20 min

### Equipment:

* Two medium saucepans
* Large platter or wide shallow bowl
* Jar with a lid for the dressing

### Ingredients:

**For the vinaigrette:**

* 1 small shallot (about 30 g), very finely chopped
* 1 tbsp (15 ml) red wine vinegar
* 1 tsp Dijon mustard
* 5 tbsp (75 ml) extra virgin olive oil
* Salt and black pepper

**For the salad:**

* 400 g small waxy potatoes (such as Charlotte), scrubbed
* 200 g fine green beans, trimmed
* 4 large eggs
* 2 x 145 g tins of tuna in olive oil, drained
* 4 ripe tomatoes (about 400 g), cut into wedges
* 1 small cos or butter lettuce, leaves separated
* 80 g Niçoise or Kalamata olives
* 8 anchovy fillets in oil, drained
* 1 tbsp capers, drained
* A few basil leaves

### Instructions:

1. Put the potatoes in a pan of cold salted water, bring to the boil, then simmer for 15–18 minutes, until a knife slides in without resistance. Fill a large bowl with iced water for the beans and eggs.
2. Shake the shallot, vinegar, mustard, olive oil and a good pinch of salt and pepper together in a jar. Taste on a lettuce leaf and adjust. Leave for a few minutes so the shallot softens.
3. When the potatoes have about 8 minutes left, lower the eggs into a separate pan of boiling water and cook for exactly 8 minutes for just-set yolks with a slightly soft centre.
4. Two minutes before the eggs are ready, drop the beans into the boiling egg water and cook for 3–4 minutes, until bright green and tender but still snappy. Lift the eggs out with a slotted spoon into the iced water. Drain the beans and add them to the iced water as well.
5. Drain the potatoes, slice them in half or thickly, and toss them while still warm with 2 tbsp of the vinaigrette. Season with salt and leave to cool slightly.
6. Peel the eggs under a trickle of water and cut them into quarters. Drain the beans and pat dry.
7. Spread the lettuce over a platter. Arrange the potatoes, beans, tomatoes, eggs, olives, anchovies and tuna in separate piles over the top.
8. Season the tomatoes with salt, scatter over the capers and basil, and drizzle with the remaining dressing. Bring the platter to the table and toss at the table.

### Tips:

* Use good tuna in olive oil, not water. It tastes far better and stays moist.
* Salt the tomatoes only when you plate them, or they release water and dilute the dressing.
* Cook the potatoes until just tender. Overcooked potatoes break up when tossed.

### Make ahead and storage:

* Cook the potatoes, eggs and beans up to a day ahead and keep them in the fridge. Bring the potatoes to room temperature before assembling.
* Dressed leftovers keep for 1 day in the fridge, though the lettuce will wilt.

### Variations:

* For fresh tuna, sear two 150 g tuna steaks in a very hot pan for 1–2 minutes per side, so they stay pink in the middle.$t$, 4, 'salade-nicoise', 35, ARRAY['french']::text[], ARRAY['salads','lunch','seafood']::text[]),
  (11, $t$Tabbouleh$t$, $t$A bright Lebanese salad that is mostly parsley, with mint, tomato, a little bulgur and plenty of lemon.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAJ2D6ceqWEGKUIT1CnexfLsVlh79JwDXrcQq0', $t$Tabbouleh is the Lebanese parsley salad, and it is a salad of herbs, not grain. A small amount of fine bulgur is soaked in lemon juice and tomato juices, and the rest is a large amount of finely chopped flat-leaf parsley with mint, tomato and spring onion. The cut matters: parsley chopped finely with a sharp knife stays fluffy, while parsley that is bruised turns dark and soggy.

**Prep:** 20 min · **Rest:** 10 min

### Equipment:

* Very sharp chef's knife
* Salad spinner or clean tea towel
* Large mixing bowl

### Ingredients:

* 50 g fine bulgur wheat
* 4 ripe tomatoes (about 400 g), deseeded and finely diced
* 120 g flat-leaf parsley (about 4 large bunches), tough stems removed
* 30 g fresh mint leaves (from about 1 large bunch)
* 4 spring onions (about 60 g), very thinly sliced
* 4 tbsp (60 ml) lemon juice (from about 2 lemons)
* 5 tbsp (75 ml) extra virgin olive oil
* 1 tsp (5 g) fine salt
* 1/2 tsp ground allspice
* Black pepper
* 2 baby gem lettuces, leaves separated, to serve

### Instructions:

1. Rinse the bulgur in a sieve under cold water for 30 seconds and drain well. Put it in a large bowl with the diced tomatoes, any tomato juice, half the lemon juice and the salt. Leave for 10 minutes, until the bulgur is tender enough to bite and has absorbed the liquid.
2. Wash the parsley and mint and dry them completely in a salad spinner or between tea towels. Wet herbs go slimy once chopped and dilute the dressing.
3. Bunch the parsley tightly and slice it as finely as you can, using a very sharp knife and a rocking motion. Chop the mint finely, but do not mince it to a paste.
4. Add the parsley, mint and spring onions to the bulgur and tomato.
5. Add the remaining lemon juice, olive oil, allspice and plenty of black pepper. Toss gently with a fork until everything is evenly coated.
6. Taste and adjust the salt and lemon so the salad is bright and sharp.
7. Serve straight away in a bowl surrounded by the lettuce leaves, using the leaves to scoop up spoonfuls.

### Tips:

* Use a sharp knife and chop the herbs just before serving. A blunt knife bruises the parsley and releases water.
* Deseed the tomatoes and let them drain slightly on kitchen paper if they are very juicy.
* Coarse bulgur needs about 30 minutes of soaking and should be cooked for 10 minutes first. Fine (grade 1) bulgur needs no cooking.

### Make ahead and storage:

* Keep the chopped herbs, tomatoes and bulgur mixture separate and dress up to 4 hours ahead. Cover and refrigerate.
* Dressed tabbouleh keeps for 1 day in the fridge but will lose its freshness.

### Variations:

* Add 1/2 diced cucumber for extra crunch, or use 100 g cooked, cooled quinoa instead of the bulgur for a gluten-free salad.
* Add 1/2 tsp ground sumac with the allspice for a more tart, fruity edge.

### To serve:

* Serve as part of a mezze with hummus, grilled meats and warm flatbreads. Spoon it into the lettuce cups at the table so the leaves stay crisp, and offer extra lemon wedges for anyone who likes it sharper.$t$, 4, 'tabbouleh', 30, ARRAY['lebanese']::text[], ARRAY['salads','sides','lunch','vegetarian']::text[]),
  (12, $t$Simit$t$, $t$Turkish bread rings dipped in grape molasses and rolled in toasted sesame, with a crisp shell and chewy middle.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA8CtkBmoJgzyYdhl9EOtCSKX6AZanriLNopF2', $t$Simit are Turkey's street-corner bread rings, sold from carts in Istanbul and eaten with tea and white cheese. A dip in grape molasses and a roll in toasted sesame seeds give them a deep golden, crackly crust over a chewy, slightly sweet middle. The dough is only lightly enriched, so the sesame seeds do most of the work.

**Prep:** 30 min · **Cook:** 20 min · **Rest:** 80 min

### Equipment:

* 2 large baking trays lined with baking paper
* Large mixing bowl and tea towel
* Wide shallow dish for the molasses
* Wide shallow dish for the sesame seeds
* Kitchen scales

### Ingredients:

**For the dough:**

* 500 g strong white bread flour, plus extra for dusting
* 7 g fast-action dried yeast
* 1 1/2 tsp (8 g) fine salt
* 1 tbsp (12 g) caster sugar
* 300 ml lukewarm water
* 2 tbsp (30 ml) neutral oil, plus extra for the bowl

**For the coating:**

* 80 ml grape molasses (pekmez) or pomegranate molasses
* 80 ml water
* 1 tbsp (8 g) plain flour
* 200 g sesame seeds

### Instructions:

1. Mix the flour, yeast, salt and sugar in a large bowl. Add the water and oil and stir to a shaggy dough, then knead on a lightly floured surface for 8–10 minutes, until smooth and elastic and no longer sticky.
2. Put the dough in an oiled bowl, cover with a tea towel and leave for 1 hour in a warm place, until doubled in size.
3. Toast the sesame seeds in a dry frying pan over medium heat for 3–4 minutes, stirring, until light golden and nutty. Tip into a wide dish and leave to cool.
4. Whisk the molasses, water and flour in a second dish until smooth. Heat the oven to 220°C (200°C fan) now, with a shelf in the middle and one in the top third.
5. Divide the dough into 8 equal pieces (about 100 g each). Roll each piece into a rope 50 cm long, then fold it in half and twist the two ends together into a spiral. Pinch the ends together to make a ring.
6. Dip each ring into the molasses mixture so it is coated all over, let the excess drip off, then roll in the sesame seeds and press so the seeds stick thickly.
7. Place the rings 5 cm apart on the lined trays and leave to rest for 20 minutes, until slightly puffy.
8. Bake for 18–20 minutes, swapping the trays halfway, until the simit are deep golden brown and sound hollow when tapped underneath.
9. Cool on a wire rack for 10 minutes. They are best warm.

### Tips:

* Knead properly: the dough should be firm enough to stretch into a rope without tearing.
* Press the sesame seeds firmly into the coating and shake off the excess, or loose seeds will burn on the tray.
* If the seeds start to darken too much, lower the oven by 10°C.

### Make ahead and storage:

* Simit are best on the day. Keep them in a paper bag for 1 day, then re-crisp for 5 minutes in a 180°C (160°C fan) oven.
* Freeze cooled simit for up to 2 months. Defrost, then reheat in the oven for 8 minutes.

### Variations:

* Replace half of the sesame seeds with 1 tbsp nigella seeds for a more savoury coating.
* Use a 50:50 mix of wholemeal and white flour for a nuttier ring, adding an extra 20 ml of water.

### To serve:

* Eat warm with feta, tomatoes and cucumber, or with cream cheese and olives for breakfast.$t$, 8, 'simit', 130, ARRAY['turkish']::text[], ARRAY['bread','breakfast','snacks','vegetarian']::text[]),
  (13, $t$Rosemary Focaccia$t$, $t$Deeply dimpled Italian flatbread with a crisp, oily base and an open, airy crumb. No kneading, just time.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAm4TkedLm4OQxpB3SDaWbzsA1Y02w5lhXGnfR', $t$Focaccia is the olive-oil-rich flatbread of Liguria, baked until golden and crisp on the base with an open, airy crumb. This is a high-hydration dough that needs only folding, not kneading. Pools of oil in the dimples and a salty, rosemary-scented crust are what make it taste like the real thing.

**Prep:** 20 min · **Cook:** 25 min · **Rest:** 3 hours 15 min

### Equipment:

* 23 x 33 cm baking tin or roasting tin
* Large mixing bowl and tea towel or shower cap
* Scales and a dough scraper
* Wire rack

### Ingredients:

**For the dough:**

* 500 g strong white bread flour
* 10 g (2 tsp) fine salt
* 7 g fast-action dried yeast
* 1 tsp (4 g) caster sugar
* 400 ml lukewarm water
* 6 tbsp (90 ml) extra virgin olive oil, divided

**For the topping:**

* 3 sprigs of fresh rosemary (about 10 g), leaves picked
* 1 tsp flaky sea salt
* 2 tbsp (30 ml) extra virgin olive oil
* 2 tbsp (30 ml) water mixed with 1 tbsp (15 ml) olive oil, for the brine, optional

### Instructions:

1. Mix the flour, salt, yeast and sugar in a large bowl. Add the water and 2 tbsp of the oil and stir with a wet hand for 2 minutes until there are no dry patches. The dough will be very sticky and wet.
2. Cover the bowl and leave for 30 minutes. Wet your hand, grab one side of the dough, stretch it up and fold it over to the middle. Turn the bowl and repeat 4 times to make a tidy ball. Cover again.
3. Repeat the stretch and fold twice more, at 30-minute intervals. The dough should become smoother and springier each time. After the last fold, leave it for 1 hour, until doubled in size and full of bubbles. The total first rise is about 2 hours.
4. Pour 3 tbsp of the oil into the baking tin and spread it over the base and sides. Tip the dough into the tin with a scraper, turn it once to coat with oil, then gently stretch it towards the corners. If it springs back, rest it for 10 minutes and try again.
5. Cover the tin and leave the dough for 1 hour 15 minutes, until puffy and jiggly and filling the tin. Heat the oven to 230°C (210°C fan) for the last 30 minutes, with a shelf in the middle.
6. Oil your fingers and press them firmly into the dough, right down to the tin, to make deep dimples all over. Drizzle with the remaining oil and the brine, if using, so the oil pools in the dimples.
7. Press the rosemary into the dough and scatter over the flaky salt.
8. Bake for 22–25 minutes, until the top is deep golden and the base is crisp when you lift a corner with a spatula.
9. Slide the focaccia out of the tin straight away onto a wire rack, so the base stays crisp, and leave it for 15 minutes before cutting.

### Tips:

* Do not add more flour. The wet dough gives the open crumb. Oiled hands and a wet scraper make it manageable.
* If the dough has not doubled, your kitchen is cool. Give it extra time rather than rushing the oven.
* Slow rise option: after the folds, chill the dough overnight in the fridge for up to 24 hours for better flavour, then continue from step 4, allowing 30 minutes longer for the second rise.

### Make ahead and storage:

* Focaccia is best on the day it is baked. Wrap leftovers in foil and keep for 2 days at room temperature, then refresh for 8 minutes in a 180°C (160°C fan) oven.
* Freeze sliced pieces for up to 2 months and reheat from frozen for 10–12 minutes.

### Variations:

* Replace the rosemary with 200 g halved cherry tomatoes and 50 g olives pressed into the dimples, or with thin slices of red onion.$t$, 8, 'focaccia', 240, ARRAY['italian']::text[], ARRAY['bread','sides','snacks','vegetarian']::text[]),
  (14, $t$Skillet Cornbread$t$, $t$American cornbread baked in a hot buttered pan for a crisp brown crust and a tender, slightly sweet crumb.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGApqVd4BHdH2bt4yJrGSDFxjvMgkAsZRIiqcn9', $t$Skillet cornbread is a staple of the American South, with a golden, crunchy crust from the hot cast-iron pan and a tender, moist crumb inside. This version is lightly sweet and made with buttermilk for tang and a good rise. It is made in one bowl and comes together in minutes.

**Prep:** 10 min · **Cook:** 25 min

### Equipment:

* 23 cm cast-iron skillet or ovenproof frying pan
* Mixing bowls and a whisk
* Oven gloves
* Wire rack

### Ingredients:

* 150 g fine cornmeal (polenta)
* 150 g plain flour
* 2 tbsp (25 g) caster sugar
* 2 tsp baking powder
* 1/2 tsp bicarbonate of soda
* 1 tsp (5 g) fine salt
* 2 large eggs, at room temperature
* 300 ml buttermilk, at room temperature
* 60 g unsalted butter, melted, plus 15 g for the pan
* 1 tbsp (15 ml) honey, optional

### Instructions:

1. Heat the oven to 220°C (200°C fan) and put the skillet on the middle shelf for 10 minutes, so it is very hot when the batter goes in.
2. In a large bowl, whisk the cornmeal, flour, sugar, baking powder, bicarbonate of soda and salt until evenly mixed.
3. In a jug, whisk the eggs, buttermilk, melted butter and honey, if using, until smooth.
4. Pour the wet ingredients into the dry and stir with a spatula until just combined. A few small lumps are fine. Overmixing makes the cornbread tough.
5. Carefully take the hot skillet out of the oven. Add the 15 g butter and swirl it around until melted and sizzling, coating the base and sides.
6. Pour in the batter straight away. It should sizzle as it hits the pan. Smooth the top gently.
7. Bake for 20–25 minutes, until the top is deep golden, the edges are pulling away from the pan and a skewer in the centre comes out clean.
8. Cool in the pan for 5 minutes, then cut into 8 wedges. Serve warm, straight from the pan or turned out onto a rack.

### Tips:

* Room-temperature eggs and buttermilk blend smoothly and do not cool the melted butter into lumps.

* A hot pan is what creates the crisp crust. Do not skip the preheating.
* Without buttermilk, mix 300 ml whole milk with 1 tbsp lemon juice and leave for 10 minutes.
* The handle will be very hot. Leave an oven glove over it until the skillet cools.
* Use fine cornmeal for a smooth crumb. Coarse polenta gives a gritty, crumbly result.

### Make ahead and storage:

* Cornbread is best on the day. Keep leftovers wrapped for 2 days at room temperature, or freeze for up to 2 months. Reheat slices for 5 minutes in a 180°C (160°C fan) oven.

### Variations:

* Fold in 100 g grated mature Cheddar and 1 finely chopped jalapeño for a savoury version, or 150 g sweetcorn kernels for extra texture.

### To serve:

* Serve with chilli, barbecued meats, braised greens or soups, or simply with soft butter and a drizzle of honey. It is at its best within 30 minutes of leaving the oven, when the crust is still crunchy.$t$, 8, 'cornbread', 35, ARRAY['american']::text[], ARRAY['bread','sides','vegetarian']::text[]),
  (15, $t$Naan$t$, $t$Soft, blistered yoghurt flatbreads cooked in a very hot dry pan and brushed with garlic butter.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAUCAweDC9X6EFcIVOa4MrCtqfRWlgQhKx8LzH', $t$Naan is the soft, blistered Indian flatbread, traditionally slapped on the wall of a tandoor. At home a very hot frying pan gives a similar result: puffed, charred in spots and soft enough to tear. Yoghurt and a little oil keep the dough supple. Brush with garlic butter as each one comes off the pan.

**Prep:** 20 min · **Cook:** 15 min · **Rest:** 1 hour

### Equipment:

* Large cast-iron or heavy frying pan with a lid
* Rolling pin
* Mixing bowl and tea towel
* Pastry brush

### Ingredients:

**For the dough:**

* 300 g strong white bread flour, plus extra for dusting
* 7 g fast-action dried yeast
* 1 tsp (4 g) caster sugar
* 1/2 tsp bicarbonate of soda
* 1 tsp (5 g) fine salt
* 120 ml lukewarm water
* 100 g natural yoghurt, at room temperature
* 2 tbsp (30 ml) neutral oil, plus extra for the bowl

**For brushing:**

* 40 g butter, melted
* 1 garlic clove, finely grated
* 1 tbsp chopped fresh coriander
* 1 tsp nigella or black onion seeds, optional

### Instructions:

1. Stir the flour, yeast, sugar, bicarbonate of soda and salt together in a bowl. Add the water, yoghurt and oil and mix to a soft, slightly sticky dough.
2. Knead on a lightly floured surface for 8 minutes, until the dough is smooth and springy and springs back when poked.
3. Put the dough in a lightly oiled bowl, cover and leave in a warm place for 1 hour, until doubled in size.
4. Mix the melted butter with the garlic and coriander in a small bowl and set aside.
5. Knock back the dough and divide it into 6 equal pieces (about 80 g each). Roll each into a ball, then cover with a tea towel for 5 minutes.
6. Heat a large frying pan over high heat for 3–4 minutes, until a sprinkle of flour browns within seconds.
7. Roll one ball into a teardrop shape about 5 mm thick and 20 cm long, dusting with flour as needed. Sprinkle with a few nigella seeds, if using, and press them in.
8. Lay the naan in the dry pan, seed side up. Cook for 1–2 minutes, until bubbles form on the top. Flip and cook for 1 minute, until charred in places.
9. Flip once more and cook for 30 seconds, then slide it onto a plate. Brush with the garlic butter and wrap in a tea towel to keep warm while you cook the rest.

### Tips:

* The pan must be very hot. A cooler pan gives pale, dry naan.
* If the dough shrinks back when rolling, cover it and rest for 5 minutes, then roll again.
* A lid on the pan for the first minute traps steam and helps the dough puff.
* Dough that is not elastic enough tears: knead for 2 more minutes.

### Make ahead and storage:

* Cooked naan keep for 2 days in an airtight bag, or freeze for up to 2 months. Reheat in a hot dry frying pan for 1 minute per side, or in a toaster.
* The risen dough can be chilled overnight in a covered, oiled bowl.

### Variations:

* For garlic and coriander naan, knead 2 tbsp chopped coriander into the dough before the rise.

* For stuffed naan, put 1 tbsp grated mozzarella or crumbled paneer in the centre of each ball, seal and roll out gently.

### To serve:

* Serve warm with curries, dal, kebabs or raita, tearing off pieces to scoop up the sauce.$t$, 6, 'naan', 95, ARRAY['indian']::text[], ARRAY['bread','sides','vegetarian']::text[]),
  (16, $t$Injera$t$, $t$Ethiopia's spongy, sour teff flatbread, which works as plate, cutlery and side dish. The batter ferments for two days first.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAvljJGMxQ5bLMZBVRxTcoiUzAKrSkJspy0q7a', $t$Injera is the spongy, sour flatbread of Ethiopia and Eritrea, made from teff and cooked on one side only, so that the top fills with tiny holes. Traditional injera ferments for 2 to 3 days. This faster version uses a little extra yeast and a short rest, and gives a mild tang and the characteristic eyes in about 45 minutes. It is a tricky batter to get right, so expect the first one to be a test. The recipe makes about 7 rounds.

**Prep:** 10 min · **Cook:** 15 min · **Rest:** 20 min

### Equipment:

* Large, flat non-stick frying pan or crêpe pan (about 28 cm) with a lid
* Blender or large jug and whisk
* Ladle or 150 ml measuring jug
* Clean tea towels

### Ingredients:

* 300 g teff flour
* 100 g plain flour
* 1 1/2 tsp fast-action dried yeast
* 1 tsp bicarbonate of soda
* 1 tsp (5 g) fine salt
* 650 ml lukewarm water
* 150 ml sparkling water, plus a little extra for thinning
* 1 tsp (5 ml) neutral oil, for the pan

### Instructions:

1. Blend or whisk the teff flour, plain flour, yeast and salt with the lukewarm water for 1 minute until completely smooth. The batter should be thinner than pancake batter, close to single cream.
2. Cover and leave in a warm place for 20 minutes, until it smells yeasty and is covered with small bubbles.
3. Stir in the bicarbonate of soda and the sparkling water. The batter will fizz. If it coats a spoon thickly, add sparkling water, 1 tbsp at a time, until it drips off easily.
4. Heat the frying pan over medium-high heat for 2 minutes, then wipe it with a little oil on kitchen paper. The pan is ready when a drop of water sizzles and evaporates.
5. Stir the batter and pour about 150 ml into the pan in a spiral from the outside in, swirling the pan so it covers the base in a thin even layer.
6. Cover the pan straight away and cook for 1–2 minutes, until the surface is covered with small holes and looks dry and matt. Do not flip it.
7. Slide the injera onto a clean tea towel, spongy side up, and leave to cool for 1 minute. The edges should lift easily.
8. Wipe the pan, re-oil lightly and cook the remaining batter, stirring it each time. Stack the injera between tea towels or lay them flat in a single layer to cool.
9. Serve at room temperature, folded or flat with stews.

### Tips:

* A runny batter is the key to the holes. If the injera comes out thick and cakey, thin the batter.
* If the surface stays wet after 2 minutes, the pan is too cool. If the base browns, it is too hot.
* Teff flour is sold in health food shops and larger supermarkets. Ivory teff is milder than brown.
* Do not stack warm injera or they will stick together.

### Make ahead and storage:

* Injera keep for 3 days wrapped in a tea towel inside a bag in the fridge, or freeze for up to 1 month. Bring to room temperature before using.

### Variations:

* Traditional injera uses 100% teff and a 2-day ferment. For a more sour flavour, leave the batter for 12 hours at room temperature, covered, then continue from step 3.

### To serve:

* Serve with doro wat, misir wat or any spicy lentil or vegetable stew, using the injera to scoop up the food.$t$, 6, 'injera', 45, ARRAY['ethiopian']::text[], ARRAY['bread','sides','vegetarian']::text[]),
  (17, $t$Chicken Satay with Peanut Sauce$t$, $t$Indonesian grilled chicken skewers in a turmeric and coriander marinade with a rich, lightly spicy peanut sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAPJsauj1p71nUljrkfORIqXSYbotLCB8Ev5iz', $t$Satay is Indonesia's best-known street food: strips of marinated meat threaded onto bamboo skewers and grilled over charcoal. The turmeric and coriander marinade gives the chicken a golden colour and gentle spice, while the peanut sauce is rich, nutty and slightly sweet. Thigh meat stays juicy over the high heat, and a one-hour marinade is enough.

**Prep:** 20 min · **Cook:** 10 min · **Rest:** 1 hour

### Equipment:

* 12 bamboo skewers, soaked in water for 30 minutes
* Griddle pan, grill or barbecue
* Small saucepan
* Shallow dish or bowl for marinating
* Foil, to protect the skewer ends

### Ingredients:

**For the skewers:**

* 600 g skinless, boneless chicken thighs, trimmed and cut into 2 cm wide strips
* 2 garlic cloves, grated
* 1 tbsp (15 g) fresh ginger, grated
* 1 tsp ground turmeric
* 2 tsp ground coriander
* 2 tbsp (30 ml) kecap manis or soy sauce
* 1 tbsp (15 g) soft brown sugar
* 1 tbsp (15 ml) neutral oil, plus extra for brushing
* 1/2 tsp fine salt

**For the peanut sauce:**

* 150 g crunchy peanut butter
* 200 ml coconut milk
* 1 tbsp (15 ml) kecap manis or soy sauce
* 1 tbsp (15 ml) lime juice
* 1 tsp (5 g) sambal oelek or chilli paste
* 1 tsp (5 g) soft brown sugar
* 2–4 tbsp (30–60 ml) water, to loosen

**To serve:**

* 1/2 cucumber, cut into chunks
* 1 small red onion, cut into wedges
* Cooked jasmine rice or lontong, optional

### Instructions:

1. Put the bamboo skewers in a shallow dish of water and leave for 30 minutes, so they do not burn on the grill.
2. Mix the garlic, ginger, turmeric, coriander, kecap manis, sugar, oil and salt in a large bowl. Add the chicken strips and turn them until coated. Cover and chill for 1 hour.
3. Thread the chicken onto the skewers in a ripple, pressing 4–5 strips onto each one and leaving the sharp ends free to hold. Wrap the bare ends in foil.
4. Make the sauce: warm the coconut milk in a small pan over low heat for 2 minutes. Whisk in the peanut butter, kecap manis, lime juice, sambal and sugar until smooth. Simmer gently for 3–4 minutes, stirring often, until thick and glossy. Loosen with water if needed. Keep warm.
5. Heat the griddle pan or grill to high for 3 minutes. Brush the skewers lightly with oil.
6. Cook the skewers for 3–4 minutes per side, turning once or twice, until charred at the edges and cooked through. The chicken should reach an internal temperature of 75°C and the juices should run clear.
7. Rest the skewers for 2 minutes and serve with the warm peanut sauce, cucumber and onion.

### Tips:

* Use thighs, not breast. They stay moist over a high heat.
* Cut the strips the same width so they cook evenly.
* The peanut sauce thickens on standing. Add a splash of hot water to loosen.
* Keep the skewer ends covered with foil, or they will scorch even if soaked.

### Make ahead and storage:

* The chicken can marinate for up to 24 hours in the fridge. Cook the same day.
* Sauce keeps for 4 days in the fridge. Reheat gently, adding water.
* Cooked skewers keep for 2 days in the fridge. Reheat in a 180°C (160°C fan) oven for 8 minutes.

### Variations:

* Use pork shoulder strips, or firm tofu pressed and cut into cubes for a vegetarian version.$t$, 4, 'chicken-satay', 90, ARRAY['indonesian']::text[], ARRAY['chicken','appetisers','dinner','grill-and-barbecue']::text[]),
  (18, $t$Buttermilk Fried Chicken Burger$t$, $t$Craggy, crunchy buttermilk chicken in a soft bun with pickles and a quick slaw.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAWj5DnpPaqyeSEXtUvsmphcrAxbnCNPKuRzkQ', $t$A buttermilk fried chicken burger is built on juicy thigh meat that has been marinated in spiced buttermilk, coated in a craggy, double-dipped seasoned flour crust and fried until deep golden. The buttermilk both tenderises the chicken and helps the coating cling. Serve it in a soft toasted bun with crunchy slaw and a spicy mayo.

**Prep:** 25 min · **Cook:** 25 min · **Rest:** 1 hour 50 min

### Equipment:

* Deep, heavy saucepan or deep-fat fryer
* Cooking thermometer
* Wire rack set over a baking tray
* 2 shallow dishes for coating
* Tongs

### Ingredients:

**For the chicken:**

* 4 boneless, skinless chicken thighs (about 600 g in total), flattened to an even 2 cm thickness
* 300 ml buttermilk
* 1 tsp (5 g) fine salt
* 1 tsp smoked paprika
* 1 tsp garlic powder
* 1/2 tsp cayenne pepper

**For the coating:**

* 200 g plain flour
* 2 tbsp (20 g) cornflour
* 1 tsp (5 g) fine salt
* 1 tsp smoked paprika
* 1 tsp garlic powder
* 1/2 tsp black pepper
* 1 litre neutral oil, for deep-frying

**For the slaw and spicy mayo:**

* 150 g white cabbage, finely shredded
* 1 carrot (about 100 g), grated
* 3 tbsp (45 g) mayonnaise
* 1 tbsp (15 ml) cider vinegar
* 4 tbsp (60 g) mayonnaise
* 1 tbsp hot sauce

**To serve:**

* 4 brioche burger buns, split and toasted
* Dill pickles

### Instructions:

1. Mix the buttermilk with the salt, paprika, garlic powder and cayenne in a large bowl or bag. Add the chicken, turn to coat, cover and chill for 1 hour 30 minutes, or up to 12 hours.
2. Mix the slaw ingredients (cabbage, carrot, 3 tbsp mayonnaise, vinegar and a pinch of salt) and set aside. In a separate small bowl, mix the 4 tbsp mayonnaise with the hot sauce.
3. Whisk the coating ingredients together in a shallow dish. Lift the chicken out of the buttermilk, let the excess drip off, then press it firmly into the flour. Dip it back into the buttermilk, then into the flour again, pressing to form craggy flakes.
4. Place on a wire rack and leave for 20 minutes. This helps the coating stick when frying.
5. Pour the oil into a deep pan to a depth of 6 cm and heat to 170°C. Check with a thermometer and keep it between 165–175°C.
6. Fry the chicken in two batches for 7–8 minutes, turning once, until deep golden brown. The internal temperature should reach 75°C.
7. Drain on a clean wire rack for 2 minutes and sprinkle with a little salt. Toast the buns in a dry pan for 1 minute.
8. Spread spicy mayo on both halves of each bun, add the chicken, a spoonful of slaw and pickles, and close the bun.

### Tips:

* Flatten the thighs to an even thickness so they cook through before the crust burns.
* Do not skip the 20-minute rest, since it keeps the coating from falling off.
* Keep the oil temperature steady. If it is too hot the crust burns before the inside is cooked.
* Fry no more than 2 pieces at a time.

### Make ahead and storage:

* Cooked chicken keeps for 2 days in the fridge. Reheat on a rack in a 200°C (180°C fan) oven for 12 minutes to re-crisp.

### Variations:

* For an oven-baked version, spray the coated chicken with oil and bake at 220°C (200°C fan) for 25 minutes, turning once.$t$, 4, 'fried-chicken-burger', 160, ARRAY['american']::text[], ARRAY['burgers','chicken','dinner']::text[]),
  (19, $t$Pizza with Prosciutto and Rocket$t$, $t$Crisp tomato and mozzarella pizza topped after baking with prosciutto, peppery rocket and shaved Parmesan.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAcxwovj03uSeETZdKDskL6fROPcMnXUBYhA5m', $t$This pizza is simple, with a thin base and a light tomato sauce. It is baked until the crust blisters, and then topped with salty prosciutto and peppery rocket added after baking, so they stay fresh. The dough rises for an hour, which gives it a chewy, open crumb. For the best crust, heat the oven to the maximum and bake on a preheated tray or stone.

**Prep:** 20 min · **Cook:** 25 min · **Rest:** 1 hour 15 min

### Equipment:

* Pizza stone or 2 heavy baking trays
* Rolling pin
* Baking paper
* Pizza peel or chopping board
* Large mixing bowl

### Ingredients:

**For the dough (makes 4 x 25 cm pizzas):**

* 500 g strong white bread flour (or "00" flour), plus extra for dusting
* 7 g fast-action dried yeast
* 1 1/2 tsp (8 g) fine salt
* 1 tsp (4 g) caster sugar
* 320 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the sauce and topping:**

* 200 g tinned chopped or passata tomatoes
* 1 garlic clove, crushed
* 1 tbsp (15 ml) olive oil
* 1/2 tsp dried oregano
* 250 g fresh mozzarella, drained and torn
* 8 slices of prosciutto (about 120 g)
* 60 g rocket
* 40 g Parmesan, shaved
* 1 tbsp (15 ml) extra virgin olive oil, to finish
* Salt

### Instructions:

1. Mix the flour, yeast, salt and sugar in a large bowl. Add the water and oil and mix to a rough dough, then knead on a floured surface for 8–10 minutes, until smooth and elastic.
2. Put the dough in a lightly oiled bowl, cover and leave in a warm place for 1 hour, until doubled in size.
3. Meanwhile, stir the tomatoes, garlic, oil, oregano and 1/2 tsp salt together in a bowl. Do not cook it. Tear the mozzarella and pat dry with kitchen paper.
4. Put the pizza stone or trays in the oven and heat to 250°C (230°C fan), or the highest setting, for at least 30 minutes.
5. Knock back the dough and divide into 4 balls (about 205 g each). Cover and rest for 15 minutes.
6. Roll or stretch one ball on a floured surface into a 25 cm round about 3 mm thick. Transfer onto a sheet of baking paper.
7. Spread over a quarter of the sauce, leaving a 1 cm border, and add a quarter of the mozzarella.
8. Slide the pizza, with the paper, onto the hot stone or tray (two at a time if you have two trays). Bake for 6–8 minutes, until the crust is puffed and charred in spots and the cheese is bubbling.
9. While they bake, prepare the next pizzas. Rest each baked pizza for 1 minute.
10. Top with prosciutto, a handful of rocket, shavings of Parmesan and a drizzle of extra virgin olive oil. Slice and eat straight away.

### Tips:

* The oven needs a proper preheat. A cooler oven gives a pale, bready base.
* Do not overload the base. Too much sauce or cheese makes it soggy.
* Stretch the dough gently with your hands rather than a rolling pin, if you like, for an airier crust.

### Make ahead and storage:

* The dough can be left in the fridge for up to 24 hours after the first rise. Bring it to room temperature for 30 minutes before shaping.
* Freeze the dough balls for up to 1 month. Defrost in the fridge overnight.

### Variations:

* Add a few fresh figs or a drizzle of honey for a sweet and salty finish.$t$, 4, 'pizza-prosciutto', 120, ARRAY['italian']::text[], ARRAY['pizza','dinner']::text[]),
  (20, $t$Brigadeiros$t$, $t$Brazil's birthday-party sweet: soft chocolate fudge balls made from condensed milk and rolled in sprinkles.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARskgRWzckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$Brigadeiros are the chocolate fudge truffles served at every Brazilian birthday party. They are made from only condensed milk, cocoa and butter, stirred on the hob until thick, then chilled, rolled and covered in chocolate sprinkles. The mixture is ready when you can draw a spoon through it and see the base of the pan for a couple of seconds. Wet, buttered hands make the rolling easy.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 1 hour

### Equipment:

* Medium non-stick saucepan
* Wooden spoon or silicone spatula
* Shallow dish or plate, buttered or lined
* Small paper cases, optional
* Shallow bowl for sprinkles

### Ingredients:

* 1 tin (397 g) sweetened condensed milk
* 30 g cocoa powder, sifted
* 30 g unsalted butter, plus extra for greasing your hands and the dish
* 1 pinch of fine salt
* 1 tsp vanilla extract, optional
* 100 g chocolate sprinkles

### Instructions:

1. Butter a shallow dish or plate and have the sprinkles ready in a bowl. Sift the cocoa to remove any lumps.
2. Put the condensed milk, cocoa, butter and salt in a non-stick saucepan and stir over low heat until smooth and melted together.
3. Cook over medium-low heat for 10–12 minutes, stirring constantly and scraping the bottom and corners, until the mixture thickens, turns glossy and is dark and fudgy.
4. The brigadeiro is ready when you drag a spoon across the base of the pan and the mixture takes 2–3 seconds to flow back together. It will look like a thick, shiny, soft fudge. Stir in the vanilla.
5. Pour the mixture into the buttered dish and spread it out. Leave to cool for 20 minutes at room temperature, then cover and chill for 40 minutes, until firm enough to roll.
6. Butter your hands lightly. Scoop up a level teaspoon (about 15 g) of the mixture and roll it into a smooth ball. Repeat to make about 20 balls.
7. Roll each ball in the sprinkles until coated all over. Put them in paper cases if using.
8. Serve at room temperature or slightly chilled.

### Tips:

* Stir constantly and keep the heat low, since condensed milk burns easily.
* If the mixture is too runny to roll after chilling, return it to the pan for a few more minutes. If it is too hard, it was overcooked, so stir in 1 tbsp milk.
* Use a non-stick pan so you can scrape the thick fudge off the base easily.
* Butter your hands before each batch of rolling.

### Make ahead and storage:

* Keep in an airtight container in a cool place for up to 3 days, or for 1 week in the fridge. Bring to room temperature before serving.
* Freeze the rolled brigadeiros, without sprinkles, for up to 1 month.

### Variations:

* Roll in desiccated coconut, chopped pistachios or cocoa powder instead of sprinkles. Replace the cocoa with 100 g white chocolate for a white version.$t$, 20, 'brigadeiros', 90, ARRAY['brazilian']::text[], ARRAY['desserts','snacks','vegetarian']::text[]),
  (21, $t$Kanelbullar$t$, $t$Swedish cinnamon buns with cardamom in the dough and crunchy pearl sugar on top.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAUXaJG79X6EFcIVOa4MrCtqfRWlgQhKx8LzHs', $t$Kanelbullar are Sweden's cinnamon buns, soft and fragrant with cardamom in the dough and a buttery cinnamon filling. They are less sweet and less sticky than the American kind, with no icing and just a sprinkle of pearl sugar on top. They are served at fika, the Swedish coffee break, and are best warm on the day they are baked.

**Prep:** 40 min · **Cook:** 20 min · **Rest:** 1 hour 30 min

### Equipment:

* 2 large baking trays lined with baking paper
* Rolling pin
* Large mixing bowl
* Small saucepan
* Pastry brush
* Sharp knife or dough scraper

### Ingredients:

**For the dough (makes 16 buns):**

* 250 ml whole milk
* 75 g unsalted butter, cubed
* 500 g strong white bread flour, plus extra for dusting
* 7 g fast-action dried yeast
* 50 g caster sugar
* 1 tsp ground cardamom (from about 12 pods, freshly ground)
* 1/2 tsp (3 g) fine salt
* 1 large egg

**For the filling:**

* 75 g unsalted butter, very soft
* 60 g soft light brown sugar
* 2 tsp ground cinnamon

**To finish:**

* 1 egg, beaten, for glazing
* 2 tbsp pearl sugar or crushed sugar cubes

### Instructions:

1. Warm the milk and butter in a small pan over low heat until the butter has melted and the mixture is just lukewarm, not hot. Do not let it boil.
2. Mix the flour, yeast, sugar, cardamom and salt in a large bowl. Add the milk mixture and egg and stir to a soft dough, then knead on a lightly floured surface for 8–10 minutes, until smooth and elastic.
3. Put the dough in a lightly oiled bowl, cover and leave in a warm place for 1 hour, until doubled in size.
4. Beat the filling ingredients together until smooth and spreadable.
5. Roll the dough out on a floured surface to a rectangle about 40 x 50 cm. Spread the filling evenly over the dough, right to the edges.
6. Fold the rectangle into thirds, like a letter. Roll it gently to 30 x 40 cm. Cut across into 16 strips, each about 2.5 cm wide.
7. Twist each strip several times and wind it into a knot or a spiral, tucking the end underneath. Place on the lined trays, 5 cm apart.
8. Cover and leave for 30 minutes, until puffy. Heat the oven to 220°C (200°C fan) towards the end.
9. Brush with beaten egg and sprinkle with pearl sugar. Bake for 10–12 minutes, until deep golden brown, swapping the trays halfway.
10. Cool on a wire rack for 10 minutes. Brush with a little warm milk for a soft finish, if you like.

### Tips:

* Keep the milk lukewarm. Hot milk kills the yeast.
* Do not add too much flour while rolling. The dough should stay soft.
* Bake at a high temperature for a short time to keep the buns soft.

### Make ahead and storage:

* Keep in an airtight tin for 2 days, or freeze for up to 2 months. Reheat from frozen at 180°C (160°C fan) for 8 minutes.
* The shaped buns can be left in the fridge overnight, covered. Bring to room temperature for 30 minutes before baking.

### Variations:

* Replace the cinnamon with 1 tsp ground cinnamon and 1/2 tsp ground cardamom in the filling, or make kardemummabullar using 2 tsp ground cardamom, with no cinnamon.$t$, 16, 'kanelbullar', 150, ARRAY['swedish']::text[], ARRAY['snacks','breakfast','bread','vegetarian']::text[]),
  (22, $t$Pastéis de Nata$t$, $t$Portuguese custard tarts with shatteringly crisp pastry and a scorched, cinnamon-scented filling.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGACU3XUFax2SH6QwKf3oNjuMVZlkr0UELviTpJ', $t$Pastéis de nata are the Portuguese custard tarts from Lisbon, with a shatteringly crisp, laminated shell and a silky, vanilla-and-lemon custard that is blistered and caramelised on top. This version takes a shortcut with ready-made puff pastry, rolled into a spiral so the layers stand up in the tin. The oven must be as hot as it will go, because the dark spots on the custard are the point.

**Prep:** 25 min · **Cook:** 25 min · **Rest:** 25 min

### Equipment:

* 12-hole muffin tin
* Medium saucepan
* Whisk and fine sieve
* Rolling pin
* Cling film
* Small bowl of water

### Ingredients:

**For the pastry:**

* 320 g all-butter puff pastry, in a block or ready-rolled sheet
* 20 g unsalted butter, very soft, for greasing the tin
* Plain flour, for dusting

**For the custard:**

* 250 ml whole milk
* 25 g plain flour
* 150 g caster sugar
* 100 ml water
* 1 cinnamon stick
* 2 strips of lemon zest
* 4 large egg yolks
* 1 tsp vanilla extract
* 150 ml double cream

**To serve:**

* Ground cinnamon and icing sugar, for dusting

### Instructions:

1. If using a ready-rolled sheet, unroll it and brush the surface lightly with water. Roll it up tightly from a short side into a log, like a Swiss roll. If using a block, roll it out to a 30 x 20 cm rectangle first. Wrap in cling film and chill for 20 minutes.
2. Grease the muffin tin with the soft butter. Slice the log into 12 equal discs, each about 2 cm thick.
3. Put one disc, cut side up, into each hole. Dip your thumb in water and press the pastry down from the centre, then up the sides, until it is a thin case about 3 mm thick that rises just above the rim. Chill the tin while you make the custard.
4. In a small bowl, whisk 3 tbsp of the milk with the flour to a smooth paste, then whisk in the remaining milk.
5. Put the sugar, water, cinnamon and lemon zest in a pan and heat gently without stirring for 4 minutes, until the sugar has dissolved and the syrup reaches 100°C. Discard the cinnamon and zest.
6. Pour the hot syrup in a thin stream into the milk mixture, whisking constantly. Whisk in the yolks, vanilla and cream until smooth, then pour through a sieve into a jug.
7. Heat the oven to 250°C (230°C fan), or its highest setting, with a shelf in the upper third, while the custard cools.
8. Pour the custard into the pastry cases, filling each one to three quarters full.
9. Bake for 12–15 minutes, until the pastry is deep golden and the custard has well-browned, almost burnt, spots on top. Keep a close eye on them after 10 minutes.
10. Cool in the tin for 5 minutes, then lift out onto a rack. Dust with cinnamon and icing sugar and eat warm or at room temperature.

### Tips:

* The tiny charred spots are normal and characteristic.
* Press the pastry thin at the bottom, so it crisps instead of staying doughy.
* Do not overfill the cases, or the custard will boil over.
* The custard may seem thin, but it sets in the oven.

### Make ahead and storage:

* Best on the day. Keep for 2 days in an airtight box and refresh for 5 minutes at 180°C (160°C fan).
* The pastry cases can be made and chilled in the tin up to 1 day ahead.

### Variations:

* Add a pinch of salt to the custard or finish with a tiny grating of nutmeg.$t$, 12, 'pasteis-de-nata', 75, ARRAY['portuguese']::text[], ARRAY['desserts','pies','vegetarian']::text[]),
  (23, $t$Chocolate Chip Cookies$t$, $t$Crisp-edged, chewy-centred cookies with browned butter and big pieces of dark chocolate.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAGBtgkq55BDAPomv6gpyJ8lSIZN3zeTcUXQMG', $t$These chocolate chip cookies have crisp, golden edges, soft and chewy centres and pockets of melted chocolate. Browned butter adds a toffee depth, and a rest in the fridge improves both the flavour and the texture, as the flour hydrates and the cookies spread less. Chop a bar of chocolate instead of using chips for puddles and shards.

**Prep:** 15 min · **Cook:** 20 min · **Rest:** 40 min

### Equipment:

* 2 large baking trays lined with baking paper
* Small saucepan
* Large mixing bowl and wooden spoon
* Ice cream scoop or tablespoon
* Wire rack

### Ingredients:

* 170 g unsalted butter
* 150 g soft dark brown sugar
* 100 g caster sugar
* 1 large egg plus 1 egg yolk, at room temperature
* 2 tsp vanilla extract
* 250 g plain flour
* 1/2 tsp bicarbonate of soda
* 1 tsp (5 g) fine salt
* 200 g dark chocolate (about 70%), chopped into chunks
* Flaky sea salt, to finish

### Instructions:

1. Melt the butter in a small pan over medium heat, swirling, for 5 minutes until it foams, smells nutty and turns golden with brown flecks. Pour into a large bowl, scraping in the brown bits, and cool for 10 minutes.
2. Whisk both sugars into the butter until smooth. Whisk in the egg, yolk and vanilla for 1 minute, until thick and glossy.
3. Sift the flour, bicarbonate of soda and salt over the bowl. Fold with a spatula until just combined, then stir in the chocolate.
4. Cover the bowl and chill the dough for 30 minutes, until firm enough to scoop.
5. Heat the oven to 190°C (170°C fan) and line two trays with baking paper.
6. Scoop the dough into 18 balls of about 45 g each, spaced 6 cm apart on the trays. Sprinkle each with a few flakes of sea salt.
7. Bake one tray at a time on the middle shelf for 10–11 minutes, until the edges are set and golden and the centres look slightly underdone and puffy.
8. Cool on the tray for 5 minutes, since the cookies continue to set, then transfer to a wire rack. Bake the second tray.

### Tips:

* Do not overbake. The cookies firm up as they cool.
* For wrinkled, bakery-style cookies, bang the tray once on the work surface when they come out of the oven.
* Weigh the flour. Too much flour makes dry, cakey cookies.
* Chilled dough bakes thicker, with a chewier centre.

### Make ahead and storage:

* Keep in an airtight tin for 4 days.
* Freeze the dough balls for up to 3 months and bake from frozen at 190°C (170°C fan) for 12–13 minutes.

### Variations:

* Replace 50 g of the chocolate with chopped toasted walnuts or pecans, or use milk chocolate for a sweeter cookie.$t$, 18, 'chocolate-chip-cookies', 75, ARRAY['american']::text[], ARRAY['biscuits-and-cookies','snacks','desserts','vegetarian']::text[]),
  (24, $t$Gingerbread Biscuits$t$, $t$Spiced cut-out biscuits that keep their shape in the oven, ready for icing or hanging on the tree.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGADjPrDISCVSQO5qt0hsc3FGjxyXrDWlbUn4iJ', $t$Gingerbread biscuits are crisp, spicy, golden cut-out biscuits, traditionally made at Christmas. Golden syrup and treacle give a deep, caramel flavour, and ginger, cinnamon and cloves provide the warmth. The dough must be chilled before rolling, and the biscuits baked until just firm at the edges so they stay slightly chewy in the centre.

**Prep:** 20 min · **Cook:** 20 min · **Rest:** 1 hour 10 min

### Equipment:

* 2 large baking trays lined with baking paper
* Rolling pin
* Biscuit cutters (about 7 cm)
* Small saucepan
* Electric whisk or wooden spoon
* Wire rack

### Ingredients:

**For the biscuits (makes about 30):**

* 350 g plain flour, plus extra for dusting
* 1 tsp bicarbonate of soda
* 2 tsp ground ginger
* 1 tsp ground cinnamon
* 1/4 tsp ground cloves
* 1/2 tsp fine salt
* 100 g unsalted butter, cold and cubed
* 100 g soft dark brown sugar
* 4 tbsp (80 g) golden syrup
* 1 tbsp (20 g) black treacle
* 1 large egg, lightly beaten

**To decorate, optional:**

* 150 g icing sugar mixed with 2–3 tbsp water, for piping

### Instructions:

1. Sift the flour, bicarbonate of soda, ginger, cinnamon, cloves and salt into a large bowl. Rub in the butter with your fingertips until the mixture looks like fine breadcrumbs.
2. Stir in the sugar. Warm the golden syrup and treacle in a small pan for 1 minute until runny, then pour into the bowl along with the egg.
3. Mix to a smooth, firm dough, using your hands at the end. Flatten into a disc, wrap and chill for 1 hour, until firm enough to roll.
4. Heat the oven to 190°C (170°C fan) and line two trays with baking paper.
5. Roll half the dough on a lightly floured surface to 4 mm thick, keeping the other half chilled. Cut out shapes with the cutters, re-rolling the offcuts once.
6. Place the biscuits on the trays 2 cm apart. Chill the cut-outs on the trays for 10 minutes if the dough has become soft.
7. Bake one tray at a time for 9–10 minutes, until the edges are firm and slightly darker, and the centre is just set.
8. Cool on the tray for 5 minutes, then transfer to a wire rack to crisp up fully.
9. Decorate with icing once completely cold.

### Tips:

* Roll the dough evenly, so the biscuits bake at the same rate.
* Biscuits that are too soft when they come out firm up as they cool, so do not overbake.
* Add a little extra flour if the dough is too sticky, but keep it to a minimum.
* Dip the cutters in flour to prevent sticking.

### Make ahead and storage:

* The dough keeps for 3 days in the fridge or 3 months in the freezer.
* Store the baked biscuits in an airtight tin for up to 1 week.

### Variations:

* Add 1 tsp finely grated orange zest, or 1/2 tsp ground black pepper, for a livelier biscuit.$t$, 30, 'gingerbread-biscuits', 110, ARRAY['british']::text[], ARRAY['biscuits-and-cookies','snacks','vegetarian']::text[]),
  (25, $t$Scottish Shortbread$t$, $t$Buttery, crumbly shortbread made with four ingredients and a cool oven.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAEgHikY4G729FdAQlKhj3BqpWNYcX4ia81vo6', $t$Scottish shortbread is made from only three ingredients, butter, sugar and flour, and its quality depends on technique. The butter makes it rich and crumbly. Rice flour gives a sandy, melting texture, and a slow oven keeps it pale and golden rather than brown. Pricking the surface with a fork allows steam to escape, and a sprinkle of sugar gives the characteristic sparkle.

**Prep:** 15 min · **Cook:** 40 min · **Rest:** 35 min

### Equipment:

* 20 cm square or round loose-bottomed tin
* Baking paper
* Mixing bowl and wooden spoon
* Fork
* Sharp knife

### Ingredients:

* 225 g unsalted butter, softened
* 100 g caster sugar, plus 1 tbsp for sprinkling
* 225 g plain flour
* 100 g fine rice flour or cornflour
* 1/4 tsp fine salt

### Instructions:

1. Line the base of the tin with baking paper. Heat the oven to 150°C (130°C fan).
2. Beat the butter and sugar in a bowl for 2 minutes with a wooden spoon, until pale and creamy but not fluffy.
3. Sift in the flour, rice flour and salt. Mix with a spoon, then use your hands to bring it together into a soft, crumbly dough. Do not overwork it, as a warm, overworked dough makes tough shortbread.
4. Press the dough evenly into the tin with your knuckles, smoothing the top with the back of a spoon. Prick all over with a fork.
5. Chill the tin for 20 minutes, which helps the shortbread keep its shape.
6. Bake for 35–40 minutes, until pale golden and firm at the edges, but still pale in the middle.
7. While still hot, mark into 16 fingers or squares with a sharp knife, cutting about halfway through, and sprinkle with the extra caster sugar.
8. Leave to cool in the tin for 15 minutes, then cut through the marks and lift out onto a wire rack. Leave until completely cold.

### Tips:

* Use good butter, because it is the dominant flavour.
* Do not let the shortbread brown. It should be pale gold.
* Rice flour or cornflour gives the signature sandy texture.
* Cut while hot, or it will shatter when cold.

### Make ahead and storage:

* Keeps for 2 weeks in an airtight tin, and improves after a day.
* Freeze for up to 3 months.

### Variations:

* Add 1 tsp finely chopped rosemary, lemon zest or 1 tsp vanilla to the dough.
* Dip half of each finger in 100 g melted dark chocolate.

### Troubleshooting:

* If the shortbread spreads and looks greasy, the butter was too warm or the dough was handled for too long. Chill the filled tin for a further 15 minutes before baking.
* If it is pale but still soft in the middle once cool, return it to a 140°C (120°C fan) oven for 5 minutes. Shortbread firms up considerably as it cools, so judge it by the edges.
* For a classic petticoat-tail shape, press the dough into a 20 cm round tin, pinch a scalloped edge and mark into 8 wedges before baking. Cut into 16 pieces for smaller portions.

### To serve:

* Serve with tea or coffee, or alongside fresh strawberries and whipped cream.$t$, 16, 'shortbread', 90, ARRAY['british']::text[], ARRAY['biscuits-and-cookies','snacks','vegetarian']::text[]),
  (26, $t$Apple Pie$t$, $t$Double-crust pie packed with spiced apples in a flaky all-butter pastry.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAiSiTq6wko1JFR4LW6gfZM0mc5TPtVXAS7daz', $t$A good apple pie has a crisp, buttery crust and a filling of tender, but not mushy, apples in a thick, spiced syrup. Cooking the apples briefly before baking is the secret: it shrinks them first, so there is no gap under the lid, and it thickens the juices so the base does not turn soggy. The pie needs a long cool to set properly.

**Prep:** 40 min · **Cook:** 1 hour 5 min · **Rest:** 1 hour 45 min

### Equipment:

* 23 cm pie dish (about 4 cm deep)
* Rolling pin
* Large frying pan or saucepan
* Baking tray
* Pastry brush

### Ingredients:

**For the pastry:**

* 350 g plain flour, plus extra for dusting
* 1 tbsp (12 g) caster sugar
* 1/2 tsp fine salt
* 225 g cold unsalted butter, cubed
* 5–7 tbsp (75–105 ml) iced water

**For the filling:**

* 1.2 kg Bramley cooking apples and eating apples (such as Braeburn), mixed, peeled, cored and cut into 1 cm slices
* 100 g caster sugar
* 1 tbsp (15 ml) lemon juice
* 2 tbsp (16 g) cornflour
* 1 tsp ground cinnamon
* 1/4 tsp freshly grated nutmeg
* 30 g unsalted butter
* 1 egg, beaten, for glazing
* 1 tbsp caster sugar, for sprinkling

### Instructions:

1. Put the flour, sugar and salt in a bowl, add the butter and rub in with your fingertips until the mixture resembles coarse breadcrumbs with some pea-sized pieces of butter. Stir in the iced water, a tablespoon at a time, until the dough just holds together.
2. Divide into two pieces, one slightly larger (about 60/40). Flatten into discs, wrap and chill for 45 minutes.
3. Heat the butter in a large pan over medium heat. Add the apples, sugar, lemon juice, cinnamon and nutmeg and cook for 5 minutes, stirring, until the apples have started to soften and release juice.
4. Mix the cornflour with 2 tbsp cold water and stir it in. Cook for 1 minute until the juices thicken, then tip onto a tray and leave to cool completely for 30 minutes.
5. Heat the oven to 200°C (180°C fan) with a baking tray on the middle shelf. Roll the larger disc on a floured surface to a circle about 30 cm across and 3 mm thick and use it to line the dish, leaving the edge overhanging.
6. Pile the cooled apples into the pastry case, mounding them in the middle but leaving the syrup behind if there is a lot.
7. Roll out the remaining pastry to a circle about 26 cm across. Brush the rim of the case with egg, then lay the lid over the top. Trim and press the edges to seal, crimping with your fingers or a fork.
8. Cut 4 slits in the lid to let steam out. Brush with beaten egg and sprinkle with sugar.
9. Bake on the hot tray for 20 minutes, then reduce the oven to 180°C (160°C fan) and bake for 40 minutes, until the crust is deep golden brown and the filling is bubbling through the slits.
10. Cool for at least 1 hour so the filling sets before slicing into 8 pieces.

### Tips:

* Keep everything cold when making the pastry, for flakiness.
* If the edges brown too quickly, cover them with strips of foil.
* A mixture of tart and sweet apples gives the best flavour and texture.
* Use the tray under the pie to catch drips and crisp the base.

### Make ahead and storage:

* Keeps for 2 days at room temperature or 4 days in the fridge. Reheat slices for 10 minutes at 160°C (140°C fan).
* Freeze the unbaked, assembled pie for up to 3 months and bake from frozen, adding 20 minutes.

### To serve:

* Serve warm with vanilla ice cream, custard or cream.$t$, 8, 'apple-pie', 210, ARRAY['american']::text[], ARRAY['desserts','pies','vegetarian']::text[]),
  (27, $t$Crème Brûlée$t$, $t$Silky vanilla custard under a thin sheet of burnt sugar that cracks when you tap it.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA1CbkRTAUX2B1juWKQdZyHemIAz9tgNbwVRf5', $t$Crème brûlée is the French classic of a silky vanilla custard under a thin, glassy layer of burnt sugar. The custard is only cream, yolks and sugar, so the result depends on gentle heat: a low oven and a water bath keep the texture smooth rather than scrambled. The custards can be baked two days ahead, which leaves only the caramelising for the table.

**Prep:** 25 min · **Cook:** 45 min · **Rest:** 3 hours 50 min

### Equipment:

* 4 ramekins (150 ml each)
* Deep roasting tin
* Fine sieve
* Kitchen blowtorch (or a very hot grill)

### Ingredients:

**For the custard:**

* 500 ml double cream
* 1 vanilla pod, split lengthways, or 2 tsp (10 ml) vanilla bean paste
* 5 large egg yolks (about 100 g), at room temperature
* 70 g caster sugar
* 1 pinch of fine salt

**For the top:**

* 4 tbsp (about 50 g) caster sugar or demerara sugar

### Instructions:

1. Heat the oven to 150°C (130°C fan). Set four 150 ml ramekins in a deep roasting tin, and boil a kettle for the water bath.
2. Pour the cream into a medium saucepan. Scrape in the vanilla seeds and add the pod (or the paste). Warm over a medium heat for 4–5 minutes until steaming and small bubbles form at the edge, but do not let it boil.
3. Take the pan off the heat, cover and leave to infuse for 10 minutes. Meanwhile, put the yolks, 70 g sugar and the salt in a large bowl.
4. Whisk the yolks and sugar gently for about 1 minute, just until the sugar dissolves and the mixture looks pale and smooth. Stop before it turns foamy, because bubbles bake into pits on the surface.
5. Remove the pod, then pour the warm cream onto the yolks in a thin stream, whisking slowly as you go so the eggs do not scramble. Strain through a fine sieve into a jug.
6. Skim off any foam with a spoon, or drag the flame of a blowtorch quickly over the surface to pop it. Divide the custard between the ramekins.
7. Slide the tin into the oven, then pour hot water from the kettle into the tin until it comes halfway up the sides of the ramekins. Bake for 30–35 minutes, until the edges are set and the centre still wobbles like jelly when you nudge a ramekin. It should read about 80°C in the middle.
8. Lift the ramekins out of the water with tongs and cool on a rack for 30 minutes. Cover and chill for at least 3 hours, or up to 2 days.
9. Take the custards out of the fridge 15 minutes before serving. Blot any condensation from the surface with kitchen paper. Sprinkle 1 tbsp sugar over each and tilt to coat in a thin, even layer.
10. Hold the blowtorch 5–8 cm from the sugar and keep the flame moving for 1–2 minutes, until it melts, bubbles and turns deep amber. Leave for 3 minutes so the caramel hardens into a crisp shell, then serve.

### Tips:

* Pull the custards when the middle still moves. They keep setting as they cool, and overbaking makes them grainy.
* No blowtorch? Heat the grill to its highest setting, put the ramekins on a tray of ice, and grill 3–4 cm from the element for 2–3 minutes, watching constantly.
* Caramelise no more than 30 minutes before serving, or the shell softens.
* Use caster sugar for a thin sheet of caramel and demerara for a slightly deeper, crunchier one.

### Make ahead and storage:

* Baked, chilled custards (before the sugar) keep, covered, in the fridge for up to 2 days.
* Do not freeze: the texture turns watery when thawed.
* Freeze the spare egg whites for meringues or macarons, for up to 3 months.

### Variations:

* Replace the vanilla with the zest of 1 orange and 1 tbsp (15 ml) Grand Marnier.
* Infuse the cream with 2 tbsp lightly crushed coffee beans, strained out before mixing with the yolks.$t$, 4, 'creme-brulee', 300, ARRAY['french']::text[], ARRAY['desserts','vegetarian']::text[]),
  (28, $t$Mince Pies$t$, $t$Small British Christmas pies with crumbly orange pastry and a fruity, brandy-spiked filling.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAu9RMxCiLFnEQ5m8WlN9OXHKoTAp0gPuGweBr', $t$Mince pies are the British Christmas staple: small, buttery shortcrust cases filled with mincemeat, a spiced mix of dried fruit, sugar and brandy that no longer contains meat. A good jar of mincemeat is all you need, and grated fresh apple and orange zest make it taste freshly made. This pastry is rich and crumbly, so chill it well and handle it lightly.

**Prep:** 40 min · **Cook:** 20 min · **Rest:** 35 min

### Equipment:

* 12-hole shallow bun tin, used twice (or two tins)
* 9 cm round cutter and 7 cm cutter (or a star cutter)
* Rolling pin
* Wire rack

### Ingredients:

**For the pastry:**

* 350 g plain flour, plus extra for dusting
* 75 g icing sugar
* 1/4 tsp fine salt
* 225 g cold unsalted butter, cubed
* Finely grated zest of 1 orange
* 1 egg yolk
* 2–3 tbsp (30–45 ml) ice-cold water

**For the filling:**

* 400 g good-quality mincemeat (about 1 jar)
* 1 small eating apple (about 120 g), peeled, cored and coarsely grated
* 1 tbsp (15 ml) brandy (optional)

**To finish:**

* 1 egg, beaten, for glazing
* Icing sugar, for dusting
* Butter, for greasing the tins

### Instructions:

1. Put the flour, icing sugar, salt and butter in a food processor, or in a bowl. Pulse or rub in with your fingertips for 2–3 minutes until it looks like fine breadcrumbs, with no visible lumps of butter.
2. Add the orange zest, egg yolk and 2 tbsp water. Pulse or mix with a knife until the dough just clumps together, adding a little more water only if it is dry. Knead once or twice, flatten into a disc, wrap and chill for 30 minutes.
3. Meanwhile, stir the grated apple and brandy into the mincemeat in a bowl. Squeeze the apple in your fist first so it is not wet. Lightly butter the tin.
4. Heat the oven to 200°C (180°C fan). Roll half the pastry on a floured surface to about 3 mm thick. Keep the other half in the fridge.
5. Cut 12 circles with the 9 cm cutter and press them into the tin holes. Cut 12 lids with the smaller cutter from the rest and from re-rolled scraps. Repeat with the second half of the pastry for the next batch, or chill the cases while the first batch bakes.
6. Fill each case with a heaped teaspoon of mincemeat, to just under the rim. Overfilling makes the sugar bubble out and stick to the tin.
7. Brush the rim of each case with beaten egg, set a lid on top and press the edges lightly to seal. Brush the tops with egg and pierce each lid with a skewer to let steam out.
8. Bake for 18–20 minutes, until the pastry is golden brown, switching the tin around after 10 minutes if your oven is uneven.
9. Cool in the tin for 5 minutes so the pastry firms up, then loosen each pie with a small knife and move to a wire rack. Cool for 30 minutes before dusting with icing sugar. The filling is molten at first.

### Tips:

* Cold butter and little handling give the shortest pastry. If the dough softens while you roll, return it to the fridge for 10 minutes.
* Cut the rolled pastry as close together as you can, so you re-roll scraps only once.
* A pinch of ground cinnamon in the pastry flour suits a spiced mincemeat.

### Make ahead and storage:

* Store cooled pies in an airtight tin for up to 4 days. Warm for 8–10 minutes at 160°C (140°C fan) before serving.
* Freeze unbaked, filled and lidded pies on a tray, then bag them for up to 3 months. Bake from frozen for 22–25 minutes at the same temperature.
* The pastry disc keeps wrapped in the fridge for 2 days, or frozen for 1 month.

### Variations:

* Use a star or lattice top instead of a lid, brushing the edge with egg before pressing.
* Swap the orange zest for lemon, or use half the flour with ground almonds for a nuttier case.$t$, 18, 'mince-pies', 95, ARRAY['british']::text[], ARRAY['pies','desserts','snacks']::text[]),
  (29, $t$Proper Hot Chocolate$t$, $t$Thick, dark hot chocolate made with real chocolate and whole milk instead of powder.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAI2eNTBpeuJfDL3xgy1i9oMtWXpTIqvz7EOGc', $t$Proper hot chocolate is made from real chocolate melted into milk, not from a powder, and the difference is a drink that is thick, glossy and bittersweet rather than sweet and thin. This version uses a small amount of cocoa for depth and a pinch of salt to sharpen the flavour. It takes ten minutes from start to finish, so it suits a cold evening with no planning.

**Prep:** 3 min · **Cook:** 7 min

### Equipment:

* Small saucepan
* Whisk
* Fine grater or sharp knife

### Ingredients:

* 500 ml whole milk
* 100 g dark chocolate (70% cocoa), finely chopped
* 1 tbsp (about 8 g) unsweetened cocoa powder
* 1–2 tsp caster sugar, to taste
* 1 pinch of fine salt
* 1/2 tsp (2.5 ml) vanilla extract
* 2 tbsp (30 ml) double cream (optional, for a richer drink)

### Instructions:

1. Chop the chocolate as finely as you can, so it melts quickly without scorching. Set out two mugs.
2. Pour 100 ml of the milk into a small saucepan. Whisk in the cocoa powder, sugar and salt over a low heat for 1 minute until you have a smooth paste with no lumps.
3. Add the remaining milk and warm over a medium-low heat for 3–4 minutes, whisking now and then, until steaming and small bubbles appear at the edge. Do not let it boil.
4. Take the pan off the heat. Add the chocolate and leave it for 30 seconds to soften, then whisk for about 1 minute until fully melted and glossy.
5. Stir in the vanilla and the cream, if using. Return to a low heat for 1–2 minutes to warm through, whisking, until it is hot but not simmering and coats the back of a spoon.
6. Taste and add a little more sugar if you want it sweeter. Pour into the mugs, whisking once more so any foam is even, and serve straight away.

### Tips:

* Boiling milk gives a skin and can make the chocolate grainy, so keep it at a steam.
* If it looks split or oily, whisk in a splash of cold milk off the heat to bring it back together.
* A bar of dark chocolate with a very high cocoa content (over 85%) needs a little extra sugar.
* Whisk it vigorously just before pouring for a light foam on top.

### Make ahead and storage:

* Make a double batch and keep the extra in a covered jar in the fridge for up to 3 days. It thickens as it cools, so loosen it with a splash of milk.
* Reheat in a saucepan over a low heat for 4–5 minutes, whisking, or in the microwave in 30-second bursts, stirring between each.
* Do not freeze it, as the milk can separate.

### Variations:

* Add a 5 cm strip of orange peel, a cinnamon stick or a small pinch of chilli to the milk as it warms, and remove before pouring.
* Stir 1 tbsp (15 ml) of rum, brandy or Baileys into each mug for an adult version.
* For a dairy-free drink, use oat milk and skip the cream.

### To serve:

* Top with whipped cream, a few shavings of chocolate or a marshmallow.
* Serve with shortbread or a biscotti for dipping.$t$, 2, 'hot-chocolate', 10, ARRAY['french']::text[], ARRAY['drinks','vegetarian']::text[]),
  (30, $t$Mulled Wine$t$, $t$Warm red wine with orange, cinnamon and cloves, sweetened with a quick spiced syrup.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAScocS5Cb0isdEjMFnJtAQXUBY5cVyqZme8gG', $t$Mulled wine is the winter drink of northern Europe: red wine warmed gently with sugar, citrus and whole spices. The method here simmers the spices with a little sugar and water first, so the flavour is rounded and the wine itself is never boiled, which would cook off the alcohol and turn it bitter. A cheap, fruity red works better than an expensive one.

**Prep:** 10 min · **Cook:** 20 min

### Equipment:

* Large saucepan with a lid
* Ladle
* Fine sieve

### Ingredients:

* 2 oranges (about 300 g), 1 sliced into rounds and 1 juiced (about 80 ml juice)
* 1 lemon (about 80 g), sliced
* 75 g caster sugar or light brown sugar
* 100 ml water
* 3 cinnamon sticks
* 6 whole cloves
* 3 star anise
* 4 green cardamom pods, lightly crushed
* 1/2 whole nutmeg, freshly grated, or 1/4 tsp ground
* 2 bottles (750 ml each) fruity red wine, such as Merlot, Garnacha or Zinfandel
* 50 ml brandy or orange liqueur (optional)

### Instructions:

1. Stud 6 of the orange slices with a clove each if you like, as it keeps them tidy. Put the sugar, water, orange juice, cinnamon, remaining cloves, star anise, cardamom and nutmeg in the saucepan.
2. Bring to a gentle boil over a medium heat, stirring until the sugar dissolves. Simmer for 5–6 minutes until it turns into a loose, fragrant syrup, reduced by about a third.
3. Pour in both bottles of wine and add the citrus slices. Turn the heat to low.
4. Warm for 10–15 minutes, stirring occasionally, until the wine is steaming and very hot to taste. Keep it below 80°C: you should see wisps of steam but no bubbles. Boiling drives off alcohol and makes the spices bitter.
5. Stir in the brandy, if using, and taste. Add a spoonful more sugar if the wine is sharp, or a squeeze of lemon if it is too sweet.
6. Cover and leave on the lowest heat for 5 minutes so the flavours settle. Ladle through a sieve into heatproof glasses or mugs, with a slice of orange in each.

### Tips:

* Do not use a cheap wine that is very tannic or oaky. A soft, jammy red needs less sugar.
* To keep it warm for a party, hold it on the lowest heat or in a slow cooker on low, and remove the whole spices after 1 hour so it does not turn bitter.
* Use whole spices only. Ground ones turn the drink cloudy and gritty.

### Make ahead and storage:

* Make the syrup up to 3 days ahead and keep it in the fridge. Add the wine and warm when needed.
* Leftover mulled wine keeps in a covered jar in the fridge for up to 3 days. Reheat gently and never boil.

### Variations:

* Replace the sugar with 3 tbsp (45 ml) honey or maple syrup.
* For a non-alcoholic version, use the same method with 1.5 litres of unsweetened red grape juice or cherry juice, 2 tbsp sugar and the juice of 1 extra lemon.
* Add a splash of sloe gin or amaretto for a deeper, nutty note.

### To serve:

* Serve hot in glasses with a handle, with mince pies or gingerbread.$t$, 6, 'mulled-wine', 30, ARRAY['german']::text[], ARRAY['drinks','vegetarian']::text[]),
  (31, $t$Fresh Lemonade$t$, $t$Sharp, cold lemonade made with a zest-infused syrup for real lemon flavour.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAwdjQi8pZVzTo8FADGaIl4N7sB3vpnk95PEgh', $t$Fresh lemonade is just lemon juice, sugar and water, and it tastes far better than anything from a bottle if you get the balance right. The trick is to make a quick lemon syrup, using the zest, so the sugar dissolves completely and the peel oils flavour the whole jug. Chill it well and serve over plenty of ice.

**Prep:** 15 min · **Cook:** 5 min · **Rest:** 30 min

### Equipment:

* Small saucepan
* Citrus juicer
* Fine sieve
* 2 litre jug

### Ingredients:

* 6 large unwaxed lemons (about 700 g), plus 1 extra for slicing
* 150 g caster sugar
* 150 ml water, for the syrup
* 900 ml cold water, to dilute
* A large handful of ice cubes
* A few sprigs of mint (optional)

### Instructions:

1. Wash the lemons. Using a vegetable peeler, take the zest from 3 of them in wide strips, avoiding the white pith, which is bitter.
2. Put the sugar, 150 ml water and the zest strips in a small saucepan. Heat over a medium heat for 3–4 minutes, stirring, until the sugar has completely dissolved and the syrup is clear. Simmer for 1 minute, then take off the heat.
3. Leave the syrup to infuse and cool for 20 minutes, so the zest flavours it. Roll the lemons firmly on the worktop for a few seconds first, which makes them easier to juice.
4. Halve and juice all 6 lemons, which should give about 300 ml juice. Strain the juice through a sieve into the jug to remove pips and pulp.
5. Strain the cooled syrup into the jug and add 900 ml cold water. Stir well and taste. Add a little more water if it is too sharp, or a spoonful of sugar dissolved in warm water if it is too sour.
6. Chill the jug for at least 30 minutes until properly cold.
7. Slice the extra lemon into thin rounds. Add them to the jug with the ice and mint just before serving, and stir.

### Tips:

* Lemons vary a lot: always taste the finished jug and adjust. A good ratio is about 1 part juice, 1 part syrup and 3 parts water.
* Use room-temperature lemons. Cold ones give less juice.
* Do not add ice to the jug until serving, or it will water the drink down.
* Scrub unwaxed lemons well. If you only have waxed ones, wash them in hot water first.

### Make ahead and storage:

* The lemonade keeps covered in the fridge for up to 3 days. Stir before pouring, as the juice settles.
* The syrup alone keeps in a jar in the fridge for 2 weeks and is useful for cocktails.
* Freeze in ice cube trays for up to 2 months, to use instead of plain ice.

### Variations:

* Replace 200 ml of the water with sparkling water, added just before serving, for a fizzy version.
* Muddle a handful of raspberries or strawberries in the jug for pink lemonade.
* Steep 4 sprigs of basil or a few slices of ginger in the syrup.$t$, 6, 'lemonade', 50, ARRAY['american']::text[], ARRAY['drinks','vegetarian']::text[]),
  (32, $t$Scallion Pancakes$t$, $t$Flaky, chewy Chinese pancakes made from a hot-water dough, rolled with spring onions and salt and pan-fried until golden.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAI88ud8peuJfDL3xgy1i9oMtWXpTIqvz7EOGc', $t$Scallion pancakes, cong you bing, are a Chinese street-food staple: flaky, chewy discs of layered dough with spring onion and salt rolled through them. The dough is made with boiling water, which gives a soft, easy-to-roll texture, and a brushing of oil then a coil of dough creates the layers. Fried in a shallow pan, they come out golden and crisp outside and tender within.

**Prep:** 25 min · **Cook:** 20 min · **Rest:** 30 min

### Equipment:

* Large mixing bowl
* Rolling pin
* Large non-stick or cast-iron frying pan
* Pastry brush

### Ingredients:

**For the dough:**

* 300 g plain flour, plus extra for dusting
* 1/2 tsp fine salt
* 150 ml boiling water
* 2 tbsp (30 ml) cold water, plus more if needed

**For the filling:**

* 6 spring onions (about 100 g), trimmed and finely sliced
* 2 tbsp (30 ml) toasted sesame oil
* 2 tbsp (30 ml) neutral oil, plus 4 tbsp (60 ml) for frying
* 1 tsp flaky sea salt
* 1/2 tsp ground white pepper or Sichuan pepper (optional)

**For the dipping sauce:**

* 3 tbsp (45 ml) light soy sauce
* 1 tbsp (15 ml) Chinese black vinegar or rice vinegar
* 1 tsp (5 ml) chilli oil
* 1 tsp caster sugar
* 1 spring onion, thinly sliced

### Instructions:

1. Stir the flour and salt in a bowl. Pour in the boiling water, mixing with chopsticks or a fork until shaggy. Add the cold water and bring together into a dough.
2. Knead on a lightly floured surface for 5 minutes until smooth and slightly tacky. Cover with a damp cloth or wrap and rest for 30 minutes, which relaxes the gluten so it rolls out thinly.
3. Meanwhile, mix the sauce ingredients in a small bowl until the sugar dissolves. Combine the sesame oil and 2 tbsp neutral oil in another bowl for brushing.
4. Divide the rested dough into 4 equal pieces (about 110 g each). Roll one piece into a thin rectangle about 30 × 20 cm, thin enough to see the worktop through.
5. Brush the dough with the oil mixture, leaving a 1 cm border. Sprinkle with a quarter of the spring onions, salt and pepper.
6. Roll up tightly from the long side into a cylinder, then coil into a snail shape and tuck the end underneath. Flatten with your palm, cover, and repeat with the rest.
7. Roll each coil out gently to a disc about 16 cm across and 5 mm thick, pressing from the centre outwards so the filling does not break through.
8. Heat 1 tbsp of the frying oil in a large pan over a medium heat for 1 minute. Cook one pancake for 3–4 minutes on the first side until deep golden, with brown spots.
9. Flip, add a splash more oil, and cook for another 2–3 minutes until crisp and cooked through. Cover for the last minute if it still looks doughy.
10. Slide onto a board and, while hot, push the edges towards the middle with both hands to fluff the layers. Cut into wedges and serve with the sauce. Wipe the pan and repeat.

### Tips:

* Boiling water is what makes the dough soft. Do not substitute lukewarm.
* If the dough springs back while rolling, cover it and rest it for 10 minutes.
* Keep the heat medium. Too hot browns the outside before the layers cook.

### Make ahead and storage:

* Freeze uncooked rolled discs, separated by baking parchment, for up to 2 months. Fry from frozen over a lower heat for 4–5 minutes per side.
* Cooked pancakes keep in the fridge for 2 days. Reheat in a dry pan for 2 minutes per side.

### To serve:

* Serve hot with the dipping sauce, or alongside congee or a bowl of soup.$t$, 4, 'scallion-pancakes', 75, ARRAY['chinese']::text[], ARRAY['pancakes','snacks','vegetarian']::text[]),
  (33, $t$Kung Pao Chicken$t$, $t$Sichuan stir-fry of diced chicken, roasted peanuts, dried chillies and spring onion in a sweet, sour and savoury sauce.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA4kKD64Nld8b2s6FEMghL0r73JVBvZW9UIHcR', $t$Kung pao chicken, gong bao ji ding, comes from Sichuan and balances numbing peppercorns, dried chilli, a sweet-sour-savoury sauce and crunchy peanuts. Chicken thigh is marinated in a velvety coating so it stays juicy through the high-heat stir-fry. It cooks in minutes, so have everything measured and next to the stove before you light the wok.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 10 min

### Equipment:

* Wok or large frying pan
* Small bowl for the sauce

### Ingredients:

**For the chicken:**

* 500 g boneless, skinless chicken thighs, cut into 2 cm cubes
* 1 tbsp (15 ml) light soy sauce
* 1 tbsp (15 ml) Shaoxing rice wine
* 1 tsp cornflour
* 1/2 tsp fine salt

**For the sauce:**

* 2 tbsp (30 ml) light soy sauce
* 1 tbsp (15 ml) Chinese black vinegar or rice vinegar
* 1 tbsp (15 ml) caster sugar
* 1 tsp cornflour
* 1 tsp (5 ml) toasted sesame oil
* 2 tbsp (30 ml) water

**For the stir-fry:**

* 2 tbsp (30 ml) neutral oil
* 8–10 dried red chillies (about 10 g), snipped in half and seeds shaken out
* 1 tsp Sichuan peppercorns
* 3 garlic cloves, thinly sliced
* 3 cm piece of fresh ginger (about 15 g), finely chopped
* 4 spring onions (about 60 g), white parts cut into 2 cm lengths, greens sliced
* 1 red pepper (about 150 g), cut into 2 cm pieces
* 60 g roasted unsalted peanuts

### Instructions:

1. Mix the chicken with the soy sauce, rice wine, cornflour and salt. Leave for 10 minutes at room temperature, while you prepare everything else.
2. Whisk the sauce ingredients together in a small bowl until the cornflour and sugar dissolve.
3. Heat a wok over a high heat for 1–2 minutes until it starts to smoke lightly. Add the oil and swirl to coat.
4. Add the dried chillies and Sichuan peppercorns. Stir for 15–20 seconds until the chillies darken slightly and smell toasty. Do not let them burn, as they turn bitter.
5. Add the chicken in a single layer. Leave for 1 minute to brown, then stir-fry for 3–4 minutes until the outside is golden and the pieces are cooked through (74°C inside).
6. Push the chicken aside. Add the garlic, ginger and spring onion whites and stir for 30 seconds until fragrant.
7. Add the red pepper and stir-fry for 1–2 minutes so it stays crisp-tender.
8. Stir the sauce again and pour it in. Toss for 30–60 seconds until it bubbles, thickens and coats the chicken in a glossy glaze.
9. Take off the heat and stir in the peanuts and spring onion greens. Serve at once.

### Tips:

* Cut the chicken into even cubes so it cooks at the same rate.
* Cook in two batches if your wok is small. Crowding steams the chicken instead of searing it.
* The dried chillies are for flavour and aroma. Pick them out as you eat.
* If you cannot find Sichuan peppercorns, leave them out and add a pinch more chilli flakes.

### Variations:

* Replace the chicken with prawns (cook for 2 minutes) or cubed firm tofu (pan-fry first until golden).
* Add 1 diced celery stick or 100 g sliced courgette with the pepper.

### To serve:

* Serve with steamed jasmine rice, 4 portions of about 150 g cooked each, and a simple stir-fried green vegetable.$t$, 4, 'kung-pao-chicken', 40, ARRAY['chinese']::text[], ARRAY['chicken','dinner']::text[]),
  (34, $t$Sweet and Sour Pork$t$, $t$Crisp-coated pork strips tossed in a glossy sweet and sour sauce with pineapple, green pepper and red onion.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA98lHF0jvfLurwOSjaqm1HW23JhlAGDB4N8d7', $t$Sweet and sour pork is a Cantonese restaurant classic: crisp-coated pork in a glossy, tangy-sweet sauce with pineapple and peppers. This version uses a cornflour and egg batter that stays crunchy, and a sauce built on rice vinegar and ketchup rather than anything neon-red from a jar. Fry the pork until golden, then toss it in the sauce at the last moment so it keeps its crunch.

**Prep:** 20 min · **Cook:** 15 min · **Rest:** 15 min

### Equipment:

* Wok or deep, heavy saucepan for frying
* Cooking thermometer (helpful)
* Wire rack or plate lined with kitchen paper

### Ingredients:

**For the pork:**

* 500 g pork shoulder or loin, cut into 2.5 cm cubes
* 1 tbsp (15 ml) light soy sauce
* 1 tbsp (15 ml) Shaoxing rice wine
* 1/2 tsp fine salt
* 1/2 tsp ground white pepper
* 1 egg, beaten
* 80 g cornflour
* 40 g plain flour
* About 700 ml neutral oil, for frying (or enough for 5 cm depth)

**For the sauce:**

* 100 ml pineapple juice (from the tin)
* 4 tbsp (60 ml) rice vinegar
* 3 tbsp (45 ml) tomato ketchup
* 3 tbsp (45 g) caster sugar
* 1 tbsp (15 ml) light soy sauce
* 2 tsp cornflour mixed with 2 tbsp (30 ml) cold water

**For the stir-fry:**

* 1 tbsp (15 ml) neutral oil
* 1 red pepper (about 150 g), cut into 2.5 cm pieces
* 1 green pepper (about 150 g), cut into 2.5 cm pieces
* 1 small onion (about 120 g), cut into 2.5 cm pieces
* 2 garlic cloves, finely chopped
* 150 g tinned pineapple chunks in juice, drained (juice reserved above)

### Instructions:

1. Mix the pork with the soy sauce, rice wine, salt, pepper and egg. Leave for 15 minutes at room temperature to season.
2. Meanwhile, stir the sauce ingredients, except the cornflour paste, in a small saucepan and set aside. Prepare the vegetables so everything is ready.
3. Combine the cornflour and flour on a plate. Press each piece of pork firmly into the mixture until it is coated all over, shaking off the excess.
4. Heat the frying oil to 180°C in a wok. A cube of bread should turn golden in about 30 seconds. Fry the pork in two batches for 4–5 minutes each, turning, until deep golden and cooked through (70°C inside).
5. Lift out with a slotted spoon onto a rack and keep warm in a 100°C (80°C fan) oven. For extra crunch, return all the pork to the oil for 1 minute at the end, then drain again.
6. Heat the sauce over a medium heat for 2 minutes until it bubbles. Stir in the cornflour paste and simmer for 1 minute until glossy and thick enough to coat a spoon.
7. In a clean wok, heat 1 tbsp oil over a high heat. Stir-fry the onion and peppers for 2–3 minutes until just softening at the edges but still crisp. Add the garlic for 30 seconds.
8. Add the pineapple and the sauce and toss for 30 seconds. Add the pork and toss quickly for 15–20 seconds, only until coated. Serve immediately.

### Tips:

* Coat and fry the pork in batches, so the temperature of the oil does not drop and the batter does not turn greasy.
* Never leave the pork sitting in the sauce, or the crust turns soft within a few minutes.
* Cool the frying oil, strain it and discard it. Do not pour it down the sink.

### Variations:

* Use chicken thigh or cauliflower florets instead of pork.
* Add a splash of Chinese black vinegar to the sauce for a rounder sourness.

### To serve:

* Serve over steamed rice, with the sauce in a bowl on the side if you want the crust crisper.$t$, 4, 'sweet-and-sour-pork', 50, ARRAY['chinese']::text[], ARRAY['pork','dinner']::text[]),
  (35, $t$Larb$t$, $t$Lao and Thai minced meat salad with lime, fish sauce, toasted rice powder, chilli and plenty of fresh herbs.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAig1gOfwko1JFR4LW6gfZM0mc5TPtVXAS7daz', $t$Larb is a Lao and northern Thai salad of minced meat, lime, fish sauce, chilli and fragrant herbs, with ground toasted rice that adds nutty crunch. It is served warm or at room temperature with sticky rice and raw vegetables. The cooking is only a few minutes, so the flavour comes from the dressing and from not overcooking the pork.

**Prep:** 15 min · **Cook:** 15 min

### Equipment:

* Dry frying pan or wok
* Pestle and mortar or spice grinder

### Ingredients:

**For the toasted rice powder:**

* 2 tbsp (about 25 g) uncooked glutinous (sticky) rice

**For the larb:**

* 500 g minced pork (not lean, about 20% fat)
* 4 tbsp (60 ml) water
* 3 tbsp (45 ml) fish sauce
* 4 tbsp (60 ml) fresh lime juice (from about 2 limes)
* 1–2 tsp dried chilli flakes, to taste
* 1/2 tsp caster sugar
* 4 shallots (about 120 g), thinly sliced
* 4 spring onions (about 60 g), thinly sliced
* 1 small bunch (about 20 g) mint leaves, torn
* 1 small bunch (about 20 g) coriander, roughly chopped

**To serve:**

* 1 small round lettuce, leaves separated, or 1/2 cucumber (about 200 g), sliced
* A few long beans or green beans (about 100 g)
* Steamed sticky rice, about 600 g cooked

### Instructions:

1. Toast the glutinous rice in a dry frying pan over a medium heat for 5–6 minutes, shaking the pan, until deep golden and fragrant. Tip out and cool for 2 minutes.
2. Grind the rice in a mortar or spice grinder to a coarse powder, like fine sand. Set aside.
3. Combine the fish sauce, lime juice, chilli flakes and sugar in a small bowl. Taste: it should be sharply sour and salty, since the pork is rich.
4. Put the pork and the 4 tbsp water in the cold frying pan, breaking it up with a spoon. Set over a medium heat and cook for 6–8 minutes, stirring and breaking up lumps, until no pink remains and the pork is just cooked (71°C inside). Do not brown it. The water keeps the mince tender and loose.
5. Take the pan off the heat and let it sit for 2 minutes. This stops the herbs wilting when you add them.
6. Add the dressing, 1 tbsp of the rice powder, the shallots and spring onions. Stir well.
7. Fold in the mint and coriander. Taste and add more lime, fish sauce or chilli until it is balanced.
8. Pile into a bowl, sprinkle with the remaining rice powder and serve warm with lettuce leaves, cucumber, long beans and sticky rice.

### Tips:

* The rice powder is essential. It soaks up the dressing and gives a nutty fragrance, so do not skip it.
* Add herbs and lime at the end. Heat dulls both.
* Eat by wrapping a spoonful in a lettuce leaf, or by scooping it up with a small ball of sticky rice.

### Make ahead and storage:

* The toasted rice powder keeps in a sealed jar for 2 weeks.
* Larb is best eaten the day it is made. Leftover meat, without herbs, keeps in the fridge for 2 days.

### Variations:

* Use minced chicken, turkey or duck, or finely chopped mushrooms for a vegetarian version, with soy sauce replacing the fish sauce.
* Add a few thin slices of fresh bird's eye chilli for extra heat.$t$, 4, 'larb', 30, ARRAY['thai']::text[], ARRAY['mince','salads']::text[]),
  (36, $t$Thai Green Curry$t$, $t$Chicken simmered in coconut milk with a fresh homemade green curry paste, aubergine, green beans and Thai basil.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAmQDfoELm4OQxpB3SDaWbzsA1Y02w5lhXGnfR', $t$Thai green curry, gaeng keow wan, is a fragrant, creamy curry whose colour comes from fresh green chillies, herbs and aromatics in the paste. Frying the paste in the thick top layer of the coconut milk until it splits and smells fragrant is the step that separates a rich curry from a flat one. A good shop-bought paste works, but this homemade one tastes noticeably fresher.

**Prep:** 20 min · **Cook:** 30 min

### Equipment:

* Food processor, small blender or pestle and mortar
* Large, deep frying pan or wok

### Ingredients:

**For the green curry paste:**

* 4–6 green bird's eye chillies (about 15 g), roughly chopped
* 3 shallots (about 90 g), roughly chopped
* 4 garlic cloves
* 3 cm piece of galangal or ginger (about 15 g), sliced
* 1 lemongrass stalk, tender white part only, thinly sliced
* 1 small bunch (about 30 g) coriander, stems and roots
* Zest of 1 lime
* 1 tsp ground coriander
* 1/2 tsp ground cumin
* 1/2 tsp ground white pepper
* 1 tsp shrimp paste (optional)
* 1 tbsp (15 ml) neutral oil

**For the curry:**

* 2 x 400 ml tins coconut milk (do not shake)
* 600 g boneless, skinless chicken thighs, sliced into 2 cm strips
* 200 g Thai aubergines or 1 small aubergine, cut into 2 cm pieces
* 100 g green beans, trimmed and halved
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (15 g) palm sugar or soft brown sugar
* 4 lime leaves, torn
* A handful (about 20 g) Thai basil leaves
* 1 red chilli, sliced, to garnish

### Instructions:

1. Blend all the paste ingredients in a small food processor, scraping down the sides, for 2–3 minutes until a smooth, thick paste forms. Add 1 tbsp water if needed. You will have about 6 tbsp.
2. Spoon the thick cream from the top of both tins into a deep pan, about 200 ml. Set the remaining thinner coconut milk aside.
3. Heat the cream over a medium heat for 3–4 minutes, stirring, until it bubbles and the oil begins to separate and shine on the surface.
4. Add 4 tbsp of the paste and fry for 2–3 minutes, stirring, until darker and very fragrant. Keep the rest in the fridge.
5. Add the chicken and stir for 2–3 minutes to coat it in the paste and seal the outside.
6. Pour in the remaining coconut milk and 150 ml water. Add the aubergine, lime leaves, fish sauce and sugar. Bring to a gentle simmer, then cook uncovered for 12–15 minutes, until the chicken is tender and cooked through (74°C inside) and the aubergine is soft.
7. Add the green beans and cook for another 3–4 minutes, until just tender but still bright.
8. Taste and adjust with fish sauce for salt, sugar for sweetness or lime juice for lift. Stir in most of the basil and take off the heat.
9. Serve in bowls, topped with the remaining basil and the sliced chilli.

### Tips:

* Do not boil hard once the coconut milk is in, or it can split and turn greasy.
* If using shop-bought paste, start with 3 tbsp of a strong one and adjust.
* Taste the sauce before the vegetables go in, so you can fix the balance early.

### Make ahead and storage:

* The paste keeps in a jar under a film of oil in the fridge for 1 week, or in the freezer for 3 months.
* The curry keeps in the fridge for 3 days. Reheat gently over a low heat for 8–10 minutes.

### Variations:

* Use prawns (added for the last 3 minutes), firm tofu or sliced courgette in place of the chicken.
* Add a handful of bamboo shoots or baby sweetcorn.

### To serve:

* Serve with jasmine rice, about 75 g uncooked per person.$t$, 4, 'thai-green-curry', 50, ARRAY['thai']::text[], ARRAY['chicken','dinner']::text[]),
  (37, $t$Bánh Xèo$t$, $t$Crisp Vietnamese turmeric pancake filled with pork, prawns and bean sprouts, eaten wrapped in lettuce with herbs and dipping sauce.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAisMXo00wko1JFR4LW6gfZM0mc5TPtVXAS7da', $t$Bánh xèo are Vietnamese sizzling crêpes, named for the sound the batter makes when it hits the hot pan. The rice flour and coconut milk batter, coloured yellow with turmeric, fries to a lacy, crisp shell around prawns, pork and bean sprouts. They are eaten by wrapping pieces in lettuce with herbs and dunking in nuoc cham, so the final bite is crunchy, fresh and tangy at once.

**Prep:** 20 min · **Cook:** 35 min · **Rest:** 15 min

### Equipment:

* 25–28 cm non-stick frying pan with a lid
* Ladle (about 80 ml)
* Whisk

### Ingredients:

**For the batter:**

* 200 g rice flour
* 1/2 tsp ground turmeric
* 1/2 tsp fine salt
* 200 ml coconut milk
* 300 ml cold water
* 3 spring onions (about 45 g), thinly sliced

**For the filling:**

* 300 g pork belly or shoulder, thinly sliced
* 300 g raw peeled prawns, halved lengthways
* 1 small onion (about 120 g), thinly sliced
* 200 g bean sprouts
* 4–5 tbsp (60–75 ml) neutral oil, for frying
* Salt and black pepper

**For the nuoc cham:**

* 3 tbsp (45 ml) fish sauce
* 3 tbsp (45 g) caster sugar
* 3 tbsp (45 ml) lime juice
* 100 ml warm water
* 1 garlic clove, minced
* 1 red chilli, finely sliced

**To serve:**

* 1 round lettuce, leaves separated
* A large handful (about 40 g) each of mint, coriander and Thai basil

### Instructions:

1. Whisk the rice flour, turmeric and salt with the coconut milk and cold water until smooth. Stir in the spring onions and rest for 15 minutes, which lets the flour hydrate and the batter thicken slightly.
2. Meanwhile, stir the nuoc cham ingredients until the sugar dissolves. Taste: it should be sweet, sour, salty and mildly hot. Season the pork with salt and pepper.
3. Heat 1 tbsp oil in the pan over a medium-high heat. Add a few slices of pork, 3 or 4 prawn halves and a few onion slices, and cook for 2 minutes until the pork browns and the prawns turn pink.
4. Stir the batter, since the flour settles. Pour in about 80 ml, swirling the pan so it coats the base and goes up the sides in a thin layer. It should sizzle loudly.
5. Scatter a small handful of bean sprouts over one half. Cover with a lid for 2 minutes to steam the sprouts and cook the top.
6. Remove the lid, drizzle 1 tsp oil round the edge, and cook for another 3–4 minutes over a medium heat, until the underside is deep golden and crisp and the edges lift away.
7. Fold in half, slide onto a plate and keep warm in a 100°C (80°C fan) oven. Repeat for 8 crêpes, adding oil as needed and stirring the batter each time.
8. Serve straight away, with lettuce, herbs and nuoc cham on the table. Tear off a piece, wrap in lettuce with herbs and dip.

### Tips:

* The pan must be properly hot before each ladle of batter, or the crêpe sticks and turns soft.
* Pour thinly. A thick crêpe will not crisp.
* Cooking the filling directly in the pan gives each crêpe the best flavour, but you can pre-cook it all and add it in portions.

### Make ahead and storage:

* The batter keeps in the fridge for 1 day. Whisk well before using.
* The nuoc cham keeps in a jar in the fridge for 1 week.
* Crêpes are best eaten immediately, but leftovers crisp up again in a dry pan for 2 minutes per side.

### Variations:

* Use mushrooms and cubed tofu in place of the pork and prawns.$t$, 4, 'banh-xeo', 70, ARRAY['vietnamese']::text[], ARRAY['pancakes','lunch']::text[]),
  (38, $t$Bò Kho$t$, $t$Vietnamese beef stew with lemongrass, star anise and carrots in a rich orange broth, eaten with baguette or noodles.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAzcl5jc0RjSTpz2t65Wwq4Nn3obBEkOxAmZuJ', $t$Bò kho is a Vietnamese beef stew, fragrant with lemongrass, star anise and cinnamon, and coloured a deep orange-red by annatto oil. It sits somewhere between a stew and a soup, and is eaten with crusty baguette for dipping or over rice noodles. Long, gentle simmering makes the beef shin or brisket tender and gives the carrots a sweet, soft finish.

**Prep:** 25 min · **Cook:** 2 hours 35 min

### Equipment:

* Large heavy casserole or Dutch oven with a lid
* Small saucepan (for the annatto oil)

### Ingredients:

**For the stew:**

* 1.2 kg beef shin or brisket, cut into 4 cm chunks
* 2 tbsp (30 ml) fish sauce
* 1 tbsp (15 g) caster sugar
* 1 tsp fine salt
* 3 lemongrass stalks, bruised and cut in half
* 4 garlic cloves, minced
* 4 shallots (about 120 g), finely chopped
* 3 cm piece of fresh ginger (about 15 g), sliced
* 2 star anise
* 1 cinnamon stick
* 2 bay leaves
* 2 tbsp (30 g) tomato purée
* 3 tbsp (45 ml) annatto oil (see below) or neutral oil
* 1 litre hot water or beef stock
* 4 carrots (about 400 g), cut into 3 cm chunks

**For the annatto oil:**

* 4 tbsp (60 ml) neutral oil
* 1 tbsp annatto (achiote) seeds, or 1 tbsp sweet paprika

**To serve:**

* 1 small bunch (20 g) coriander and Thai basil, chopped
* 4 spring onions, sliced
* Lime wedges
* Baguette or rice noodles

### Instructions:

1. Heat the 4 tbsp oil and annatto seeds in a small saucepan over a low heat for 3–4 minutes until the oil turns deep orange-red. Strain, discarding the seeds. If using paprika, warm for 30 seconds only.
2. Toss the beef with the fish sauce, sugar, salt and half the garlic. Marinate while you prepare the vegetables, about 15 minutes.
3. Heat 3 tbsp of the annatto oil in a casserole over a medium-high heat. Brown the beef in two batches for 4–5 minutes per batch until browned on all sides. Lift out.
4. Reduce the heat to medium. Add the shallots, remaining garlic, ginger and lemongrass. Cook for 2–3 minutes, stirring, until soft and fragrant.
5. Stir in the tomato purée, star anise and cinnamon for 1 minute, then return the beef and any juices.
6. Pour in the hot water, add the bay leaves and bring to a boil. Skim off any foam, lower to a bare simmer, cover and cook for 1 hour 30 minutes.
7. Add the carrots, and cook, covered, for another 40–45 minutes, until the beef is tender enough to cut with a spoon and the carrots are soft.
8. Taste and adjust with fish sauce or sugar. Remove the lemongrass, cinnamon and star anise. If the sauce is thin, simmer uncovered for 10 minutes to thicken.
9. Ladle into bowls and scatter with coriander, basil and spring onions. Serve with lime and bread.

### Tips:

* Shin gives the best texture because its collagen turns the sauce silky, but brisket is good too.
* Skim the fat off the top before serving if you want a lighter broth.
* Keep it at a bare simmer. A rolling boil toughens the meat.

### Make ahead and storage:

* The flavour improves overnight. Keep in the fridge for 4 days.
* Freeze in portions for up to 3 months, and thaw in the fridge before reheating gently for 15 minutes.

### Variations:

* Add a 1 tbsp (15 ml) splash of Vietnamese five-spice, or a handful of cubed daikon with the carrots.

### To serve:

* Eat with toasted baguette, or over thick rice noodles, with plenty of herbs.$t$, 6, 'bo-kho', 180, ARRAY['vietnamese']::text[], ARRAY['stews','beef']::text[]),
  (39, $t$Gỏi Gà$t$, $t$Vietnamese chicken salad with shredded cabbage, carrot, red onion, herbs and peanuts in a sweet, sour and salty lime dressing.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGATEERIP0GvlUxDby7XLn6YtzfiIJueHFEZpRk', $t$Gỏi gà is a Vietnamese chicken and cabbage salad with a bright lime and fish sauce dressing, plenty of herbs and a crunch of fried shallots and peanuts. Poaching the chicken gently keeps it juicy, and the poaching liquid gets reused to flavour the dressing. It makes a light meal on its own or a refreshing side to richer dishes.

**Prep:** 25 min · **Cook:** 20 min

### Equipment:

* Medium saucepan with a lid
* Large mixing bowl
* Mandoline or sharp knife

### Ingredients:

**For the chicken:**

* 500 g chicken breasts (about 2 large)
* 1 litre water
* 1 tsp fine salt
* 2 spring onions, whole
* 3 cm piece of fresh ginger (about 15 g), sliced

**For the dressing:**

* 3 tbsp (45 ml) fish sauce
* 3 tbsp (45 ml) fresh lime juice
* 2 tbsp (30 g) caster sugar
* 2 tbsp (30 ml) rice vinegar
* 1 garlic clove, minced
* 1 red chilli, finely chopped
* 2 tbsp (30 ml) warm water

**For the salad:**

* 1/4 white cabbage (about 250 g), finely shredded
* 2 carrots (about 200 g), cut into fine matchsticks
* 1/2 small red onion (about 50 g), very thinly sliced
* 1 small bunch (about 20 g) Vietnamese mint or regular mint, leaves picked
* 1 small bunch (about 20 g) coriander, roughly chopped
* 3 tbsp crispy fried shallots
* 40 g roasted peanuts, roughly chopped

### Instructions:

1. Put the chicken, water, salt, spring onions and ginger in a saucepan. Bring to a boil over a high heat, then immediately turn down to a low simmer.
2. Cover and poach for 12–15 minutes, until the chicken is just cooked through (74°C inside) and the juices run clear. Turn off the heat and leave covered for 5 minutes.
3. Meanwhile, soak the red onion slices in a bowl of cold water for 10 minutes to mellow their sharpness. Drain well.
4. Whisk all the dressing ingredients together until the sugar dissolves. Taste: it should be salty, sour and sweet in balance.
5. Lift the chicken out and cool for 10 minutes. Shred it with two forks into long strips, following the grain.
6. In a large bowl, combine the cabbage, carrot, onion and chicken. Pour over about three quarters of the dressing and toss with your hands for 1 minute, so the cabbage starts to soften.
7. Add the herbs and toss again. Taste and add more dressing if needed.
8. Pile onto a platter and scatter with the crispy shallots and peanuts just before serving, so they stay crunchy.

### Tips:

* Do not boil the chicken hard. Gentle heat keeps it tender.
* Slice the cabbage as thinly as possible. A mandoline helps.
* Dress the salad no more than 10 minutes before serving, or it turns watery.
* Use the poaching liquid as a light broth, seasoned with a little soy sauce.

### Make ahead and storage:

* Keep the shredded chicken, vegetables and dressing separately in the fridge for up to 2 days, then combine when ready to eat.

### Variations:

* Use leftover roast chicken, or poached prawns for a seafood version.
* Add a handful of rice vermicelli, cooked and cooled, to make it more filling.$t$, 4, 'goi-ga', 45, ARRAY['vietnamese']::text[], ARRAY['salads','chicken']::text[]),
  (40, $t$Vietnamese Iced Coffee$t$, $t$Strong dark-roast coffee poured over sweetened condensed milk and ice, known in Vietnam as cà phê sữa đá.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAo9X2BpO0UgKWhZJEsRmox1i8D2kASYndCqHz', $t$Cà phê sữa đá is Vietnam's iced coffee: a small, strong brew of dark-roast coffee dripped slowly over sweetened condensed milk, then poured over ice. The coffee is traditionally made in a small steel phin filter, which gives a dense, syrupy concentrate. The result is sweet, bitter and creamy in equal measure, so use a robust coffee that can stand up to the milk.

**Prep:** 3 min · **Cook:** 7 min

### Equipment:

* Vietnamese phin filter (or a moka pot or AeroPress)
* 2 heatproof glasses
* Kettle

### Ingredients:

* 4 tbsp (about 30 g) coarsely ground dark-roast coffee, such as a Robusta blend
* 4 tbsp (60 ml) sweetened condensed milk, plus more to taste
* 160 ml just-boiled water (about 95°C)
* 2 large handfuls of ice cubes

### Instructions:

1. Boil the kettle and let it stand for 30 seconds, so the water is about 95°C. Warm the phin and the glasses with a splash of hot water, then empty them.
2. Spoon 2 tbsp of condensed milk into the base of each glass.
3. Set the phin on top of one glass. Add 2 tbsp of coffee and shake it gently to level. Press the inner filter on top lightly: if too firm, the brew will not drip.
4. Pour in about 20 ml of hot water to bloom the coffee, and wait for 30 seconds until it swells and darkens.
5. Fill the phin with another 60 ml of hot water and put the lid on. It should drip steadily, taking 4–5 minutes. Repeat with the second glass.
6. When the dripping stops, remove the phin. Stir the coffee into the condensed milk until fully blended and golden-brown.
7. Fill two tall glasses with ice and pour the coffee over, stirring once. Taste and add extra condensed milk if you like it sweeter.

### Tips:

* If the coffee drips too quickly (under 3 minutes), the grind is too coarse. If it stops, loosen the filter or use a coarser grind.
* No phin? Brew 80 ml of very strong coffee per glass in a moka pot or AeroPress, and stir it into the milk.
* Chicory-blend coffee, common in Vietnam, gives an extra earthy, bittersweet note.

### Variations:

* Cà phê sữa nóng: skip the ice and drink hot, straight from the glass.
* Add 1 tbsp (15 ml) coconut cream and blend with the ice for a coconut coffee.
* For a lighter version, use 2 tbsp (30 ml) condensed milk and top up with 60 ml cold milk.

### Make ahead and storage:

* Brew a double or triple batch of coffee and chill it in a sealed jar for up to 3 days. Stir 2 tbsp (30 ml) condensed milk into each glass, pour over the cold coffee and add ice.
* Condensed milk keeps in the fridge for 1 week once opened, in a covered jar rather than the tin.

### To serve:

* Serve at once in tall glasses with a long spoon, so the condensed milk at the bottom can be stirred through as you drink.$t$, 2, 'vietnamese-iced-coffee', 10, ARRAY['vietnamese']::text[], ARRAY['drinks','vegetarian']::text[]),
  (41, $t$Soto Ayam$t$, $t$Indonesian turmeric chicken soup with lemongrass, ginger and glass noodles, topped with egg, bean sprouts and fried shallots.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGATO3X29GvlUxDby7XLn6YtzfiIJueHFEZpRkg', $t$Soto ayam is Indonesia's comforting chicken soup: a clear, golden turmeric broth scented with lemongrass, galangal and lime leaves, served over rice noodles or rice with a crowd of garnishes. Every bowl is assembled at the table, so each person can choose how much egg, sambal, fried shallot and lime to add. Poaching a whole bird-weight of bone-in chicken yields both the tender meat and the flavourful broth in one pot.

**Prep:** 20 min · **Cook:** 55 min

### Equipment:

* Large stockpot
* Small blender or pestle and mortar
* Fine sieve

### Ingredients:

**For the broth:**

* 1 kg bone-in chicken thighs and drumsticks
* 2 litres cold water
* 2 lemongrass stalks, bruised
* 4 lime leaves
* 3 cm piece of galangal (about 15 g), sliced
* 1 tsp fine salt
* 2 tbsp (30 ml) neutral oil

**For the spice paste:**

* 5 shallots (about 150 g), roughly chopped
* 4 garlic cloves
* 3 cm piece of fresh turmeric (about 15 g), or 1 tsp ground turmeric
* 3 cm piece of fresh ginger (about 15 g)
* 3 candlenuts or macadamia nuts
* 1 tsp ground coriander
* 1/2 tsp white pepper

**To serve:**

* 150 g glass noodles or rice vermicelli, soaked as per packet
* 4 eggs, hard-boiled and halved
* 100 g bean sprouts
* 2 spring onions, sliced
* 3 tbsp crispy fried shallots
* 2 limes, in wedges
* Sambal and kecap manis, on the table

### Instructions:

1. Put the chicken and water in a stockpot, bring to a boil over a high heat, then reduce to a simmer. Skim off any grey foam for the first 5 minutes.
2. Blend the spice paste ingredients with 2–3 tbsp water until smooth.
3. Heat the oil in a frying pan over a medium heat. Fry the paste for 5–6 minutes, stirring, until the raw smell cooks off and the oil begins to separate at the edges.
4. Scrape the paste into the stockpot, with the lemongrass, lime leaves, galangal and salt. Cover partly and simmer gently for 30–35 minutes, until the chicken is cooked through (74°C inside) and the broth is deeply golden.
5. Lift out the chicken and cool for 10 minutes. Strain the broth through a fine sieve into a clean pan, discarding the aromatics, and keep it hot over a low heat. Taste and season with salt and a squeeze of lime.
6. Shred the chicken from the bones, discarding skin and bones. Meanwhile, cook the noodles in boiling water per the packet and drain, and blanch the bean sprouts in the broth for 20 seconds.
7. Divide the noodles and bean sprouts between four deep bowls. Top with chicken and halved eggs.
8. Ladle over the boiling broth, about 400 ml per bowl, and finish with spring onion and fried shallots. Serve with lime, sambal and kecap manis.

### Tips:

* A bare simmer keeps the broth clear. Boiling hard makes it cloudy.
* Fresh turmeric gives the best colour and flavour, but do not wear a white shirt. Ground turmeric works.
* Frying the paste before simmering is what gives the broth depth.

### Make ahead and storage:

* The broth keeps in the fridge for 3 days or in the freezer for 3 months.
* Store chicken and garnishes separately, and boil the broth again before serving.

### Variations:

* Add cubed boiled potato, or serve with lontong rice cakes, as in the traditional Javanese version.$t$, 4, 'soto-ayam', 75, ARRAY['indonesian']::text[], ARRAY['soups','chicken']::text[]),
  (42, $t$Mie Goreng$t$, $t$Indonesian fried noodles with chicken, pak choi and egg in a sweet, savoury kecap manis sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA8LRUlboJgzyYdhl9EOtCSKX6AZanriLNopF2', $t$Mie goreng is Indonesia's everyday fried noodle dish: egg noodles wok-tossed with garlic, shallots, chilli, vegetables and a sweet, smoky sauce built on kecap manis. It is fast, filling and endlessly adaptable, and street-food versions often finish with a fried egg and pickles. Cooking over high heat in small batches is what gives the noodles their slightly charred flavour.

**Prep:** 15 min · **Cook:** 15 min

### Equipment:

* Wok or very large frying pan
* Large pan for boiling the noodles

### Ingredients:

**For the sauce:**

* 3 tbsp (45 ml) kecap manis (sweet soy sauce)
* 1 tbsp (15 ml) light soy sauce
* 1 tbsp (15 ml) oyster sauce
* 1 tbsp (15 ml) tomato ketchup
* 1 tsp (5 ml) sambal oelek or chilli paste

**For the noodles:**

* 300 g fresh or 250 g dried egg noodles
* 3 tbsp (45 ml) neutral oil
* 3 shallots (about 90 g), thinly sliced
* 3 garlic cloves, finely chopped
* 300 g boneless, skinless chicken breast or thigh, thinly sliced (or 250 g raw prawns)
* 150 g pak choi or choy sum, chopped
* 1 carrot (about 100 g), cut into thin matchsticks
* 100 g bean sprouts
* 2 spring onions, sliced
* 2 eggs

**To serve:**

* 2 tbsp crispy fried shallots
* 1 cucumber, sliced
* Lime wedges

### Instructions:

1. Stir all the sauce ingredients together in a small bowl. Have all the vegetables and chicken prepared and next to the stove, because the cooking moves fast.
2. Cook the noodles in boiling water for 2–3 minutes if fresh (follow packet timing if dried), until just tender. Drain, rinse with cold water and toss with 1 tsp oil to stop them sticking.
3. Heat 2 tbsp oil in a wok over a high heat for 1 minute. Add the shallots and garlic and stir-fry for 30 seconds until fragrant and just golden.
4. Add the chicken and stir-fry for 3–4 minutes, until browned and cooked through (74°C inside). Push to one side.
5. Add the carrot and pak choi stalks and cook for 2 minutes until just tender. Add the pak choi leaves for the last 30 seconds.
6. Push everything aside again. Add the remaining 1 tbsp oil and crack the eggs into the space. Scramble them for 1 minute, until just set, then mix through.
7. Add the noodles and sauce. Toss constantly for 2–3 minutes, using tongs, until the noodles are coated in a dark glaze and starting to caramelise at the edges.
8. Add the bean sprouts and spring onions and toss for 30 seconds more. Taste and add soy or chilli as needed.
9. Divide between bowls. Top with fried shallots and serve with cucumber and lime.

### Tips:

* Do not overcook the noodles. They finish cooking in the wok.
* If your wok is small, fry the noodles in two batches. Crowding steams them.
* Kecap manis is thick and sweet. If you cannot find it, simmer 3 tbsp dark soy sauce with 2 tbsp brown sugar for 2 minutes.

### Variations:

* Top each plate with a fried egg instead of scrambling it into the noodles.
* Make it vegetarian with fried tofu and mushrooms, and replace oyster sauce with vegetarian stir-fry sauce.$t$, 4, 'mie-goreng', 30, ARRAY['indonesian']::text[], ARRAY['noodles','dinner']::text[]),
  (43, $t$Pisang Goreng$t$, $t$Indonesian fried banana fritters in a light, crisp rice-flour batter, served hot with a drizzle of honey.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjJJX8tbCMkIGATz6aB7yRwcsp9XHvtgVCQZx', $t$Pisang goreng, fried banana fritters, are a beloved snack across Indonesia, Malaysia and the Philippines. Ripe but firm bananas are dipped in a light rice flour batter and shallow-fried until crisp outside and sweet and jammy within. The rice flour is what keeps the coating crunchy, and a little turmeric gives it a golden colour.

**Prep:** 10 min · **Cook:** 15 min · **Rest:** 5 min

### Equipment:

* Deep, heavy frying pan or saucepan
* Slotted spoon
* Plate lined with kitchen paper

### Ingredients:

**For the batter:**

* 100 g plain flour
* 50 g rice flour
* 2 tbsp (25 g) caster sugar
* 1/2 tsp baking powder
* 1/4 tsp fine salt
* 1/4 tsp ground turmeric (optional)
* 150 ml cold water, or more as needed
* 1 tbsp desiccated coconut or sesame seeds (optional)

**For the bananas:**

* 4 ripe but firm bananas (about 600 g unpeeled)
* About 500 ml neutral oil for frying (3 cm depth)

**To serve:**

* Icing sugar, honey or palm sugar syrup
* Vanilla ice cream (optional)

### Instructions:

1. Whisk the flours, sugar, baking powder, salt, turmeric and coconut in a bowl. Gradually whisk in the water until the batter is smooth and the thickness of double cream, loose enough to coat a spoon. Rest for 5 minutes while you prepare the bananas.
2. Peel the bananas and cut each in half lengthways, then across into 2 or 3 pieces. Use bananas with yellow skins and a few brown flecks, because green ones taste starchy and fully black ones fall apart.
3. Heat the oil in a heavy pan over a medium heat to 170–175°C. A drop of batter should rise and sizzle gently within about 10 seconds.
4. Dip a few banana pieces at a time into the batter, letting the excess drip off, and lower them carefully into the oil. Do not crowd the pan.
5. Fry for 3–4 minutes, turning once with a slotted spoon, until deep golden and crisp. If they brown too quickly, lower the heat a little.
6. Drain on kitchen paper for 1 minute. Repeat with the remaining pieces, bringing the oil back to temperature between batches.
7. Serve warm, dusted with icing sugar or drizzled with honey.

### Tips:

* Batter that is too thick makes a heavy coating. If it clings too thickly, whisk in 1–2 tbsp water.
* Eat them within 15 minutes for the crispiest texture.
* Strain and discard the frying oil once cool.

### Variations:

* Use plantains, which are firmer and less sweet, for a more savoury fritter.
* Add 1/2 tsp ground cinnamon to the batter, or stir in a spoonful of grated palm sugar.
* Serve with a drizzle of condensed milk and a sprinkle of grated cheese, as in Indonesian street stalls.

### To serve:

* Serve hot with a scoop of vanilla ice cream, or with strong black coffee.$t$, 4, 'pisang-goreng', 30, ARRAY['indonesian']::text[], ARRAY['snacks','desserts','vegetarian']::text[]),
  (44, $t$Sambal Matah$t$, $t$Raw Balinese sambal of sliced shallots, lemongrass, chilli and lime leaf, mixed with hot coconut oil and lime juice.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAD93nEMSCVSQO5qt0hsc3FGjxyXrDWlbUn4iJ', $t$Sambal matah is a raw sambal from Bali: thinly sliced shallots, lemongrass, chilli and makrut lime leaf, brought together with hot coconut oil and a squeeze of lime. Nothing is cooked except the oil, which wilts the shallots just enough to release their fragrance. It is bright, crunchy and lightly sour, and it is served with grilled fish, chicken, rice or fried tofu.

**Prep:** 15 min

### Equipment:

* Sharp knife and chopping board
* Small saucepan or frying pan
* Medium heatproof bowl

### Ingredients:

* 8 shallots (about 240 g), very thinly sliced
* 3 lemongrass stalks, tender inner white part only (about 30 g), very finely sliced
* 4–6 red bird's eye chillies (about 15 g), finely chopped
* 2 makrut lime leaves (about 2 g), central rib removed, finely shredded
* 2 garlic cloves, finely chopped
* 1 tsp shrimp paste (terasi), toasted (optional)
* 1 tsp fine salt, or to taste
* 1/2 tsp caster sugar
* 4 tbsp (60 ml) coconut oil, or neutral oil
* 3 tbsp (45 ml) fresh lime juice (from about 2 limes)

### Instructions:

1. Peel and slice the shallots as thinly as you can, about 1 mm, using a very sharp knife or a mandoline. Uneven, thick pieces taste harsh.
2. Remove the tough outer layers of the lemongrass and cut off the woody top. Slice the tender base into paper-thin rounds.
3. Put the shallots, lemongrass, chillies, lime leaves, garlic, salt and sugar in a heatproof bowl. Mix with your fingertips for 1 minute, gently squeezing the shallots so they release some juice.
4. If using shrimp paste, wrap it in foil and toast it in a dry pan over a medium heat for 1 minute per side. Crumble it into the bowl.
5. Heat the oil in a small pan over a medium-high heat for 1–2 minutes, until hot and shimmering but not smoking (about 160°C). Pour it directly over the mixture. It should sizzle and the shallots will turn glossy and perfumed.
6. Stir well, let it cool for 5 minutes, then add the lime juice. Taste and adjust: it should be fresh, salty, sour and hot, with a gentle sweetness.
7. Serve within 1 hour for the best crunch, spooned over or alongside grilled food.

### Tips:

* Cut everything fine. This is a relish eaten raw, so texture matters more than usual.
* Wear gloves when chopping bird's eye chillies, or wash your hands well with soap and avoid your eyes.
* Do not make it too far ahead, because the lime juice dulls the colour.

### Make ahead and storage:

* Keep covered in the fridge for up to 1 day. Add the lime juice just before serving.
* It does not freeze well.

### Variations:

* Replace the lime leaves with 1 tbsp finely chopped kaffir lime zest.
* Add a tomato, deseeded and finely diced, for a juicier relish.

### To serve:

* Serve with grilled or fried fish, chicken satay, plain rice, or fried tempeh.$t$, 6, 'sambal-matah', 15, ARRAY['indonesian']::text[], ARRAY['dips-and-sauces']::text[]),
  (45, $t$Sinigang na Baboy$t$, $t$Filipino sour pork soup with tamarind, tomato, daikon, green beans and water spinach.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAs3xkbQdyhR8FCZK39gPcMw6s4mB5orAbXd0n', $t$Sinigang na baboy is the Filipino sour pork soup, a comforting, tangy broth cooked with tomato and onion, and thickened with vegetables. The sourness traditionally comes from tamarind, which gives a clean, fruity tartness rather than the sharpness of vinegar. Pork ribs simmered until tender make a rich broth that balances the acidity, and fish sauce at the table lets everyone season their own bowl.

**Prep:** 15 min · **Cook:** 1 hour 30 min

### Equipment:

* Large stockpot or Dutch oven
* Fine sieve (if using fresh tamarind)

### Ingredients:

* 1 kg pork ribs or pork belly, cut into 5 cm pieces
* 2 litres water
* 1 large onion (about 200 g), quartered
* 3 ripe tomatoes (about 300 g), quartered
* 2 tbsp (30 ml) fish sauce, plus more to taste
* 30 g sinigang mix (tamarind soup base), or 100 g fresh tamarind pulp, simmered and strained
* 1 daikon radish (about 250 g), peeled and cut into 1 cm rounds
* 150 g long green beans, cut into 5 cm lengths
* 2 long green chillies (siling haba)
* 1 aubergine (about 250 g), cut into 3 cm pieces
* 200 g water spinach (kangkong) or baby spinach, thick stems trimmed
* Salt and black pepper

### Instructions:

1. Put the pork in the stockpot, cover with the water and bring to a boil over a high heat. Cook for 5 minutes, skimming the grey foam from the surface.
2. Add the onion and tomatoes. Reduce the heat to low, cover and simmer for 1 hour, until the pork is almost tender and the tomatoes have broken down. If the water drops below the meat, add a little more.
3. Add the tamarind: stir in the sinigang mix, or add the strained fresh tamarind liquid. Add the fish sauce and daikon, and simmer for 10 minutes, until the daikon is just tender.
4. Add the long beans, whole chillies and aubergine and simmer for 8–10 minutes, until the vegetables are soft but not mushy and the pork is fork-tender.
5. Taste. It should be clearly sour and savoury. Add more tamarind for sourness or more fish sauce for salt, and season with pepper.
6. Stir in the greens and turn off the heat. Cover for 2 minutes, until just wilted and bright green.
7. Ladle into deep bowls with plenty of broth and some of each vegetable. Serve with plain rice and fish sauce on the side.

### Tips:

* Skim well in the first 10 minutes for a clear broth.
* Add the vegetables in order of how long they cook, so none turns to mush.
* If you want a mellower sourness, add the tamarind in two stages, tasting as you go.
* Fresh tamarind: soak 100 g pulp in 300 ml hot water for 15 minutes, mash and strain, discarding seeds.

### Make ahead and storage:

* The broth is better the next day. Keep in the fridge for 3 days, or freeze for up to 2 months.
* Reheat gently and add fresh greens at the end.

### Variations:

* Use prawns, salmon belly or beef short ribs, adjusting the cooking time. Prawns need only 3 minutes.
* Add taro or sweet potato for a thicker, creamier broth.$t$, 4, 'sinigang', 105, ARRAY['filipino']::text[], ARRAY['soups','pork']::text[]),
  (46, $t$Kare-Kare$t$, $t$Filipino oxtail stew in a thick peanut sauce with aubergine, green beans and pak choi, eaten with shrimp paste.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAw85xxFZVzTo8FADGaIl4N7sB3vpnk95PEghx', $t$Kare-kare is a festive Filipino stew of oxtail and tripe or beef in a thick, mild peanut sauce, coloured orange with annatto and thickened with toasted ground rice. Its rich, nutty gravy is balanced by bagoong, the salty fermented shrimp paste served on the side, and by tender vegetables. It takes patience, but most of the time is unattended simmering.

**Prep:** 30 min · **Cook:** 3 hours

### Equipment:

* Large heavy pot or Dutch oven with a lid
* Frying pan (for toasting the rice)
* Blender or pestle and mortar

### Ingredients:

**For the stew:**

* 1.2 kg oxtail, cut into 4 cm pieces
* 500 g beef shin or brisket, cut into 4 cm chunks
* 2.5 litres water
* 1 large onion (about 200 g), quartered
* 2 tsp fine salt
* 1 tbsp (15 ml) annatto oil (see below), or neutral oil
* 4 garlic cloves, minced
* 150 g smooth peanut butter (unsweetened)
* 50 g uncooked jasmine rice
* 2 tbsp (30 ml) fish sauce, to taste

**For the annatto oil:**

* 3 tbsp (45 ml) neutral oil
* 1 tbsp annatto (achiote) seeds

**For the vegetables:**

* 1 aubergine (about 250 g), cut into thick slices
* 150 g green beans, cut into 5 cm lengths
* 1 small pak choi (about 150 g), quartered
* 1 banana blossom or 100 g sliced courgette (optional)

**To serve:**

* Bagoong alamang (shrimp paste), about 4 tbsp
* Lime wedges and steamed rice

### Instructions:

1. Put the oxtail and beef shin in the pot with the water, onion and salt. Bring to a boil over a high heat, skim off the foam for the first 10 minutes, then reduce to a low simmer.
2. Cover and simmer for 2 hours 15 minutes, until the oxtail is nearly tender and the meat starts to pull from the bone. Top up with hot water if it drops below the meat.
3. Meanwhile, warm the 3 tbsp oil and annatto seeds in a small pan over a low heat for 3–4 minutes until the oil turns deep orange. Strain and discard the seeds.
4. Toast the rice in a dry frying pan over a medium heat for 4–5 minutes until golden and nutty. Grind to a fine powder in a blender or mortar.
5. In a small frying pan, heat 1 tbsp annatto oil over a medium heat and fry the garlic for 1 minute. Stir in the peanut butter and ground rice, then ladle in 200 ml of the hot broth. Whisk to a smooth paste.
6. Stir the peanut mixture into the pot. Simmer uncovered for 30–40 minutes, stirring regularly so the bottom does not catch, until the meat is very tender and the sauce is thick enough to coat a spoon.
7. Season with fish sauce and taste. It should be rich, nutty and lightly savoury.
8. Add the aubergine and green beans and simmer for 8 minutes. Add the pak choi for the last 2 minutes, until the vegetables are just tender.
9. Spoon the stew into bowls with some of each vegetable. Serve with rice, lime and a small bowl of bagoong on the side, and add it to taste as you eat.

### Tips:

* Use unsweetened peanut butter, and add a little at a time if you are unsure.
* Chill the stew overnight and skim off the solid orange fat before reheating, for a cleaner flavour.
* Keep the simmer low. Rolling boils toughen the oxtail.
* If using tripe, simmer it separately for 1 hour before adding.

### Make ahead and storage:

* Keeps in the fridge for 4 days. The sauce thickens, so loosen with a splash of water.
* Freeze the stew without the vegetables for up to 3 months.$t$, 4, 'kare-kare', 210, ARRAY['filipino']::text[], ARRAY['stews','beef']::text[]),
  (47, $t$Halo-Halo$t$, $t$Filipino dessert of shaved ice, evaporated milk, sweet beans, coconut gel, jackfruit, banana and ube ice cream, mixed together as you eat.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAh9I9sI6SatcgYn0VMDQwXqzsx39HjpZThd28', $t$Halo-halo, Tagalog for "mix-mix", is the Philippines' great summer dessert: a tall glass of shaved ice layered with sweet beans, fruit, jelly and coconut, topped with ube ice cream and leche flan, then doused in evaporated milk. You stir it all together before eating, so each spoonful is a different mix of creamy, icy, chewy and soft. Most of the components are jarred and available from Asian shops, so assembly takes minutes.

**Prep:** 15 min

### Equipment:

* 2 tall glasses
* Ice shaver or a strong blender
* Long spoons

### Ingredients:

**For the base:**

* 500 g ice cubes, finely shaved or crushed (about 250 g per glass)
* 100 ml evaporated milk, well chilled
* 2 tbsp (30 ml) condensed milk, plus more to taste

**For the layers, per glass:**

* 2 tbsp (about 30 g) sweetened red kidney beans or red mung beans
* 2 tbsp (about 30 g) sweetened garbanzo beans (chickpeas)
* 2 tbsp (about 30 g) sweetened saba bananas (or ripe banana slices tossed in 1 tsp sugar)
* 2 tbsp (about 30 g) nata de coco (coconut gel)
* 2 tbsp (about 30 g) kaong (sugar palm fruit)
* 1 tbsp (about 15 g) macapuno (sweetened coconut strings)
* 1 tbsp (about 15 g) cooked tapioca pearls or sago

**To top:**

* 2 scoops ube (purple yam) ice cream
* 2 slices leche flan (crème caramel)
* 2 tbsp crushed pinipig (toasted rice flakes) or crisp rice cereal

### Instructions:

1. Chill the glasses in the freezer for 10 minutes, and keep the evaporated milk in the fridge until needed. Drain the jars of beans, fruit and jellies well in a sieve so the dessert is not watery.
2. Shave the ice into a fine, snowy texture using an ice shaver, or blitz in a blender in short pulses for 20–30 seconds. Work quickly so it does not melt.
3. In each glass, layer the sweetened beans, chickpeas, banana, nata de coco, kaong, macapuno and tapioca, each about 2 tbsp, filling about a third of the glass.
4. Pack the shaved ice generously on top, mounding it above the rim, about 250 g per glass.
5. Drizzle 1 tbsp condensed milk over each mound, then pour 50 ml of the evaporated milk around the edge so it soaks down through the ice.
6. Top each with a scoop of ube ice cream and a slice of leche flan, and sprinkle with pinipig.
7. Serve immediately with a long spoon, and mix everything together before eating.

### Tips:

* Serve right away. Shaved ice melts within minutes and dilutes the layers.
* Chill all components beforehand so the ice stays frozen longer.
* Adjust the sweetness with extra evaporated milk rather than more condensed milk, since the toppings are already sweet.

### Variations:

* Add fresh jackfruit, sweet potato, or diced mango.
* Replace the ice cream with a scoop of mango or vanilla.
* For a quick version, use only 4 or 5 layers of your favourite fillings.$t$, 2, 'halo-halo', 15, ARRAY['filipino']::text[], ARRAY['desserts','vegetarian']::text[]),
  (48, $t$Sisig$t$, $t$Chopped, crisp-edged pork belly with onion, chilli and lime, served sizzling and topped with a fried egg. A Pampanga classic.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA1b7s9TAUX2B1juWKQdZyHemIAz9tgNbwVRf5', $t$Sisig is a Filipino dish from Pampanga, traditionally made from the pig's head, simmered, grilled and chopped, then finished on a sizzling plate with onion, chilli and calamansi. This home version uses pork belly and shoulder, which gives you the same mix of crisp, fatty and tender pieces without a butcher's order. The sharp lime juice and chilli cut through the richness, and a raw egg or a fried egg on top makes it even better.

**Prep:** 20 min · **Cook:** 1 hour 15 min · **Rest:** 15 min

### Equipment:

* Large saucepan
* Heavy cast-iron skillet or sizzling plate
* Sharp knife or cleaver

### Ingredients:

**For simmering the pork:**

* 500 g pork belly, in one piece
* 300 g boneless pork shoulder, in one piece
* 1.5 litres water
* 1 small onion, halved
* 1 tbsp whole black peppercorns
* 3 bay leaves
* 2 tsp fine salt
* 100 ml white vinegar

**For finishing:**

* 2 tbsp (30 ml) neutral oil
* 1 large red onion (about 200 g), finely chopped
* 4 garlic cloves, minced
* 3 cm piece of fresh ginger (about 15 g), finely chopped
* 2–3 red chillies (siling labuyo), finely chopped
* 2 tbsp (30 ml) soy sauce
* 4 tbsp (60 ml) calamansi juice or lime juice (from about 2 limes)
* 100 g chicken livers (optional), simmered and finely chopped
* 2 tbsp (30 ml) mayonnaise (optional, for creaminess)
* Salt and black pepper
* 4 eggs, for topping

### Instructions:

1. Put the pork belly and shoulder in a saucepan with the water, halved onion, peppercorns, bay leaves, salt and vinegar. Bring to a boil, skim, then lower the heat and simmer, partly covered, for 1 hour until a knife slides in easily (about 90°C inside).
2. Lift the pork out and pat dry thoroughly with kitchen paper. Leave to air-dry for 15 minutes. Dry meat crisps better.
3. Heat a grill to its highest setting. Grill the pork 8–10 cm from the element for 6–8 minutes per side until the skin and fat blister and turn crisp and golden, with some charred edges.
4. Cool the pork for 5 minutes, then chop into small 5 mm pieces, mixing the lean and fatty parts evenly.
5. Heat the oil in a heavy skillet over a high heat until almost smoking. Add the pork and fry for 3–4 minutes, without stirring much, until sizzling and crisp at the edges.
6. Add the red onion, garlic, ginger and chilli, and fry for 2 minutes, until the onion softens a little but retains some crunch.
7. Stir in the soy sauce, chicken livers if using, and half the calamansi juice. Cook for 1–2 minutes more until the liquid reduces and it sizzles. Fold in the mayonnaise, if using.
8. Taste and add more calamansi, pepper or chilli. Fry the eggs sunny-side up in a separate pan for 2–3 minutes.
9. Serve the sisig on the hot skillet, topped with an egg on each portion, and squeeze over the remaining lime juice.

### Tips:

* Drying the meat before grilling is the key to crisp pieces.
* Keep the skillet hot so the pork sizzles and does not stew.
* The chicken liver is traditional and thickens the mixture, but it is optional.

### Make ahead and storage:

* The simmered pork keeps in the fridge for 3 days, so you can finish it on the day.
* Leftover sisig keeps for 2 days. Reheat in a hot frying pan for 4–5 minutes to re-crisp.

### To serve:

* Serve with steamed rice, extra calamansi and chilli vinegar.$t$, 4, 'sisig', 110, ARRAY['filipino']::text[], ARRAY['pork','dinner']::text[]),
  (49, $t$Arroz Caldo$t$, $t$Filipino chicken and rice porridge with plenty of ginger and garlic, turmeric colour, fish sauce, boiled egg and fried garlic.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARvCUmUzckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$Arroz caldo is the Filipino chicken and rice porridge, a Spanish-influenced name for a dish that is essentially a comforting lugaw: glutinous rice simmered in a ginger-rich broth until creamy. It is coloured with saffron or kasubha, topped with crispy garlic and boiled egg, and finished with a squeeze of calamansi. Eaten for breakfast, on rainy days and when you feel unwell, it is simple and deeply restorative.

**Prep:** 15 min · **Cook:** 55 min

### Equipment:

* Large heavy pot with a lid
* Small frying pan (for the garlic)

### Ingredients:

* 2 tbsp (30 ml) neutral oil
* 1 large onion (about 200 g), finely chopped
* 6 garlic cloves, minced
* 5 cm piece of fresh ginger (about 25 g), cut into thin matchsticks
* 800 g bone-in chicken thighs and drumsticks
* 200 g glutinous rice, rinsed
* 50 g jasmine rice, rinsed
* 1.8 litres chicken stock or water
* 3 tbsp (45 ml) fish sauce, plus more to taste
* 1/4 tsp saffron threads, or 1/2 tsp ground turmeric
* Salt and white pepper

**To serve:**

* 4 eggs, hard-boiled and halved
* 4 spring onions, finely sliced
* 4 tbsp crispy fried garlic (see step 1)
* 2 limes or 4 calamansi, in wedges
* Extra fish sauce

### Instructions:

1. For the crispy garlic, heat 4 tbsp neutral oil in a small pan over a medium-low heat and fry 5 thinly sliced garlic cloves for 2–3 minutes, until pale golden. Lift out immediately onto kitchen paper, as they crisp as they cool.
2. Heat the 2 tbsp oil in the pot over a medium heat. Fry the onion for 4–5 minutes until soft and translucent. Add the minced garlic and ginger and cook for 1 minute, until fragrant.
3. Add the chicken pieces and cook for 4–5 minutes, turning, until lightly browned on the outside.
4. Stir in both rices for 2 minutes, coating the grains in the oil until slightly translucent at the edges.
5. Pour in the stock, add the fish sauce and saffron, and bring to a boil. Reduce to a low simmer, cover with the lid slightly ajar, and cook for 35–40 minutes, stirring every 5 minutes towards the end so the rice does not stick.
6. Lift out the chicken, shred the meat off the bones and return it to the pot. Discard the bones and skin. Cook for 5 minutes more, until the porridge is thick, creamy and the chicken is tender (74°C inside).
7. Add a splash of hot water if it is thicker than you like. Taste and season with fish sauce, salt and white pepper.
8. Ladle into bowls and top with egg, crispy garlic and spring onion. Serve with calamansi and fish sauce on the side.

### Tips:

* Glutinous rice is what makes it creamy. All jasmine rice gives a thinner result.
* The porridge thickens as it stands, so keep a kettle of hot water to loosen it.
* Saffron gives colour and floral flavour. Turmeric is a cheaper alternative.

### Make ahead and storage:

* Keeps in the fridge for 3 days. Reheat with a splash of water, stirring over a low heat for 5–6 minutes.
* Freeze in portions for up to 2 months.

### Variations:

* Use leftover roast chicken, and add it for the last 10 minutes.
* Stir through a handful of baby spinach at the end.$t$, 4, 'arroz-caldo', 70, ARRAY['filipino']::text[], ARRAY['rice','chicken','soups']::text[]),
  (50, $t$Gravlax$t$, $t$Salmon cured for two days in salt, sugar, white pepper and dill, sliced thin and served with a sweet mustard and dill sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAJ0ayQMqWEGKUIT1CnexfLsVlh79JwDXrcQq0', $t$Gravlax is the Swedish cured salmon, "grave salmon" because fishermen once buried it in the sand to ferment. The modern method is much simpler: a salt, sugar and dill cure that draws out moisture and firms the flesh over two days in the fridge. It needs no cooking and little effort, but it does need patience, a very fresh fillet and a weight on top.

**Prep:** 20 min · **Rest:** 48 hours

### Equipment:

* Non-reactive dish or tray, large enough to hold the fillet
* Cling film
* Weights, such as 2 tins or a small board
* Long, thin, sharp knife

### Ingredients:

**For the fish:**

* 1 side of very fresh salmon (about 800 g), skin on, pin-boned, scaled
* 60 g coarse sea salt
* 60 g caster sugar
* 1 tbsp whole white peppercorns, coarsely crushed
* 1 large bunch (about 60 g) fresh dill, roughly chopped
* 2 tbsp (30 ml) aquavit or vodka (optional)

**For the mustard and dill sauce (hovmästarsås):**

* 3 tbsp (45 g) Dijon mustard
* 1 tbsp (15 g) caster sugar
* 1 tbsp (15 ml) white wine vinegar
* 100 ml neutral oil
* 2 tbsp chopped fresh dill
* Salt and black pepper

**To serve:**

* Rye or crispbread
* Lemon wedges
* Boiled new potatoes

### Instructions:

1. Check the salmon with your fingers for pin bones and pull out any with tweezers. If the fish was frozen, it must have been frozen for at least 24 hours at -20°C beforehand, as the cure does not kill parasites.
2. Mix the salt, sugar and crushed peppercorns in a bowl. Spread half the dill on a large sheet of cling film, long enough to wrap the fish twice.
3. Lay the salmon skin-side down on the dill. Brush with aquavit if using, then rub the salt mixture all over the flesh, pressing it in, and cover with the remaining dill.
4. Wrap the cling film tightly over the fish, folding in the ends, and transfer to a dish with the flesh side facing up. Put a board on top and weigh it down with 2 tins.
5. Refrigerate for 48 hours (2 days), turning the parcel over every 12 hours and spooning the brine back over the fish. The flesh should turn firm and slightly translucent.
6. For the sauce, whisk the mustard, sugar and vinegar in a bowl, then slowly whisk in the oil until thick and glossy. Stir in the dill and season.
7. Unwrap the salmon, scrape off the dill and cure, and pat dry. Do not rinse, or the surface will be wet.
8. With a long, sharp knife held almost parallel to the board, cut thin slices (2–3 mm) off the skin, working from the tail end towards the head.
9. Serve the slices with the sauce, lemon, bread and potatoes.

### Tips:

* Use only the freshest, best-quality fish, ideally labelled sushi grade, as it is not cooked.
* If the cure seems too salty after 2 days, rinse briefly and pat dry.
* Slice thinly against the grain, not too early. A well-chilled, firm fillet is easier to cut.

### Make ahead and storage:

* Wrapped tightly, sliced or whole, gravlax keeps in the fridge for up to 5 days after curing.
* Freeze in portions for up to 1 month. Thaw in the fridge overnight.

### Variations:

* Add 1 tbsp crushed juniper berries, the zest of 1 lemon, or 2 tbsp grated beetroot for a pink cure.$t$, 8, 'gravlax', 2900, ARRAY['swedish']::text[], ARRAY['seafood','appetisers']::text[]),
  (51, $t$Janssons Frestelse$t$, $t$Swedish gratin of sliced potato, onion and spiced sprats or anchovies baked in cream until golden. A Christmas table staple.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAmSXqcBLm4OQxpB3SDaWbzsA1Y02w5lhXGnfR', $t$Janssons frestelse, "Jansson's temptation", is the Swedish Christmas table's creamy potato gratin, layered with onion and anchovy-like sprats. The fish is Swedish ansjovis, lightly spiced sprats in sweet brine, not the salty Mediterranean anchovy, so the result is savoury and mildly sweet rather than fishy. Cream and the brine from the tin soak the matchstick potatoes as they bake, until golden and bubbling on top.

**Prep:** 20 min · **Cook:** 55 min · **Rest:** 5 min

### Equipment:

* 2 litre ovenproof dish (about 25 x 20 cm)
* Sharp knife or mandoline
* Frying pan

### Ingredients:

* 1 kg waxy or all-purpose potatoes, such as Maris Piper or Charlotte
* 2 large onions (about 400 g), thinly sliced
* 2 tbsp (30 g) butter, plus extra for greasing
* 2 tins (about 120 g each) Swedish ansjovis (spiced sprats), drained with 4 tbsp (60 ml) of the brine reserved
* 300 ml double cream
* 100 ml whole milk
* 1/4 tsp ground white pepper
* 3 tbsp dried breadcrumbs
* 1 tbsp (15 g) cold butter, diced, for the top
* Salt, if needed

### Instructions:

1. Heat the oven to 200°C (180°C fan). Butter the dish generously.
2. Peel the potatoes and cut into matchsticks about 5 mm thick, by hand or with a mandoline. Keep them dry rather than soaking them, to preserve the starch.
3. Melt 2 tbsp butter in a frying pan over a medium-low heat. Cook the onions for 8–10 minutes, stirring, until soft and translucent but not browned.
4. Spread a third of the potatoes in the dish, then half the onions and half the sprats. Repeat with another third of the potatoes, the rest of the onions and sprats. Finish with the last of the potatoes.
5. Mix the cream, milk, white pepper and 2 tbsp of the reserved brine. Pour half of it over the dish.
6. Bake for 20 minutes, then pour over the remaining cream mixture and press the potatoes down so they are submerged.
7. Scatter with breadcrumbs and dot with diced butter. Bake for another 30–35 minutes, until the top is deep golden and the potatoes are tender when pierced with a knife (about 90°C inside).
8. Rest for 5 minutes so the cream thickens, then serve hot from the dish.

### Tips:

* Use Swedish ansjovis (spiced sprats, also sold as "Abba" or "Ansjovis"). Regular anchovy fillets are much saltier, so reduce them to half and omit the brine.
* Do not salt until you taste: the sprats and brine are already salty.
* Covering with foil for the first 20 minutes helps the potatoes cook through if the top browns too fast.

### Make ahead and storage:

* Assemble up to a day ahead, cover and chill, then bake for 5 extra minutes.
* Leftovers keep in the fridge for 3 days. Reheat at 180°C (160°C fan) for 15 minutes.

### Variations:

* For a gentler dish, replace half the sprats with finely chopped smoked salmon, or leave out fish for a vegetarian version.

### To serve:

* Serve as part of a julbord, with ham, meatballs and pickled beetroot.$t$, 6, 'janssons-frestelse', 80, ARRAY['swedish']::text[], ARRAY['sides']::text[]),
  (52, $t$Råggmunk$t$, $t$Swedish potato pancakes fried in butter until crisp at the edges, served with fried bacon and lingonberry jam.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARvuvnszckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$Råggmunk are Swedish potato pancakes made with grated raw potato held together by a thin batter, fried in butter until crisp and lacy at the edges. They are traditionally served with crispy bacon and lingonberry jam, a mix of salty, fatty and sharp that makes the dish. Unlike rösti, the batter makes them thinner and more tender, and a little rye flour gives the name and a nutty flavour.

**Prep:** 15 min · **Cook:** 25 min

### Equipment:

* Large non-stick or cast-iron frying pan
* Box grater
* Clean tea towel

### Ingredients:

**For the pancakes:**

* 600 g floury potatoes, such as Maris Piper or King Edward, peeled
* 200 ml whole milk
* 2 eggs
* 60 g rye flour (or plain flour)
* 30 g plain flour
* 1/2 tsp fine salt
* 1/4 tsp ground white pepper
* About 60 g butter, for frying

**To serve:**

* 8 rashers of streaky bacon
* 6 tbsp lingonberry jam (or cranberry sauce)

### Instructions:

1. Heat the oven to 200°C (180°C fan) for the bacon. Line a tray with baking parchment.
2. Whisk the milk, eggs, both flours, salt and pepper in a large bowl to a smooth, thin batter, about the thickness of single cream.
3. Grate the potatoes on the coarse side of the grater, straight into the batter, working quickly so they do not turn grey. Stir well. Squeezing the potato is not needed: the batter relies on its starch and moisture.
4. Lay the bacon on a baking tray and cook at 200°C (180°C fan) for 12–15 minutes, until crisp, before you start frying. Alternatively fry in a dry pan for 6–8 minutes.
5. Melt about 15 g butter in the pan over a medium heat until foaming. Spoon in 3–4 tbsp of batter per pancake, and spread thin to about 10 cm across, 3–4 mm thick.
6. Fry for 3–4 minutes until the underside is deep golden and the edges are lacy and crisp. Flip carefully and cook for 2–3 minutes more, until golden and the potato is tender.
7. Keep warm on a tray in the oven once the bacon is out and the temperature is turned down to 100°C (80°C fan). Repeat with the rest of the batter, adding butter for each batch and stirring the batter before each ladle, since the potato settles.
8. Serve hot, with bacon and a spoonful of lingonberry jam.

### Tips:

* Grate the potatoes last and cook immediately. Grated potato oxidises and discolours within minutes.
* Keep the pancakes thin. Thick ones stay raw in the centre.
* Medium heat is right: too hot and the outside burns before the potato softens.

### Variations:

* Add a little grated onion or chopped chives to the batter.
* Serve with sour cream and smoked salmon instead of bacon.

### Make ahead and storage:

* Best eaten fresh. Leftovers keep in the fridge for 2 days, and reheat in a hot dry pan for 2 minutes per side.$t$, 4, 'raggmunk', 40, ARRAY['swedish']::text[], ARRAY['pancakes','dinner']::text[]),
  (53, $t$Kladdkaka$t$, $t$Swedish sticky chocolate cake with a crisp top and a soft, fudgy middle. It is mixed in one pan and needs no whisking.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAmYCdRxLm4OQxpB3SDaWbzsA1Y02w5lhXGnfR', $t$Kladdkaka, "sticky cake", is Sweden's famous gooey chocolate cake: closer to a brownie than a sponge, with a thin crust and a fudgy, almost molten middle. The batter is stirred together in one pan with no mixer, and the cake is deliberately underbaked, so timing matters more than technique. Serve it slightly warm with cream or berries, and expect it to be even better the next day.

**Prep:** 10 min · **Cook:** 20 min · **Rest:** 30 min

### Equipment:

* 20 cm springform tin
* Medium saucepan
* Wooden spoon

### Ingredients:

* 125 g unsalted butter, plus extra for greasing
* 1 tbsp cocoa powder, for dusting the tin
* 2 large eggs
* 200 g caster sugar
* 75 g plain flour
* 4 tbsp (about 25 g) unsweetened cocoa powder
* 1 tsp vanilla sugar, or 1 tsp (5 ml) vanilla extract
* 1/4 tsp fine salt
* Icing sugar, to dust

**To serve:**

* Whipped cream or crème fraîche
* Fresh raspberries or strawberries

### Instructions:

1. Heat the oven to 180°C (160°C fan). Grease the tin well with butter and dust with cocoa, tapping out the extra. This gives a cleaner release and a dark crust.
2. Melt the butter in a medium saucepan over a low heat for 2–3 minutes. Remove from the heat and let it cool for 2 minutes.
3. Whisk the eggs and sugar into the butter for about 1 minute, just until combined. Do not whisk until airy: a dense batter is what makes the cake sticky.
4. Sift the flour, cocoa and salt over the mixture, add the vanilla, and fold with a spatula until just combined with no streaks of flour.
5. Scrape into the tin and level the top.
6. Bake in the middle of the oven for 18–20 minutes. The edges should be set and the top cracked and dry, but the centre should still wobble gently and look soft and glossy when you shake the tin.
7. Cool in the tin for 30 minutes. The middle will continue to set. Run a knife around the edge and release the tin.
8. Dust with icing sugar and serve in wedges, warm or at room temperature, with cream and berries.

### Tips:

* Err on the side of underbaking. A skewer should come out with moist, sticky crumbs rather than clean.
* Chilled overnight, the cake becomes dense and fudgy, almost like a truffle.
* Use a good cocoa powder: it is the main flavour.

### Make ahead and storage:

* Keeps in an airtight container for 3 days at room temperature, or 5 days in the fridge.
* Freeze slices for up to 2 months. Thaw at room temperature for 1 hour.
* Warm a slice in a microwave for 15 seconds to bring back the gooey middle.

### Variations:

* Add 50 g chopped dark chocolate or a handful of chopped hazelnuts to the batter.
* Serve with vanilla ice cream or salted caramel sauce.$t$, 8, 'kladdkaka', 60, ARRAY['swedish']::text[], ARRAY['cakes','desserts','vegetarian']::text[]),
  (54, $t$Hallongrottor$t$, $t$Swedish buttery shortbread biscuits with a raspberry jam filling in a small hollow, known as raspberry caves.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAghsssoDzf4yTAkiEL8WHQZ0mRvjDcoM5J3dS', $t$Hallongrottor, "raspberry caves", are the Swedish thumbprint biscuits: buttery, crumbly rounds of vanilla dough with a hollow in the middle filled with raspberry jam. They are a staple of the Swedish fika and of the seven kinds of cookies traditionally baked for Christmas. The dough is easy and uses only a few ingredients, so the texture depends on cold butter and a light hand.

**Prep:** 25 min · **Cook:** 15 min · **Rest:** 20 min

### Equipment:

* 2 baking trays
* Baking parchment
* Wire rack
* Small teaspoon or a thimble

### Ingredients:

* 200 g unsalted butter, softened
* 100 g caster sugar
* 1 tbsp vanilla sugar, or 1 tsp (5 ml) vanilla extract
* 1 tsp (5 ml) almond extract (optional)
* 300 g plain flour
* 1/4 tsp fine salt
* About 100 g raspberry jam (about 5 tbsp), thick and seedless if possible
* Pearl sugar or icing sugar, to finish (optional)

### Instructions:

1. Heat the oven to 175°C (155°C fan). Line two baking trays with parchment.
2. Beat the butter, caster sugar and vanilla together for 2–3 minutes with a wooden spoon or an electric whisk, until pale and creamy.
3. Add the flour and salt and mix just until a soft dough forms. Do not overwork it, or the biscuits turn tough.
4. Wrap the dough and chill for 20 minutes, until firm enough to roll without sticking.
5. Roll level teaspoons of dough (about 15 g each) between your palms into smooth balls, to make about 30. Place on the trays, 3 cm apart, as they spread slightly.
6. Press a hollow in the centre of each ball with your thumb or the end of a wooden spoon, about 1 cm deep. If the edges crack, pinch them back together.
7. Spoon about 1 tsp (5 g) jam into each hollow, filling to just below the rim so it does not overflow.
8. Bake one tray at a time on the middle shelf for 12–15 minutes, until the bases are pale golden and the edges are just coloured. They should still look pale on top.
9. Cool on the trays for 5 minutes, then move to a wire rack to cool completely, for about 15 minutes. Dust with a little icing sugar before serving.

### Tips:

* Use thick jam. Runny jam bubbles over and burns on the tray, so simmer thin jam for 5 minutes to thicken.
* Keep the dough chilled between batches, so it stays easy to shape.
* The dough should be soft but not sticky. If too soft, chill for 10 more minutes.

### Make ahead and storage:

* Store in an airtight tin for up to 5 days.
* Freeze shaped, unfilled and unbaked dough balls for up to 2 months. Bake from frozen for 3 minutes more, then fill.

### Variations:

* Use blackcurrant, apricot or strawberry jam.
* Roll the balls in pearl sugar before baking for a crunchy finish.$t$, 30, 'hallongrottor', 60, ARRAY['swedish']::text[], ARRAY['biscuits-and-cookies','vegetarian']::text[]),
  (55, $t$Ärtsoppa$t$, $t$Swedish yellow pea soup with smoked pork, onion and marjoram, served with mustard. Traditionally eaten on Thursdays.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA9fehdFjvfLurwOSjaqm1HW23JhlAGDB4N8d7', $t$Ärtsoppa is the Swedish yellow pea soup, traditionally eaten on Thursdays, and followed by pancakes with jam. Dried yellow split peas are simmered with a ham hock or smoked pork until creamy, and flavoured with marjoram and a spoonful of mustard at the table. It is plain, hearty and very economical, and it improves the next day.

**Prep:** 10 min · **Cook:** 1 hour 30 min

### Equipment:

* Large heavy saucepan or Dutch oven
* Slotted spoon

### Ingredients:

* 500 g dried yellow split peas, rinsed
* 1.8 litres cold water
* 1 smoked ham hock (about 800 g), or 400 g smoked pork belly in one piece
* 1 large onion (about 200 g), finely chopped
* 2 carrots (about 200 g), diced
* 2 bay leaves
* 2 tsp dried marjoram (or 2 tsp dried thyme)
* 1 tsp ground ginger (optional)
* Salt and black pepper

**To serve:**

* Swedish or Dijon mustard
* Crusty bread
* A few slices of cooked ham (optional)

### Instructions:

1. Put the split peas and water in a large pan. Bring to a boil over a high heat, then reduce to a simmer. Skim off any foam and loose pea skins for the first 5 minutes.
2. Add the ham hock, onion, carrots, bay leaves, marjoram and ginger. Return to a gentle simmer.
3. Cover with the lid slightly ajar and cook for 1 hour 15 minutes, stirring now and then, until the peas have collapsed and the soup is thick and creamy.
4. Lift out the hock onto a board and cool for 10 minutes. Remove the skin and bone, then shred the meat into bite-sized pieces.
5. Return the meat to the pan. If the soup is too thick, loosen with up to 200 ml hot water. If too thin, simmer uncovered for 10 minutes.
6. Taste and season with pepper and salt, but only at the end, as the ham is salty and salt early on can slow the peas from softening.
7. Ladle into bowls and serve with a good spoonful of mustard stirred in.

### Tips:

* Do not add salt before the peas are soft, because it can keep them from breaking down.
* Stir regularly towards the end, since split peas settle and catch on the bottom.
* To soak: if you have time, soak the peas overnight in cold water, which cuts the cooking time by about 20 minutes.

### Make ahead and storage:

* The soup thickens as it cools. Loosen with a splash of water when reheating.
* Keeps in the fridge for 4 days, or in the freezer for 3 months.

### Variations:

* Replace the ham hock with smoked sausage or bacon, adding it for the last 20 minutes.
* For a vegetarian version, add 1 tsp smoked paprika and a splash of liquid smoke.

### To serve:

* Traditionally followed by Swedish pancakes with jam and whipped cream.$t$, 6, 'artsoppa', 100, ARRAY['swedish']::text[], ARRAY['soups','beans-and-lentils']::text[]),
  (56, $t$Turkey Burger$t$, $t$Juicy turkey burgers with grated onion, smoked paprika and melted cheddar, served in toasted buns with lettuce and tomato.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAcUGPAx3uSeETZdKDskL6fROPcMnXUBYhA5mw', $t$Turkey burgers are lean and easily go dry, so this version builds in moisture with grated onion, a little breadcrumb and a good amount of seasoning. Handling the mince lightly and not pressing the patties while they cook keeps them tender. Dimpling the centre prevents the burgers from puffing up, so they sit flat on the bun.

**Prep:** 15 min · **Cook:** 15 min

### Equipment:

* Large frying pan, griddle pan or barbecue
* Instant-read thermometer (helpful)

### Ingredients:

**For the patties:**

* 600 g minced turkey thigh (or a mix of breast and thigh)
* 1 small onion (about 100 g), coarsely grated and squeezed
* 2 garlic cloves, finely grated
* 3 tbsp (about 20 g) fresh breadcrumbs
* 1 egg yolk
* 1 tbsp (15 ml) Worcestershire sauce
* 1 tsp smoked paprika
* 1 tsp fine salt
* 1/2 tsp black pepper
* 2 tbsp (30 ml) olive oil, for cooking

**To assemble:**

* 4 burger buns, split
* 4 slices of Cheddar or Swiss cheese (optional)
* 1 large tomato (about 150 g), sliced
* A handful of lettuce leaves
* 4 tbsp (60 g) mayonnaise or yoghurt-based sauce
* Pickles, to serve

### Instructions:

1. Put the turkey, onion, garlic, breadcrumbs, egg yolk, Worcestershire sauce, paprika, salt and pepper in a bowl. Mix gently with your hands for about 30 seconds, only until combined, as overmixing makes the burgers dense.
2. Divide into 4 equal portions of about 150 g and shape into patties about 2 cm thick and 11 cm wide. Press a shallow dimple in the middle of each with your thumb.
3. Chill the patties for 5 minutes on a plate, which helps them hold their shape.
4. Heat the oil in a large frying pan over a medium-high heat for 2 minutes, until it shimmers.
5. Cook the patties for 5–6 minutes on the first side, without moving them, until deeply browned and releasing easily from the pan.
6. Flip and cook for 4–5 minutes more, until the centre reaches 74°C and the juices run clear, with no pink. Add the cheese for the last 1 minute and cover with a lid or foil to melt it.
7. Rest the burgers for 3 minutes. Meanwhile, toast the buns cut-side down in the same pan for 1 minute until golden.
8. Spread the buns with mayonnaise, and build with lettuce, tomato, a patty and pickles.

### Tips:

* Turkey must be cooked through to 74°C, so check with a thermometer, or cut into one to be sure.
* Do not press down on the patties while cooking. This squeezes out the juices.
* Dark thigh mince has more fat and flavour than breast, and makes a juicier burger.

### Make ahead and storage:

* Shape the patties up to 1 day ahead, covered in the fridge, or freeze between sheets of parchment for 2 months. Cook from frozen for 4 extra minutes.

### Variations:

* Add 2 tbsp chopped fresh coriander and a diced jalapeño for a spicier version.
* Swap the sauce for sriracha mayonnaise or cranberry sauce.$t$, 4, 'turkey-burger', 30, ARRAY['american']::text[], ARRAY['burgers']::text[]),
  (57, $t$Salmon Burger$t$, $t$Hand-chopped salmon patties with lemon zest, capers and Dijon mustard, in toasted buns with a lemon and dill mayonnaise.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAzM8ZpR0RjSTpz2t65Wwq4Nn3obBEkOxAmZuJ', $t$Salmon burgers are a lighter alternative to beef, with flaked cooked salmon bound with fresh fish, herbs and a little breadcrumb. The trick to a burger that holds together and stays moist is to mince only part of the raw salmon to a paste, which acts as a glue, and to chop the rest by hand into small chunks. A quick lemon and dill sauce keeps the flavour fresh.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 10 min

### Equipment:

* Sharp knife and board
* Food processor (optional)
* Large non-stick frying pan

### Ingredients:

**For the burgers:**

* 600 g skinless salmon fillet, pin-boned and cold
* 40 g fresh breadcrumbs
* 3 spring onions (about 45 g), finely sliced
* 2 tbsp chopped fresh dill (about 10 g)
* 1 tbsp (15 g) Dijon mustard
* Finely grated zest of 1 lemon
* 1 egg yolk
* 3/4 tsp fine salt
* 1/2 tsp black pepper
* 2 tbsp (30 ml) neutral oil, for frying

**For the sauce:**

* 4 tbsp (60 g) mayonnaise
* 2 tbsp (30 g) Greek yoghurt
* 1 tbsp chopped dill
* 1 tbsp (15 ml) lemon juice
* 1 tbsp capers, chopped

**To assemble:**

* 4 brioche or burger buns, split
* 1 handful of rocket or lettuce
* 1/2 cucumber (about 100 g), thinly sliced

### Instructions:

1. Chop one third of the salmon (about 200 g) into small pieces, then blitz it in a food processor for 15–20 seconds into a sticky paste, or chop very finely with a knife.
2. Cut the remaining two thirds into 5 mm dice, so you have some texture in the burgers.
3. Put both salmon in a bowl with the breadcrumbs, spring onions, dill, mustard, lemon zest, egg yolk, salt and pepper. Fold together gently with a spatula until just combined. Do not overmix.
4. Shape into 4 patties, each about 150 g, 2 cm thick and 10 cm across. Place on a plate lined with baking parchment and chill for 10 minutes to firm up.
5. Meanwhile, stir the sauce ingredients together and taste for seasoning.
6. Heat the oil in a non-stick pan over a medium heat for 1–2 minutes until shimmering. Cook the burgers for 5–6 minutes on the first side, until golden brown and they release easily.
7. Flip carefully and cook for 4–5 minutes more, until just cooked through (about 60°C in the middle for slightly pink, or 63°C for fully cooked). Do not press down.
8. Toast the buns in the pan for 1 minute. Spread with sauce, then add rocket, cucumber and a burger and close.

### Tips:

* Keep the salmon very cold, so the mixture holds together.
* Flip only once, with a wide spatula.
* Do not cook on too high a heat: salmon dries quickly and the crust burns before the middle cooks.

### Make ahead and storage:

* Shape the patties up to 1 day ahead and keep covered in the fridge.
* Freeze uncooked patties between parchment for up to 1 month and cook from frozen for 4 more minutes.
* Cooked burgers keep for 2 days in the fridge.

### Variations:

* Use 1 tbsp grated fresh ginger, 1 tbsp soy sauce and coriander for an Asian-style burger, served with sriracha mayonnaise.$t$, 4, 'salmon-burger', 40, ARRAY['american']::text[], ARRAY['burgers','seafood']::text[]),
  (58, $t$Cantucci$t$, $t$Twice-baked Tuscan almond biscuits with orange zest. Crisp, dry and made to be dunked in coffee or vin santo.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAGq2qJQ55BDAPomv6gpyJ8lSIZN3zeTcUXQMG', $t$Cantucci, from Prato in Tuscany, are crisp, twice-baked almond biscuits traditionally dunked in vin santo at the end of a meal. The dough contains no butter or oil, so the dry, crunchy texture comes from baking the dough as a log first, then slicing and baking again. They keep for weeks, and are the better for it.

**Prep:** 20 min · **Cook:** 45 min · **Rest:** 20 min

### Equipment:

* 2 baking trays
* Baking parchment
* Serrated knife
* Wire rack

### Ingredients:

* 250 g plain flour, plus extra for dusting
* 200 g caster sugar
* 1 tsp baking powder
* 1/4 tsp fine salt
* 2 large eggs, plus 1 egg yolk
* 1 tsp (5 ml) vanilla extract
* Finely grated zest of 1 orange
* 200 g whole blanched almonds (or skin-on almonds), toasted
* 1 egg, beaten, for brushing
* Vin santo, to serve (optional)

### Instructions:

1. Heat the oven to 180°C (160°C fan). Spread the almonds on a tray and toast for 8–10 minutes, until fragrant and light golden. Cool for 10 minutes, then keep the oven on. Line two trays with parchment.
2. Mix the flour, sugar, baking powder and salt in a large bowl. Make a well in the centre.
3. Add the 2 eggs, the egg yolk, vanilla and orange zest. Mix with a fork, gradually drawing in the flour, until you have a stiff, sticky dough.
4. Add the almonds and knead briefly in the bowl, until evenly distributed. The dough should be firm but slightly sticky. Do not add more flour than needed.
5. Tip onto a floured surface and divide into 2 equal pieces. With floured hands, roll each into a log about 30 cm long and 5 cm wide. Place on a tray 10 cm apart, and flatten the top slightly.
6. Brush with beaten egg. Bake for 25–30 minutes, until golden brown and firm to the touch.
7. Remove from the oven and cool on the tray for 20 minutes. Lower the oven to 150°C (130°C fan).
8. Move a log to a board. Using a serrated knife, cut on the diagonal into 1.5 cm slices. Lay them cut-side up on the trays.
9. Bake for 15 minutes, turning them over halfway at 8 minutes, until dry, crisp and pale golden. They harden as they cool.
10. Cool completely on a wire rack. Serve with vin santo for dipping.

### Tips:

* Cool the logs before slicing, or the crumb tears.
* Use a sawing motion with the serrated knife to avoid crushing the slices.
* Leave the biscuits to cool fully before storing, or they will soften.
* Whole toasted almonds give the best flavour, but you may chop some if preferred.

### Make ahead and storage:

* Stored in an airtight tin, cantucci keep for up to 4 weeks.
* The baked logs, before slicing, keep for 3 days wrapped at room temperature.

### Variations:

* Replace half the almonds with pistachios, or add 50 g dark chocolate chips and a pinch of cinnamon.
* Use lemon zest and a splash of amaretto instead of orange.$t$, 30, 'cantucci', 85, ARRAY['italian']::text[], ARRAY['biscuits-and-cookies','vegetarian']::text[]),
  (59, $t$Gambas al Ajillo$t$, $t$Spanish garlic prawns sizzled in olive oil with chilli and smoked paprika, served in the pan with bread for mopping.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAgfyEJkDzf4yTAkiEL8WHQZ0mRvjDcoM5J3dS', $t$Gambas al ajillo is the Spanish tapas bar classic of prawns sizzling in olive oil with plenty of garlic and a little dried chilli, still bubbling when it reaches the table. It is ready in minutes and relies on three things: good prawns, plenty of oil and not burning the garlic. Serve with a lot of bread to mop up the oil, which is the best part.

**Prep:** 10 min · **Cook:** 10 min

### Equipment:

* 4 small cazuelas or one large, heavy frying pan
* Slotted spoon

### Ingredients:

* 500 g raw king prawns, peeled with tails left on, deveined
* 6 garlic cloves, thinly sliced
* 100 ml extra virgin olive oil
* 2 dried guindilla or cayenne chillies, or 1/2 tsp dried chilli flakes
* 1 tsp sweet or smoked paprika
* 1 tbsp (15 ml) dry sherry or white wine (optional)
* 1 tbsp chopped flat-leaf parsley
* 1/2 tsp flaky sea salt, plus more to taste
* 1 lemon, in wedges
* Crusty bread, to serve

### Instructions:

1. Pat the prawns completely dry with kitchen paper and season lightly with salt. Slice the garlic thinly and snip the chillies into rings, shaking out the seeds if you want less heat.
2. Put the oil, garlic and chilli into a cold pan or cazuela. Warm over a medium-low heat for 4–5 minutes, until the garlic starts to bubble gently and smell sweet, but is still pale. Do not let it brown, as it turns bitter.
3. Turn the heat up to medium-high. Add the prawns in a single layer and cook for 1 minute without moving them.
4. Stir in the paprika, then turn the prawns and cook for another 1–2 minutes, until they are pink and curled, and just opaque in the middle.
5. Add the sherry, if using, and let it bubble for 15 seconds. Take off the heat at once, since the prawns carry on cooking in the hot oil.
6. Scatter with parsley, taste for salt and serve immediately in the pan, with lemon and bread.

### Tips:

* Do not overcook the prawns: they go rubbery within seconds of turning opaque.
* The oil is part of the dish, so use a flavourful extra virgin olive oil.
* Cook in a pan that holds the prawns in a single layer, so they cook evenly.
* Keep the garlic pale. If it browns, start again.

### Variations:

* Use a mix of prawns and thin slices of chorizo, fried first for 2 minutes.
* Add a splash of brandy and flambé for a deeper flavour.

### To serve:

* Serve in the pan, as a tapa with crusty bread, with a glass of chilled fino sherry or dry white wine.

### Make ahead and storage:

* Peel and devein the prawns, slice the garlic and keep both covered in the fridge for up to 1 day. Cook only when guests are at the table, since the dish does not reheat well.
* Leftover garlic oil keeps in the fridge for 2 days and is excellent tossed through pasta or spooned over fried eggs.
* If using frozen prawns, thaw them in the fridge overnight and dry them thoroughly before cooking.$t$, 4, 'gambas-al-ajillo', 20, ARRAY['spanish']::text[], ARRAY['seafood','appetisers','dinner']::text[]),
  (60, $t$Albóndigas$t$, $t$Spanish pork and beef meatballs, lightly fried and simmered in a smoky tomato and onion sauce.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAafFxRPJM6NWLh8O0pKRzAoe7ilUEjTwIyC3b', $t$Albóndigas are Spanish meatballs, soft and herby, simmered in a tomato and wine sauce flavoured with smoked paprika. The version here is a classic tapas bar dish and doubles up as a family dinner with rice or bread. Soaking breadcrumbs in milk keeps the meatballs tender, and browning them before simmering gives the sauce its depth.

**Prep:** 25 min · **Cook:** 35 min

### Equipment:

* Large frying pan or shallow casserole with a lid
* Baking tray or plate for the meatballs

### Ingredients:

**For the meatballs:**

* 250 g minced beef (about 15% fat)
* 250 g minced pork
* 50 g fresh breadcrumbs
* 4 tbsp (60 ml) whole milk
* 1 egg
* 2 garlic cloves, finely grated
* 3 tbsp finely chopped flat-leaf parsley
* 1 tsp smoked paprika
* 1 tsp fine salt
* 1/2 tsp black pepper
* 2 tbsp plain flour, for dusting
* 3 tbsp (45 ml) olive oil, for frying

**For the sauce:**

* 1 large onion (about 200 g), finely chopped
* 3 garlic cloves, finely chopped
* 1 tsp smoked paprika
* 100 ml dry white wine
* 400 g tin chopped tomatoes
* 200 ml chicken stock
* 1 bay leaf
* Salt and black pepper
* 1 tbsp chopped parsley, to finish

### Instructions:

1. Stir the breadcrumbs and milk together in a large bowl and leave for 5 minutes, until the crumbs absorb the milk and become a soft paste.
2. Add the beef, pork, egg, garlic, parsley, paprika, salt and pepper. Mix gently with your hands for about 30 seconds, until combined. Do not overwork it.
3. Roll into 24 balls (about 25 g each, the size of a walnut). Dust lightly with flour.
4. Heat 2 tbsp of the oil in a large pan over a medium-high heat. Brown the meatballs in two batches for 4–5 minutes per batch, turning, until browned on all sides. They do not need to be cooked through. Move to a plate.
5. Lower the heat to medium. Add the remaining 1 tbsp oil and the onion, and cook for 6–8 minutes, stirring, until soft and golden. Add the garlic and paprika and stir for 30 seconds.
6. Pour in the wine, scraping up the browned bits, and let it bubble for 2 minutes, until reduced by half.
7. Add the tomatoes, stock and bay leaf. Simmer for 5 minutes, then season with salt and pepper.
8. Return the meatballs to the pan, spooning the sauce over. Cover and simmer gently for 15–20 minutes, until the meatballs are cooked through (74°C inside) and the sauce has thickened.
9. Taste the sauce, scatter with parsley and serve hot.

### Tips:

* Wet your hands lightly when rolling, so the mixture does not stick.
* Keep the simmer gentle. Hard boiling can break the meatballs.
* If the sauce is thin, simmer uncovered for 5 minutes at the end.

### Make ahead and storage:

* Keeps in the fridge for 3 days and is even better the next day. Reheat gently for 10 minutes.
* Freeze in the sauce for up to 3 months.

### Variations:

* Add 1 tsp ground cumin and a pinch of saffron to the sauce, in the style of Andalucía.
* Add 100 g frozen peas for the last 5 minutes.

### To serve:

* Serve with crusty bread, rice or patatas fritas.$t$, 4, 'albondigas', 60, ARRAY['spanish']::text[], ARRAY['mince','appetisers','dinner','pork','beef']::text[]),
  (61, $t$Croquetas de Jamón$t$, $t$Spanish ham croquettes with a creamy béchamel centre inside a crisp, golden breadcrumb coating.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA20TscNXRJK9bzYnjuTyHxXfW438cUkCwiDpv', $t$Croquetas de jamón are Spain's favourite tapa: crisp, golden crumbed fritters with a molten, creamy béchamel and bits of cured ham inside. The filling is a thick roux and milk sauce cooked until it pulls cleanly from the pan, then chilled until firm enough to shape. The long chill is the main time, and the cooking itself is quick.

**Prep:** 30 min · **Cook:** 30 min · **Rest:** 3 hours

### Equipment:

* Medium saucepan
* Wooden spoon
* Shallow baking dish (about 20 x 20 cm)
* Deep, heavy pan or deep-fat fryer
* 3 shallow bowls, for coating

### Ingredients:

**For the béchamel:**

* 60 g unsalted butter
* 3 tbsp (45 ml) olive oil
* 1 small onion (about 100 g), very finely chopped
* 90 g plain flour
* 700 ml whole milk, warmed
* 150 g Serrano or Iberico ham, finely chopped
* 1/4 tsp freshly grated nutmeg
* 1/2 tsp fine salt, if needed
* Black pepper

**For the coating:**

* 100 g plain flour
* 2 eggs, beaten with 1 tbsp water
* 150 g fine dried breadcrumbs

**For frying:**

* About 1 litre sunflower or light olive oil

### Instructions:

1. Warm the milk in a pan or microwave for 2–3 minutes until steaming, so it blends in smoothly. Melt the butter with the olive oil in a saucepan over a medium heat.
2. Cook the onion for 5–6 minutes until soft and translucent but not coloured. Add the ham and stir for 1 minute.
3. Add the flour and cook, stirring constantly, for 2 minutes until it smells nutty and looks like wet sand. It must cook out the raw flour taste.
4. Pour in the milk, about a quarter at a time, stirring hard after each addition until completely smooth before adding the next. This takes about 6–8 minutes.
5. Cook for 8–10 minutes more over a low heat, stirring constantly, until the sauce is very thick and pulls away from the sides of the pan, like a soft dough. Add the nutmeg and pepper and taste, adding salt only if necessary since the ham is salty.
6. Spread the mixture into the dish, level the top, and cover the surface with cling film to prevent a skin. Cool for 30 minutes, then chill for at least 2 hours 30 minutes, or overnight, until firm.
7. Set up three bowls: flour, beaten egg, breadcrumbs. With wet hands, shape a heaped tablespoon (about 40 g) of the mixture into a log about 6 cm long. Roll in flour, then egg, then breadcrumbs, then repeat the egg and crumbs for a double coat. Make about 24.
8. Heat the frying oil to 180°C in a deep pan. Fry in batches of 5 or 6 for 2–3 minutes, turning, until deep golden.
9. Drain on kitchen paper for 1 minute and serve hot, as they are molten inside.

### Tips:

* The double coat is what stops the croquetas bursting in the oil.
* Make sure the béchamel is properly chilled. If it is too soft to shape, chill it longer.
* Keep the oil at 180°C. If too cool, they absorb oil and split.

### Make ahead and storage:

* Freeze coated, unfried croquetas on a tray, then bag for up to 3 months. Fry from frozen for 4–5 minutes at 170°C.
* The shaped croquetas keep in the fridge for 1 day before frying.

### Variations:

* Use chicken (pollo), salt cod (bacalao), mushroom, or blue cheese instead of ham.$t$, 6, 'croquetas-de-jamon', 240, ARRAY['spanish']::text[], ARRAY['appetisers','snacks']::text[]),
  (62, $t$Pork Souvlaki$t$, $t$Greek pork skewers marinated in lemon, oregano and garlic, grilled with peppers and onion and wrapped in pitta.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAINGyLzpeuJfDL3xgy1i9oMtWXpTIqvz7EOGc', $t$Pork souvlaki is Greece's best-loved street food: small cubes of pork marinated in olive oil, lemon and oregano, threaded onto skewers and grilled until charred at the edges. The marinade is simple, but the time in it makes the difference. Serve in warm pita with tzatziki, tomato and onion, or on a plate with chips and salad.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 2 hours

### Equipment:

* 8 metal skewers, or wooden skewers soaked in water for 30 minutes
* Grill pan, barbecue or grill

### Ingredients:

**For the pork:**

* 800 g boneless pork shoulder, trimmed and cut into 3 cm cubes
* 4 tbsp (60 ml) olive oil
* Juice and finely grated zest of 1 lemon (about 3 tbsp juice)
* 4 garlic cloves, crushed
* 2 tbsp dried oregano
* 1 tsp fine salt
* 1/2 tsp black pepper

**For the tzatziki:**

* 250 g Greek yoghurt
* 1/2 cucumber (about 150 g), coarsely grated and squeezed dry
* 1 garlic clove, crushed
* 1 tbsp (15 ml) olive oil
* 1 tbsp chopped fresh dill or mint
* 1 tsp lemon juice
* Salt

**To serve:**

* 4 pita breads
* 2 tomatoes, sliced
* 1/2 red onion, thinly sliced
* Lemon wedges

### Instructions:

1. Put the pork, olive oil, lemon juice and zest, garlic, oregano, salt and pepper in a bowl. Mix with your hands until coated, cover and marinate in the fridge for 2 hours, or up to 12 hours.
2. For the tzatziki, mix all the ingredients in a bowl, season to taste and chill until serving.
3. Take the pork out of the fridge 20 minutes before cooking. If using wooden skewers, soak them in water now.
4. Thread the pork onto 8 skewers, about 5 pieces each, pressing the cubes together lightly.
5. Heat a grill pan or barbecue to medium-high (about 200°C) and oil the grate. Cook the skewers for 12–15 minutes, turning every 3 minutes, until browned and slightly charred on all sides and cooked through (70°C inside).
6. Rest the skewers on a plate for 3 minutes, loosely covered with foil.
7. Warm the pita on the grill for about 30 seconds per side, until soft and lightly marked.
8. Spread each pita with tzatziki, add tomato, onion and the pork pulled off the skewer, and roll up. Serve with lemon wedges.

### Tips:

* Shoulder is best, since it stays juicy when grilled. Lean loin dries out quickly.
* Squeeze the cucumber properly, or the tzatziki will be watery.
* Do not marinate for longer than 12 hours, because the lemon juice makes the meat mushy.

### Make ahead and storage:

* Skewer the marinated pork a day ahead and keep covered in the fridge.
* Cooked souvlaki keeps for 2 days in the fridge. Reheat in a hot pan for 3–4 minutes.
* Tzatziki keeps for 2 days.

### Variations:

* Use chicken thighs, cooking for 10–12 minutes to 74°C inside.
* Add chips and a Greek salad for a plate version.$t$, 4, 'souvlaki', 150, ARRAY['greek']::text[], ARRAY['grill-and-barbecue','pork','sandwiches-wraps-and-rolls','dinner']::text[]),
  (63, $t$Kleftiko$t$, $t$Greek lamb slow-baked in a sealed parcel with potatoes, garlic, lemon and oregano until it falls off the bone.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAHa48Lo7S0JTx9ul1YdwKeGE2IZ6vHMOLfCA3', $t$Kleftiko is the Greek slow-roasted lamb, said to be named after the "kleftes", the mountain thieves who cooked stolen lamb in sealed pits so no smoke would give them away. Today the pit is a parcel of baking paper and foil, which traps steam so the lamb cooks in its own juices with lemon, garlic, oregano and potatoes until it falls off the bone. It needs very little work and a long, slow oven.

**Prep:** 15 min · **Cook:** 3 hours 30 min

### Equipment:

* Large roasting tin (about 35 x 25 cm)
* Baking parchment and heavy-duty foil
* Kitchen string (optional)

### Ingredients:

* 2 kg bone-in lamb shoulder or leg, cut into 6 large pieces (or 1 whole shoulder)
* 1 kg waxy potatoes, such as Charlotte, peeled and cut into 4 cm chunks
* 2 red onions (about 300 g), cut into thick wedges
* 2 red peppers (about 300 g), cut into 4 cm strips
* 1 head of garlic, cloves separated and peeled
* 4 tbsp (60 ml) olive oil
* Juice of 2 lemons (about 100 ml), plus 1 lemon, quartered
* 100 ml dry white wine
* 2 tbsp dried oregano
* 4 bay leaves
* 2 tsp fine salt
* 1 tsp black pepper
* 150 g feta, in chunks (optional)
* 2 tomatoes (about 250 g), quartered

### Instructions:

1. Heat the oven to 160°C (140°C fan). Cut a sheet of baking parchment and a sheet of foil, each large enough to enclose the tin with 15 cm spare.
2. With a small knife, make 12 deep slits in the lamb and push a garlic clove into each. Rub the lamb all over with 2 tbsp oil, half the lemon juice, 1 tbsp oregano, 1 tsp salt and the pepper.
3. Toss the potatoes, onions, peppers, tomatoes and remaining garlic in the tin with the remaining oil, lemon juice, wine, oregano and salt.
4. Nestle the lamb among the vegetables with the bay leaves and lemon quarters. Add 100 ml of water to the tin.
5. Cover tightly with the parchment, then with the foil on top, crimping the edges around the tin so no steam escapes.
6. Roast for 3 hours, without opening. The lamb should be tender enough to pull from the bone with a fork (about 90°C inside).
7. Increase the oven to 200°C (180°C fan). Remove the foil and paper, scatter over the feta if using, and roast for another 20–25 minutes, until the potatoes and lamb are browned at the edges.
8. Rest for 10 minutes, then serve straight from the tin, spooning the juices over.

### Tips:

* A tight seal is the key. Double up on the foil if your tin has a warped rim.
* Skim off excess fat from the juices before serving.
* If the potatoes are not tender at the end, return to the oven for 10 minutes.

### Make ahead and storage:

* Assemble up to 12 hours ahead and keep covered in the fridge.
* Leftovers keep for 3 days. Reheat covered at 160°C (140°C fan) for 25 minutes.

### Variations:

* Use goat or chicken thighs, adjusting the cooking time to 1 hour 30 minutes for chicken.

### To serve:

* Serve with a Greek salad, warm pita and a bowl of tzatziki.$t$, 6, 'kleftiko', 225, ARRAY['greek']::text[], ARRAY['lamb','dinner']::text[]),
  (64, $t$Greek Lamb Burger$t$, $t$Lamb mince burgers flavoured with oregano, mint and garlic, topped with feta and a cucumber yoghurt sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA623SwtmxltM29RSzNguyjVfZH1b7ackh6QB5', $t$Greek lamb burgers pack minced lamb with oregano, mint, garlic and feta, then are served with cool tzatziki and fresh tomato in a soft bun. Lamb has plenty of fat, so the patties stay juicy, and the feta melts into pockets of tang. Grill or pan-fry until the outside is charred and the middle just cooked through.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 5 min

### Equipment:

* Large frying pan, griddle or barbecue
* Instant-read thermometer (helpful)

### Ingredients:

**For the burgers:**

* 600 g minced lamb (about 20% fat)
* 100 g feta, crumbled
* 1 small red onion (about 80 g), finely grated
* 2 garlic cloves, crushed
* 2 tbsp finely chopped fresh mint
* 2 tsp dried oregano
* 1 tsp ground cumin
* 1 tsp fine salt (use less if the feta is very salty)
* 1/2 tsp black pepper
* 1 tbsp (15 ml) olive oil, for cooking

**For the tzatziki:**

* 200 g Greek yoghurt
* 1/3 cucumber (about 100 g), grated and squeezed dry
* 1 small garlic clove, crushed
* 1 tsp lemon juice
* 1 tbsp chopped mint

**To assemble:**

* 4 burger buns or pittas
* 2 tomatoes, sliced
* 1/2 red onion, thinly sliced
* A handful of rocket or lettuce

### Instructions:

1. Mix the tzatziki ingredients in a small bowl, season with salt and chill until needed.
2. Put the lamb, feta, grated onion, garlic, mint, oregano, cumin, salt and pepper in a bowl. Mix gently with your hands for 30 seconds, until just combined.
3. Divide into 4 equal portions of about 175 g and shape into patties about 2 cm thick and 11 cm across, pressing a shallow dimple in each centre.
4. Chill the patties for 5 minutes while you heat the pan. A cold patty holds together better.
5. Heat the oil in a heavy pan or griddle over a medium-high heat for 2 minutes. Cook the burgers for 5–6 minutes on the first side, undisturbed, until deeply browned.
6. Flip and cook for 4–5 minutes more, until the centre reads 71°C and the juices run clear. Do not press down.
7. Rest on a plate for 3 minutes. Meanwhile, toast the buns cut side down in the pan for 1 minute.
8. Spread tzatziki on the base of each bun and top with rocket, tomato, onion and a burger.

### Tips:

* Lamb mince with some fat is essential. Very lean mince makes a dry burger.
* Grated onion adds moisture and flavour without large pieces to fall out.
* Salt the mince just before shaping, because long contact makes the patties dense.

### Make ahead and storage:

* Shape the patties up to 1 day ahead and refrigerate, covered.
* Freeze raw patties between parchment for 2 months. Cook from frozen for 4 more minutes per side.

### Variations:

* Add 2 tbsp chopped sun-dried tomatoes or olives to the mix.
* Serve with a harissa mayonnaise in place of the tzatziki.$t$, 4, 'greek-lamb-burger', 35, ARRAY['greek']::text[], ARRAY['burgers','lamb','mince','dinner']::text[]),
  (65, $t$Turkish Cheese and Spinach Pide$t$, $t$Boat-shaped Turkish flatbread baked with a filling of spinach, feta and melting cheese, with a golden egg wash.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGATuNb13GvlUxDby7XLn6YtzfiIJueHFEZpRkg', $t$Pide is the boat-shaped Turkish flatbread, with edges rolled up around a filling and baked in a very hot oven until the crust is blistered and chewy. This version is filled with white cheese and spinach, and the pinched ends hold in the melting filling. Make the dough with a long rise for flavour, then work quickly once the oven is hot.

**Prep:** 30 min · **Cook:** 20 min · **Rest:** 1 hour 10 min

### Equipment:

* Large baking tray or pizza stone
* Baking parchment
* Rolling pin
* Pastry brush

### Ingredients:

**For the dough:**

* 500 g strong white bread flour, plus extra for dusting
* 1 tsp fine salt
* 1 tsp caster sugar
* 7 g sachet fast-action dried yeast
* 300 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the filling:**

* 1 tbsp (15 ml) olive oil
* 1 small onion (about 100 g), finely chopped
* 300 g fresh spinach, washed
* 250 g feta, crumbled
* 150 g mozzarella, grated
* 1/4 tsp freshly grated nutmeg
* Black pepper

**To finish:**

* 1 egg, beaten
* 1 tbsp (15 g) butter, melted
* 1 tsp nigella seeds (optional)

### Instructions:

1. Mix the flour, salt, sugar and yeast in a large bowl. Add the water and oil and mix to a soft dough. Knead on a floured surface for 8–10 minutes, until smooth and elastic.
2. Put the dough in an oiled bowl, cover with a damp cloth and leave in a warm place for 1 hour, until doubled in size.
3. Meanwhile, heat the olive oil in a large pan over a medium heat. Cook the onion for 4–5 minutes until soft. Add the spinach in handfuls, and stir for 2–3 minutes until completely wilted.
4. Tip the spinach into a sieve and press out as much liquid as you can, then chop roughly. Mix with the feta, mozzarella, nutmeg and pepper. The filling must be dry or the pide will be soggy.
5. Put a baking tray in the oven and heat it to 240°C (220°C fan). Divide the risen dough into 4 pieces of about 200 g.
6. On a floured surface, roll each piece into an oval about 30 x 15 cm. Spread a quarter of the filling down the middle, leaving a 3 cm border on each side.
7. Fold the long edges in over the filling, so they roll towards each other. Pinch the two ends together firmly into points to make a boat shape.
8. Brush the edges with beaten egg and sprinkle with nigella seeds. Slide each pide, on parchment, onto the hot tray. Bake for 10 minutes each in batches of 2, or all together for 18–20 minutes if your oven is big enough.
9. Bake until the crust is deep golden and blistered and the cheese is bubbling. Brush the edges with melted butter and rest for 3 minutes before slicing.

### Tips:

* A very hot oven and a preheated tray give the crust its lift and chew.
* Squeeze the spinach thoroughly. Wet filling is the most common problem.
* Add an egg yolk to the centre of each pide in the last 3 minutes for a classic touch.

### Make ahead and storage:

* The dough can rise slowly in the fridge overnight. Bring it to room temperature for 30 minutes before shaping.
* Leftover pide keep for 2 days. Reheat at 180°C (160°C fan) for 8 minutes.

### Variations:

* Fill with spiced minced lamb, or sucuk and cheese.$t$, 4, 'pide', 120, ARRAY['turkish']::text[], ARRAY['pizza','bread','vegetarian','dinner']::text[]),
  (66, $t$Melomakarona$t$, $t$Greek Christmas biscuits made with olive oil and orange, soaked in honey syrup and topped with walnuts and cinnamon.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAiB5oo0wko1JFR4LW6gfZM0mc5TPtVXAS7daz', $t$Melomakarona are the Greek Christmas biscuits: soft, oval, olive oil and orange cookies that are baked, soaked in a warm honey syrup and sprinkled with walnuts. Their spice comes from cinnamon and cloves, and the semolina in the dough lets them absorb syrup without falling apart. Make them a day ahead, as the flavour deepens.

**Prep:** 30 min · **Cook:** 25 min · **Rest:** 35 min

### Equipment:

* 2 baking trays
* Baking parchment
* Medium saucepan
* Slotted spoon
* Wire rack

### Ingredients:

**For the biscuits:**

* 150 ml mild olive oil
* 50 ml fresh orange juice
* Finely grated zest of 1 orange
* 50 ml brandy or Metaxa
* 75 g caster sugar
* 1 tsp ground cinnamon
* 1/2 tsp ground cloves
* 1 tsp baking powder
* 1/2 tsp bicarbonate of soda
* 300 g plain flour
* 100 g fine semolina

**For the syrup:**

* 200 g honey
* 150 g caster sugar
* 200 ml water
* 1 cinnamon stick
* 2 strips of orange peel

**To finish:**

* 100 g walnuts, finely chopped
* 1/2 tsp ground cinnamon

### Instructions:

1. Heat the oven to 180°C (160°C fan) and line two trays with parchment.
2. Whisk the olive oil, orange juice, zest, brandy and sugar in a large bowl for 1 minute until combined.
3. In another bowl, mix the cinnamon, cloves, baking powder, bicarbonate of soda, flour and semolina. Add to the wet mix and fold gently with your hands until a soft, slightly oily dough forms. Do not knead, or the biscuits will be tough.
4. Pinch off 40 g pieces and shape into ovals about 6 cm long, making 30. Place on the trays 3 cm apart and press the top lightly with a fork.
5. Bake one tray at a time for 22–25 minutes, until golden brown and firm. Cool on the tray for 10 minutes.
6. While the biscuits bake, put the honey, sugar, water, cinnamon stick and orange peel in a saucepan. Bring to a boil, then simmer for 5 minutes until lightly syrupy. Remove the cinnamon and peel, and keep the syrup warm.
7. Place the biscuits in the warm syrup, a few at a time, for 30–40 seconds on each side, until soaked but not collapsing. Lift out with a slotted spoon and set on a wire rack.
8. Mix the walnuts with the cinnamon and sprinkle over the biscuits while the syrup is still wet. Leave to set for 20 minutes before serving.

### Tips:

* The biscuits should be cool or barely warm when they hit the warm syrup. If both are hot, they absorb too much and fall apart.
* Use a mild olive oil. A very peppery one dominates.
* Do not overbake: the biscuits should stay soft inside.

### Make ahead and storage:

* Keep in an airtight tin for up to 2 weeks. They improve after a day.
* Freeze undipped biscuits for up to 2 months, and soak after thawing.

### Variations:

* Replace the walnuts with chopped pistachios.
* Dip in melted dark chocolate instead of syrup.$t$, 30, 'melomakarona', 90, ARRAY['greek']::text[], ARRAY['biscuits-and-cookies','desserts','vegetarian']::text[]),
  (67, $t$Islak Burger$t$, $t$Istanbul's 'wet burger': small beef patties and soft buns steamed in a garlicky tomato sauce until soaked through.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAv0ueJ9xQ5bLMZBVRxTcoiUzAKrSkJspy0q7a', $t$Islak burger ("wet burger") is Istanbul's late-night street food, sold from steamy glass cabinets around Taksim Square. Small garlicky beef patties are kept warm in a tomato sauce, and the buns are left in that sauce on purpose, so they come out soft, damp and deeply savoury rather than crisp. Browning the patties first and finishing them in the sauce keeps them juicy and flavours the sauce at the same time.

**Prep:** 15 min · **Cook:** 25 min

### Equipment:
* Large frying pan
* Wide, lidded pan or deep sauté pan for the sauce
* Instant-read thermometer

### Ingredients:
**For the patties:**
* 400 g beef mince (about 20% fat)
* 1 small onion (about 100 g), grated and squeezed dry in a clean cloth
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
* 8 small soft burger buns (about 50 g each)
* Pickled cucumbers, optional

### Instructions:
1. Put the mince, grated onion, garlic, salt, cumin and pepper in a bowl and mix with your hands for about 1 minute, until the mixture feels sticky and holds together. Do not overwork it or the patties turn dense.
2. Divide into 8 portions of about 60 g and shape each into a patty about 7 cm wide and 1 cm thick. Chill them while you make the sauce base.
3. Warm the olive oil in a wide, deep pan over medium-low heat. Cook the sliced garlic for 1 minute, until fragrant and barely pale gold. Do not let it brown or it will taste bitter.
4. Stir in the tomato paste and cook for 1 minute, stirring, until it darkens a shade and smells sweet. Add the passata, water, sugar and salt, bring to a gentle simmer and cook for 5 minutes, until slightly thickened.
5. Meanwhile, heat the sunflower oil in a large frying pan over medium-high heat. Brown the patties in two batches for 2 minutes per side, until a deep brown crust forms. They will not be cooked through yet.
6. Slide the patties into the sauce in a single layer, spoon sauce over the top, cover and simmer gently for 6 minutes, until the centre of a patty reaches 71°C and the sauce is glossy and clings to the spoon.
7. Split the buns. Dip the cut sides and tops into the sauce for 3–5 seconds, until they darken and soften but do not fall apart.
8. Fill each bun with a patty and a spoonful of sauce. Close and serve at once, with extra sauce for dipping.

### Tips:
* Use a soft white bun; a firm or seeded crust will not soak up the sauce.
* Squeeze the grated onion really dry, otherwise the patties are wet and break up in the pan.
* If the sauce reduces too far while the patties simmer, add a splash of hot water.

### To serve:
* Serve with pickled cucumbers, or with a little ketchup and mayonnaise, as street vendors do.
* Eat straight away. The buns turn to mush if they sit in the sauce for more than a few minutes.

### Variations:
* Add 1/2 tsp of chilli flakes to the sauce for a spicier version.
* Use lamb mince instead of beef for a richer patty.$t$, 4, 'islak-burger', 40, ARRAY['turkish']::text[], ARRAY['burgers','beef','dinner']::text[]),
  (68, $t$Mantı$t$, $t$Tiny Turkish lamb dumplings boiled and served with garlic yoghurt and a spiced, melted butter sauce.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjBR1jjCMkIGATz6aB7yRwcsp9XHvtgVCQZxU', $t$Mantı are tiny Turkish dumplings, traditionally from Kayseri, folded so small that a spoonful holds a dozen. They are boiled and served under garlicky yoghurt with a drizzle of butter flavoured with chilli and mint. The dough is firm and rolled thin, so rest it properly and keep what you are not working with covered. Folding takes time, so it helps to have a second pair of hands.

**Prep:** 45 min · **Cook:** 25 min · **Rest:** 30 min

### Equipment:
* Rolling pin and large work surface
* Sharp knife or pastry wheel
* Large wide pan for boiling
* Slotted spoon
* Instant-read thermometer

### Ingredients:
**For the dough:**
* 300 g plain flour, plus more for dusting
* 1 large egg
* 100 ml water
* 1/2 tsp (3 g) salt

**For the filling:**
* 250 g lamb mince
* 1 small onion (about 100 g), grated and squeezed dry
* 1 tbsp chopped fresh parsley
* 1/2 tsp (3 g) salt
* 1/4 tsp ground black pepper

**For the yoghurt:**
* 300 g Greek yoghurt, at room temperature
* 2 garlic cloves, crushed
* 1 pinch of salt

**For the butter:**
* 50 g butter
* 1 tsp chilli flakes or Aleppo pepper
* 1 tsp dried mint

### Instructions:
1. Put the flour and salt in a bowl, add the egg and water and mix to a shaggy dough. Knead on the work surface for 5 minutes, until firm, smooth and not sticky.
2. Wrap the dough and rest it for 30 minutes, until it is relaxed and no longer springs back when pressed.
3. Meanwhile, mix the lamb, onion, parsley, salt and pepper in a bowl until well combined. Stir the garlic and salt into the yoghurt and leave it out of the fridge.
4. Halve the dough. Keep one half covered and roll the other on a floured surface as thin as you can, about 2 mm, until you can nearly see the work surface through it. Cut into 4 cm squares.
5. Put a scant 1/2 teaspoon of filling in the centre of each square. Pinch the four corners together over the filling so it forms a small closed parcel. Spread on a floured tray, not touching, and repeat with the second half. You should get about 150.
6. Bring a large pan of well-salted water to a steady boil. Cook the mantı in 3 batches for 7–8 minutes, until they float and the dough is tender with a slight bite. The filling should reach 71°C.
7. While the last batch cooks, melt the butter in a small pan over medium heat. Stir in the chilli and mint and take off the heat as soon as it sizzles, after about 30 seconds.
8. Lift the mantı out with a slotted spoon, shaking off the water. Divide between warm bowls, spoon the yoghurt over, and drizzle with the spiced butter.

### Tips:
* Keep the unrolled dough covered; it forms a dry skin quickly.
* If the dough springs back while rolling, cover it and rest for 10 minutes before trying again.
* Dust the tray well with flour so the folded parcels do not stick together.

### Make ahead and storage:
* Freeze uncooked mantı in a single layer on a tray until solid, then bag them for up to 3 months. Boil from frozen for 10 minutes.
* Cooked mantı do not keep well, since they absorb the yoghurt and go soft. Make the sauces fresh.

### Variations:
* Add 1 tbsp of tomato paste to the melted butter for the sauce served in some regions.
* Sprinkle with sumac for a sharper finish.$t$, 4, 'manti', 100, ARRAY['turkish']::text[], ARRAY['dumplings','lamb','mince','dinner']::text[]),
  (69, $t$Bacalhau à Brás$t$, $t$Portuguese salt cod shredded and cooked with onion, fried matchstick potatoes and soft scrambled egg, finished with olives and parsley.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGALFgz96IOIskRxFCyiYGJ9aNPh8HQZDdjon5w', $t$Bacalhau à Brás is one of Lisbon's best-loved ways to cook salt cod: flaked fish, soft onions and crisp fried potato sticks bound with softly scrambled egg. The egg is cooked off the heat so it stays creamy and glossy rather than dry, and olives and parsley finish the dish. Soak the cod first, since the time below does not include soaking. Many shops sell it already desalted.

**Prep:** 15 min · **Cook:** 30 min

### Equipment:
* Large non-stick frying pan or wide sauté pan
* Medium pan for poaching the cod
* Wooden spoon or spatula

### Ingredients:
* 400 g salt cod fillet, soaked in cold water for 24–48 hours, changing the water every 8 hours
* 3 tbsp (45 ml) olive oil
* 1 large onion (about 250 g), thinly sliced
* 2 garlic cloves, finely chopped
* 100 g potato sticks (batata palha or plain shoestring crisps)
* 6 large eggs, beaten with a pinch of pepper
* 12 black olives
* 2 tbsp chopped fresh parsley
* 1/4 tsp ground black pepper

### Instructions:
1. Taste a small flake of the soaked cod. It should be pleasantly seasoned, not harshly salty. If it is, soak it for a few more hours.
2. Put the cod in a pan of cold water, bring to a gentle simmer over medium heat and poach for 6–8 minutes, until the flesh flakes easily. Lift out, cool for a few minutes, then remove the skin and bones and flake the fish into bite-sized pieces.
3. Heat the oil in a large non-stick frying pan over medium heat. Cook the onion for 8–10 minutes, stirring now and then, until soft, sweet and golden. Add the garlic and cook for 1 minute.
4. Add the flaked cod and stir for 3 minutes, until heated through and starting to separate into strands.
5. Reduce the heat to low. Stir in the potato sticks, then pour in the eggs with the pepper.
6. Stir gently and constantly for 2–3 minutes, until the egg is just set but still glossy and moist, with no runny liquid left. Take the pan off the heat while it still looks slightly underdone, as it carries on cooking.
7. Scatter with the olives and parsley and serve at once, straight from the pan.

### Tips:
* Taste before adding any salt. The cod and olives usually give enough.
* Keep the heat low once the egg goes in, or it turns rubbery and brown.
* To fry your own potato sticks, cut 2 large floury potatoes into thin matchsticks, rinse and dry them well, and fry in 500 ml of hot oil for 3–4 minutes until golden. Take care with the hot oil.
* Soak the cod in the fridge, not at room temperature, and keep it covered.

### To serve:
* Serve with a green salad dressed with lemon and olive oil, or with a simple tomato salad.
* A glass of chilled vinho verde goes well with it.

### Make ahead and storage:
* The cod, onion and garlic can be cooked up to a day ahead and kept in the fridge. Reheat in the pan before adding the potato and egg.
* Eat the finished dish immediately. It does not reheat well.

### Variations:
* Add a handful of fresh peas or finely sliced spring onions for freshness.
* Use 100 g of thin crisps if you cannot find batata palha, and add them at the very end so they stay crisp.$t$, 4, 'bacalhau-a-bras', 45, ARRAY['portuguese']::text[], ARRAY['seafood','dinner']::text[]),
  (70, $t$Bifana$t$, $t$Portuguese pork sandwich: thin slices marinated in white wine, garlic and paprika, simmered in a savoury sauce in a crusty roll.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA2FTtd0RJK9bzYnjuTyHxXfW438cUkCwiDpvV', $t$Bifanas are a Portuguese snack bar classic, thin slices of pork marinated in white wine, garlic and paprika, then simmered until tender in their own savoury sauce and piled into a crusty roll. They are traditionally served with mustard and a cold beer or a glass of wine. The long marinade does most of the work, and slicing the pork thinly means the cooking takes minutes.

**Prep:** 10 min · **Cook:** 20 min · **Rest:** 240 min

### Equipment:
* Large bowl or zip-top bag for marinating
* Wide frying pan with a lid
* Instant-read thermometer

### Ingredients:
* 500 g pork loin, sliced 5 mm thick
* 150 ml dry white wine
* 5 garlic cloves, crushed
* 2 bay leaves
* 1 tbsp (7 g) sweet paprika
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 3 tbsp (45 ml) olive oil
* 1 large onion (about 200 g), thinly sliced
* 4 crusty white rolls (about 80 g each)
* Mustard, to serve

### Instructions:
1. Mix the wine, garlic, bay leaves, paprika, salt and pepper in a bowl. Add the pork and turn until every slice is coated. Cover and chill for at least 4 hours, or overnight.
2. Take the pork out of the fridge 15 minutes before cooking. Lift the slices out of the marinade, letting the excess drip back, and pat them lightly dry. Keep the marinade.
3. Heat the oil in a wide frying pan over medium heat and cook the onion for 6 minutes, until soft and just starting to colour. Push it to the side of the pan.
4. Turn the heat up to medium-high. Brown the pork in two batches for 1–2 minutes per side, until lightly golden. Do not crowd the pan or the meat steams.
5. Return all the pork to the pan, pour in the marinade and bring to a simmer. Cook uncovered for 8–10 minutes, turning once, until the sauce is reduced and glossy and the pork reaches 63°C. Remove the bay leaves.
6. Split the rolls and warm them in a dry pan or the oven for 2 minutes. Dip the cut sides briefly into the sauce.
7. Fill each roll with pork and onions and spoon over some of the sauce. Serve with mustard.

### Tips:
* Slice the pork thinly, or ask the butcher to do it. Thick slices stay chewy.
* Do not cook the pork much past 63°C, or thin slices dry out. Rest it for a minute and it is safe to eat.
* Pat the slices dry before browning, as wet meat will not colour.
* Use a lean but not dry cut such as loin or leg, and cut across the grain.
* Make sure the pan is wide enough that the pork sits in a single layer while it simmers.

### Variations:
* Add 1 tsp of piri-piri sauce to the marinade for a hotter version.
* Add a fried egg on top for a more filling sandwich.
* Replace half the wine with beer for a maltier sauce.
* Add a splash of piri-piri sauce when serving.

### Make ahead and storage:
* The meat can marinate for up to 24 hours. Longer than that and the wine makes it mushy.
* Leftover pork keeps for 2 days in the fridge in its sauce. Reheat gently and fill fresh rolls.
* The marinated, uncooked pork keeps for 24 hours in the fridge. Cooked bifana keeps for 2 days in its sauce and reheats gently in a covered pan.
* Leftover sauce is good spooned over rice or potatoes.

### To serve:
* Serve in the roll with mustard and a cold beer, as in Portuguese snack bars, or with chips on the side.$t$, 4, 'bifana', 270, ARRAY['portuguese']::text[], ARRAY['sandwiches-wraps-and-rolls','pork','lunch']::text[]),
  (71, $t$Polvo à Lagareiro$t$, $t$Portuguese octopus simmered until tender, then roasted with smashed potatoes, garlic and plenty of olive oil.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjlpHNuCMkIGATz6aB7yRwcsp9XHvtgVCQZxU', $t$Polvo à lagareiro takes its name from the lagar, the olive oil press, and it is generous with oil: octopus is simmered until tender, then roasted with smashed potatoes and plenty of garlic until the edges colour. Frozen octopus is often more tender than fresh because freezing breaks down the fibres. Leave the cooking water unsalted, since octopus is naturally salty.

**Prep:** 15 min · **Cook:** 90 min · **Rest:** 15 min

### Equipment:
* Large pan with a lid
* Large roasting tin
* Sturdy glass or potato masher for smashing

### Ingredients:
* 1 kg octopus, cleaned and fully thawed if frozen
* 1 onion (about 150 g), halved
* 1 bay leaf
* 800 g small waxy potatoes, scrubbed
* 1 tsp (6 g) salt, for the potato water
* 150 ml olive oil
* 6 garlic cloves, unpeeled and lightly crushed
* 1/4 tsp ground black pepper
* 3 tbsp chopped fresh parsley
* Lemon wedges, to serve

### Instructions:
1. Put the octopus in a large pan with the onion and bay leaf and cover with cold water. Do not add salt. Bring to a gentle simmer over medium heat, skim off any foam, then cover and cook on low for 1 hour, until a knife slides into the thickest part of a tentacle with almost no resistance.
2. While the octopus cooks, boil the potatoes in salted water for 20 minutes, until a knife slides in easily. Drain and leave to steam dry for 5 minutes.
3. Turn off the heat under the octopus and leave it in the cooking liquid, covered, for 15 minutes. This keeps it moist.
4. Heat the oven to 200°C (180°C fan). Put the potatoes in a large roasting tin and press each one with the base of a glass until the skin splits and the flesh flattens.
5. Lift the octopus out and cut it into large pieces: separate the tentacles and slice the head. Add to the tin with the garlic, pepper and olive oil and turn everything to coat.
6. Roast for 25–30 minutes, turning once halfway, until the edges of the octopus are browned and the potatoes are crisp and golden. The garlic should be soft and sweet, not burnt.
7. Scatter with parsley and serve straight from the tin, with lemon wedges and the garlic cloves to squeeze over the potatoes.

### Tips:
* Keep the garlic whole or in big pieces so that it does not burn in the oven.
* Do not wash off the skin and suckers; they carry the flavour and the colour.
* Check the octopus is tender before roasting. It will not soften further in the oven.
* Use a tin large enough for everything to lie in a single layer so it roasts rather than steams.

### Make ahead and storage:
* The octopus can be simmered a day ahead. Cool it in its liquid, then keep it in the fridge. Drain and bring to room temperature before roasting.
* Leftovers keep for 2 days in the fridge and are good cold in a salad with onion and parsley.

### To serve:
* A simple green salad and a glass of cold vinho verde suit the richness of the oil.

### Variations:
* Add a few thin slices of red onion to the tin for the last 10 minutes.
* Replace some of the olive oil with a spoonful of the octopus cooking liquid for a lighter dish.$t$, 4, 'polvo-a-lagareiro', 120, ARRAY['portuguese']::text[], ARRAY['seafood','dinner']::text[]),
  (72, $t$Arroz de Marisco$t$, $t$Portuguese seafood rice: a soupy, tomato-based dish with prawns, clams and mussels, finished with fresh coriander.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA593UqHEGnKSRhBXpacitoOAw9HZ1qU5j7VzY', $t$Arroz de marisco is Portugal's seafood rice, a wet, soupy dish closer to a thick stew than to paella. A tomato and wine base gives the rice its flavour, and prawns, clams and mussels cook in the last minutes so they stay tender. Serve it in bowls as soon as the rice is cooked, since it keeps absorbing liquid as it stands.

**Prep:** 15 min · **Cook:** 35 min

### Equipment:
* Wide, deep pan or casserole with a lid (about 28 cm)
* Box grater for the tomatoes
* Large bowl for scraps and shells

### Ingredients:
* 2 tbsp (30 ml) olive oil
* 1 large onion (about 200 g), finely chopped
* 3 garlic cloves, finely chopped
* 1 tsp (3 g) sweet paprika
* 400 g ripe tomatoes, halved and grated, skins discarded
* 100 ml dry white wine
* 1 bay leaf
* 250 g short-grain rice, such as carolino or arborio
* 900 ml hot fish stock
* 1 tsp (6 g) salt
* 300 g raw prawns, shell on
* 300 g clams, scrubbed
* 400 g mussels, scrubbed and debearded
* 30 g fresh coriander, chopped
* Lemon wedges, to serve

### Instructions:
1. Sort the shellfish. Discard any clams or mussels with broken shells, and any open ones that do not close when tapped on the counter. Keep the stock hot in a small pan.
2. Heat the oil in the wide pan over medium heat. Cook the onion for 6 minutes, stirring, until soft and translucent. Add the garlic and paprika and cook for 1 minute until fragrant.
3. Add the grated tomatoes and cook for 8 minutes, stirring now and then, until the mixture is thick and jammy and the oil separates at the edges.
4. Pour in the wine and let it bubble for 2 minutes, until the sharp smell of alcohol fades.
5. Add the bay leaf and rice and stir for 30 seconds to coat the grains. Pour in the hot stock, add the salt and bring to a simmer. Cook for 10 minutes, stirring now and then, until the rice is nearly tender with a firm centre and the liquid is still plentiful.
6. Push the prawns, clams and mussels into the rice. Cover and cook for 5 minutes, until the prawns are pink and curled and the shells have opened. Discard any that stay shut.
7. Remove the bay leaf. Stir in half the coriander, cover and rest off the heat for 2 minutes.
8. Ladle into warm bowls and serve with the rest of the coriander and lemon wedges.

### Tips:
* Use the prawn shells and heads to make your own stock if you have time: simmer them in water with an onion for 20 minutes and strain.
* The rice should stay loose and saucy. Add a splash of hot water if it thickens before serving.
* Do not stir after the shellfish goes in, or you break up the clams and mussels.

### Variations:
* Stir in 1 tbsp of piri-piri sauce for heat.
* Replace some of the shellfish with 300 g of firm white fish, cut into chunks and added with the prawns.
* Add 1 tbsp of tomato paste with the paprika for a deeper colour.

### Make ahead and storage:
* The tomato base can be made a day ahead and kept in the fridge. Reheat before adding the rice.
* The finished dish does not keep well, as the rice turns mushy and the shellfish toughens.$t$, 4, 'arroz-de-marisco', 50, ARRAY['portuguese']::text[], ARRAY['rice','seafood','dinner']::text[]),
  (73, $t$Pabellón Criollo$t$, $t$Venezuela's national dish: shredded beef in a tomato sofrito with black beans, white rice and fried sweet plantain.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA0rMlL9U1e2gCLDXqYJMbkEZwR5j8Gn7K6uTf', $t$Pabellón criollo is Venezuela's national dish, a plate built from four parts: shredded beef (carne mechada) in a tomato and pepper sofrito, stewed black beans, white rice and slices of fried ripe plantain. The sweet, caramelised plantain balances the savoury beef and beans. Each component is simple; the work is in timing them to finish together, so start the beef first and make everything else while it simmers.

**Prep:** 25 min · **Cook:** 125 min · **Rest:** 15 min

### Equipment:
* Large heavy pan for the beef
* Medium saucepan with a tight lid for the rice
* Frying pan for the sofrito and plantain
* Two forks for shredding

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
* 1 onion (about 150 g), finely chopped
* 1 red pepper (about 150 g), finely chopped
* 4 garlic cloves, finely chopped
* 2 tomatoes (about 250 g), chopped
* 1 tbsp (15 g) tomato purée
* 1 tsp ground cumin
* 1/2 tsp (3 g) salt

**For the beans:**
* 2 x 400 g tins black beans, drained and rinsed
* 1 tbsp (15 ml) neutral oil
* 1/2 onion (about 75 g), finely chopped
* 2 garlic cloves, finely chopped
* 1 tsp ground cumin
* 1 tbsp (15 g) brown sugar

**For the rice and plantain:**
* 300 g long-grain rice
* 450 ml water
* 1 tsp (5 g) salt
* 3 very ripe plantains (about 700 g), with mostly black skins
* 4 tbsp (60 ml) neutral oil

### Instructions:
1. Put the beef, halved onion, peeled garlic, bay leaf, salt and water in a large pan. Bring to the boil, skim off the foam, then cover and simmer on low heat for 1 hour 45 minutes, until the meat pulls apart easily with a fork.
2. While the beef cooks, make the beans. Heat the oil in a pan and fry the onion over medium heat for 5 minutes. Add the garlic and cumin for 1 minute, then the beans, sugar and 100 ml of water. Simmer for 10 minutes, until thick, stirring and mashing a few beans against the pan.
3. Rinse the rice until the water runs clear. Put it in a saucepan with the water and salt, bring to the boil, cover and cook on the lowest heat for 12 minutes. Leave it covered, off the heat, for 10 minutes, then fluff with a fork.
4. Lift out the beef and leave it for 15 minutes, until you can handle it. Shred it into fine strands with two forks. Keep 150 ml of the stock.
5. Heat 2 tbsp of oil in a wide pan and fry the onion and pepper for 8 minutes, until soft. Add the garlic for 1 minute, then the tomatoes, purée, cumin and salt. Cook for 8 minutes, until thick and jammy.
6. Add the beef and the reserved stock. Simmer for 10 minutes, until nearly dry and well coated in sofrito.
7. Peel the plantains and cut them into 1.5 cm slices on the diagonal. Heat the 4 tbsp of oil in a frying pan over medium heat and fry in batches for 2–3 minutes per side, until deep golden brown and caramelised at the edges. Drain on kitchen paper.
8. Serve the beef, beans, rice and plantain in separate sections on each plate.

### Tips:
* Choose plantains with black skins. Yellow ones stay starchy and will not caramelise.
* Cook the beef a day ahead. It shreds more easily when cold and the flavour improves.
* Do not crowd the plantains, or they steam instead of frying.
* A little grated white cheese over the plate is common.

### Variations:
* Top with a fried egg to make it "a caballo" (on horseback).
* Add slices of avocado or a spoonful of guasacaca on the side.

### Make ahead and storage:
* The beef and beans keep for 4 days in the fridge and taste better after a day. Fry the plantain and cook the rice just before serving.
* Freeze the beef in its sofrito for up to 3 months.$t$, 4, 'pabellon-criollo', 165, ARRAY['venezuelan']::text[], ARRAY['beef','dinner','rice','beans-and-lentils']::text[]),
  (74, $t$Guasacaca$t$, $t$Venezuelan green sauce of avocado, green pepper, coriander, parsley, garlic and vinegar, served with grilled meat and arepas.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA4IeoJeNld8b2s6FEMghL0r73JVBvZW9UIHcR', $t$Guasacaca is the green sauce served with Venezuelan barbecue, grilled meat, empanadas and arepas. It is looser than guacamole because of the oil, vinegar and water, and the herbs, green pepper and garlic give it a fresh, sharp flavour. It takes minutes in a blender, but it needs a rest in the fridge so the raw garlic and onion mellow. It makes about 400 ml.

**Prep:** 15 min · **Rest:** 30 min

### Equipment:
* Blender or food processor
* Airtight container
* Rubber spatula

### Ingredients:
* 2 ripe avocados (about 350 g flesh)
* 1 green pepper (about 150 g), deseeded and roughly chopped
* 30 g fresh coriander, stems and leaves
* 15 g flat-leaf parsley
* 2 garlic cloves
* 1/2 small onion (about 50 g), roughly chopped
* 3 tbsp (45 ml) white wine vinegar
* 4 tbsp (60 ml) olive oil
* 100 ml water
* 1 tsp (5 g) salt

### Instructions:
1. Halve and stone the avocados and scoop the flesh into a blender. Add the pepper, coriander, parsley, garlic, onion, vinegar, oil, water and salt.
2. Blend for 30–45 seconds, scraping down the sides once, until the sauce is completely smooth, bright green and pourable like thin cream. Add a splash more water if it is too thick.
3. Taste and add more salt or vinegar. It should be tangy, herby and well seasoned, since chilling dulls the flavour.
4. Transfer to a container, cover and chill for 30 minutes before serving, until cold and the flavours have blended.

### Tips:
* Cover the surface with cling film touching the sauce so it does not brown. It keeps in the fridge for 2 days.
* Add a deseeded green chilli for heat.
* Use ripe avocados that yield to gentle pressure. Hard ones make a bitter, grainy sauce.
* Stir before serving, as the oil can separate slightly.
* Taste once chilled. Cold dulls salt and acid, so you may need more of each.
* Chop the pepper, onion and garlic roughly so that the blender blades catch them evenly. Blend the herbs last for the brightest colour.
* Choose a sweet green pepper, not a bitter one, and remove all the white pith.

### Variations:
* Replace the white wine vinegar with lime juice for a brighter flavour.
* Add a handful of fresh mint or a pinch of ground cumin.
* Add a few drops of hot sauce or half a jalapeño if you like it spicy.
* Thin with a little more water to use as a salad dressing.
* Replace half the parsley with extra coriander for a stronger herb flavour.

### To serve:
* Serve with grilled meat, empanadas, fried plantain, arepas or crisps.
* Use it as a dressing for chicken salad or spoon it over baked potatoes.

### Make ahead and storage:
* The sauce can be made up to 2 days ahead. Keep it in an airtight container with a layer of cling film on the surface.
* It does not freeze well.
* Use a clean spoon each time you serve it to keep the sauce fresh.$t$, 6, 'guasacaca', 45, ARRAY['venezuelan']::text[], ARRAY['dips-and-sauces','vegetarian']::text[]),
  (75, $t$Asado Negro$t$, $t$Venezuelan beef pot roast braised for 3 hours in a dark caramelised-sugar sauce with wine, onion and peppers.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA4ntiQDONld8b2s6FEMghL0r73JVBvZW9UIHc', $t$Asado negro takes its name, "black roast", from the way the beef is browned in caramelised sugar, which gives the meat and sauce a dark glaze and a faint sweetness. It is a Sunday dish in Caracas, braised slowly in wine, tomato and Worcestershire sauce until it slices without falling apart. This version is cooked in the oven for even heat.

**Prep:** 15 min · **Cook:** 205 min · **Rest:** 20 min

### Equipment:
* Heavy, ovenproof casserole with a lid, about 26 cm
* Tongs
* Sharp carving knife

### Ingredients:
* 1.2 kg beef topside or silverside, in one piece, tied if loose
* 1 tsp (5 g) salt
* 1/2 tsp ground black pepper
* 3 tbsp (35 g) dark brown sugar
* 2 tbsp (30 ml) neutral oil
* 2 onions (about 300 g), sliced
* 1 red pepper (about 150 g), sliced
* 4 garlic cloves, crushed
* 2 tbsp (30 g) tomato purée
* 250 ml red wine
* 250 ml beef stock
* 2 tbsp (30 ml) Worcestershire sauce
* 1 bay leaf

### Instructions:
1. Heat the oven to 150°C (130°C fan). Pat the beef dry with kitchen paper and rub with the salt and pepper.
2. Heat the oil with the sugar in a heavy casserole over medium heat, stirring. When the sugar melts and turns a deep brown, after 2–3 minutes, put in the beef straight away. Be careful, as caramel is very hot and will spit.
3. Brown the beef for 3–4 minutes on each side, using tongs to turn it, until deep brown all over. Lift it out onto a plate.
4. Add the onions and pepper to the casserole and cook for 6 minutes, scraping up the browned bits, until soft. Stir in the garlic and tomato purée and cook for 1 minute.
5. Pour in the wine and boil for 2 minutes, then add the stock, Worcestershire sauce and bay leaf. Return the beef with any juices from the plate.
6. Cover and cook in the oven for 3 hours, turning the beef once halfway, until a knife slides in with no resistance.
7. Lift the beef onto a board and rest it for 20 minutes, loosely covered with foil. Meanwhile skim the fat from the sauce and, if it is thin, boil it over medium-high heat for 5–10 minutes until glossy and coating a spoon. Remove the bay leaf.
8. Slice the beef across the grain into 1 cm slices and spoon over the sauce.

### Tips:
* Watch the sugar closely. If it smokes and smells burnt, wipe the pan and start again.
* Cook it a day ahead and reheat gently. It slices more cleanly when cold.
* Add a splash of hot water or stock if the sauce reduces too much in the oven.
* Taste the sauce at the end and adjust the salt.
* Tie the beef with kitchen string if it is loose, so that it holds a neat shape.

### Variations:
* Add 100 g of pitted prunes or raisins to the sauce for the last hour, as in some Caracas versions.
* Use beef shin for a more rustic, shreddable result.

### Make ahead and storage:
* Cool and refrigerate the sliced beef in its sauce for up to 4 days. Reheat gently, covered, in a 160°C (140°C fan) oven for 25 minutes.
* It freezes for up to 3 months.

### To serve:
* Serve with white rice, fried plantain and black beans.
* Serve in thick slices with white rice, fried ripe plantain and black beans. Spoon the sauce over everything.$t$, 6, 'asado-negro', 240, ARRAY['venezuelan']::text[], ARRAY['beef','dinner']::text[]),
  (76, $t$Golfeados$t$, $t$Venezuelan sweet rolls filled with dark sugar syrup, aniseed and cinnamon, glazed and topped with grated white cheese.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA20AEW3uRJK9bzYnjuTyHxXfW438cUkCwiDpv', $t$Golfeados are Venezuelan sweet rolls shaped like cinnamon rolls, but flattened, glazed with dark spiced syrup and covered with salty grated cheese. The contrast of sweet, aniseed-scented glaze and savoury cheese is typical of Venezuelan baking. Venezuelans use unrefined cane sugar (papelón), and dark brown sugar is the closest substitute. This makes 12.

**Prep:** 25 min · **Cook:** 35 min · **Rest:** 105 min

### Equipment:
* Large mixing bowl
* Rolling pin
* 2 baking trays lined with baking parchment
* Small saucepan
* Pastry brush

### Ingredients:
**For the dough:**
* 500 g strong white bread flour, plus more for dusting
* 7 g fast-action dried yeast
* 60 g caster sugar
* 1 tsp (5 g) salt
* 200 ml whole milk, lukewarm
* 2 large eggs
* 60 g butter, softened
* Zest of 1 orange

**For the syrup and filling:**
* 150 g dark brown sugar
* 80 ml water
* 1 tsp ground aniseed
* 1 tsp ground cinnamon

**To finish:**
* 100 g grated mozzarella
* 30 g finely grated Parmesan

### Instructions:
1. Mix the flour, yeast, sugar, salt and orange zest in a large bowl. Add the milk, 1 egg and the softened butter and knead on a floured surface for 10 minutes, until smooth, elastic and slightly tacky.
2. Put the dough in an oiled bowl, cover and leave in a warm place for 1 hour, until doubled in size.
3. Meanwhile, simmer the brown sugar and water in a small pan over medium heat for 5 minutes, until syrupy and slightly reduced. Remove from the heat, stir in the aniseed and cinnamon and leave to cool.
4. Tip the dough onto a floured surface and roll into a 30 x 50 cm rectangle. Brush with half the syrup, leaving a 1 cm border along the far long edge.
5. Roll up tightly from the long side and cut into 12 slices of about 4 cm. Place cut side up on the lined trays, 4 cm apart, and flatten each slightly with your palm.
6. Cover loosely and leave for 45 minutes, until puffy. Heat the oven to 180°C (160°C fan) in the last 15 minutes.
7. Beat the second egg and brush it over the rolls. Bake for 22–25 minutes, until deep golden brown and cooked through, swapping the trays halfway.
8. Brush the hot rolls with the remaining syrup. Scatter over the mozzarella and Parmesan and serve warm.

### Tips:
* A little extra water in the syrup stops it setting hard as it cools.
* Bake the rolls 4 cm apart so that the sides brown and they do not fuse together.
* Eat on the day, or warm in the oven at 160°C (140°C fan) for 5 minutes.
* If the dough feels very sticky, add a spoonful of flour, but not too much, as it makes the rolls dry.

### Variations:
* Use grated queso de mano or a mild white cheese for an authentic flavour.
* Add a pinch of ground cloves to the syrup.

### Make ahead and storage:
* The shaped rolls can be covered and left in the fridge overnight. Bring to room temperature for 30 minutes before baking.
* Store baked rolls without the cheese in an airtight tin for 2 days.

### To serve:
* Serve warm with a cup of coffee or hot chocolate, as is common for a Venezuelan breakfast.$t$, 12, 'golfeados', 165, ARRAY['venezuelan']::text[], ARRAY['bread','desserts','breakfast']::text[]),
  (77, $t$Reina Pepiada$t$, $t$Venezuelan filled arepas: griddled maize cakes stuffed with shredded chicken, avocado, mayonnaise and coriander.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA8Hu4AOoJgzyYdhl9EOtCSKX6AZanriLNopF2', $t$Reina pepiada is Venezuela's favourite arepa filling, a cool, creamy mix of shredded chicken and avocado. It is said to be named after Susana Duijm, the Venezuelan who won Miss World in 1955. The arepas are pan-browned for a crust and then baked until they sound hollow, so the inside is soft and steamy. Use pre-cooked maize flour (masarepa). Ordinary cornmeal will not hold together.

**Prep:** 15 min · **Cook:** 45 min · **Rest:** 15 min

### Equipment:
* Large non-stick frying pan
* Baking tray
* Medium pan for poaching
* Fork for mashing

### Ingredients:
**For the filling:**
* 400 g skinless chicken breast
* 2 ripe avocados (about 350 g flesh)
* 3 tbsp (45 g) mayonnaise
* 2 spring onions, finely sliced
* 15 g fresh coriander, chopped
* Juice of 1 lime
* 1/2 tsp (3 g) salt

**For the arepas:**
* 250 g pre-cooked white maize flour (masarepa)
* 500 ml warm water
* 3/4 tsp (4 g) salt
* 1 tbsp (15 ml) neutral oil

### Instructions:
1. Put the chicken in a pan, cover with water and add a pinch of salt. Bring to the boil, then reduce the heat and simmer gently for 15 minutes, until the centre reaches 74°C. Lift out and leave for 10 minutes, then shred finely with two forks.
2. Mash the avocados with the lime juice in a bowl until mostly smooth. Mix in the chicken, mayonnaise, spring onions, coriander and salt. Taste, then cover with cling film pressed onto the surface and chill.
3. Stir the water and salt into the masarepa in a bowl and mix to a soft, moist dough. Rest for 5 minutes, then knead briefly until smooth and not cracking.
4. Heat the oven to 180°C (160°C fan). Divide the dough into 6 balls of about 125 g and flatten each to a 10 cm disc, 1.5 cm thick, smoothing any cracks at the edges.
5. Brush a large non-stick pan with oil and cook the arepas over medium heat, 3 at a time, for 5 minutes per side, until golden with a light crust.
6. Transfer the arepas to a baking tray and bake for 10 minutes, until they sound hollow when tapped.
7. Split each arepa open along the edge, leaving a hinge, and stuff with the filling. Serve straight away while the arepas are hot.

### Tips:
* If the dough cracks when shaped, knead in a spoonful of water. If it sticks, add a spoonful of masarepa.
* Make the filling just before serving, since avocado browns.
* Use the leftover poaching liquid for soup.
* Keep the arepas covered in a clean cloth until ready to fill.
* Use ripe, soft avocados, and add the lime juice at once so they stay green.
* Warm arepas are the best match, since the filling is cool and creamy.

### Variations:
* Replace the chicken with 400 g of cooked, shredded turkey.
* Add 1 finely chopped green chilli to the filling for heat.
* Fill with cheese or black beans for a vegetarian option.
* Serve the filling in a baked potato or on toast if you do not want to make arepas.

### Make ahead and storage:
* Pan-browned arepas keep in the fridge for 2 days. Finish them in the oven for 12 minutes.
* The filling can be made up to 4 hours ahead if the surface is tightly covered.

### To serve:
* Serve with a simple tomato and onion salad, or with fried plantain, for a fuller meal.$t$, 6, 'reina-pepiada', 75, ARRAY['venezuelan']::text[], ARRAY['sandwiches-wraps-and-rolls','chicken','lunch']::text[]),
  (78, $t$Causa Limeña$t$, $t$Cold Peruvian potato terrine seasoned with ají amarillo and lime, layered with tuna, avocado and mayonnaise.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA9TvUHijvfLurwOSjaqm1HW23JhlAGDB4N8d7', $t$Causa is a cold layered potato terrine from Lima, seasoned with ají amarillo, a fruity yellow Peruvian chilli, and lime. Silky mashed potato is pressed around a creamy tuna and mayonnaise filling, chilled until firm and topped with egg, avocado and olives. It is served as a starter or light lunch. Ají amarillo paste is sold in jars in Latin American shops and online.

**Prep:** 25 min · **Cook:** 30 min · **Rest:** 60 min

### Equipment:
* 20 cm square tin, at least 5 cm deep
* Cling film
* Potato ricer or masher
* Large mixing bowl

### Ingredients:
**For the potato:**
* 1 kg yellow-fleshed waxy potatoes, such as Charlotte or Yukon Gold, similar in size
* 3 tbsp (45 g) ají amarillo paste
* 4 tbsp (60 ml) lime juice
* 4 tbsp (60 ml) neutral oil
* 1 tsp (5 g) salt

**For the filling and topping:**
* 2 x 145 g tins tuna in water, drained
* 4 tbsp (60 g) mayonnaise
* 2 ripe avocados, one sliced for the filling, one for the topping
* 2 hard-boiled eggs, sliced
* 6 black olives, halved

### Instructions:
1. Put the whole, unpeeled potatoes in a pan of cold salted water, bring to the boil and cook for 25–30 minutes, until a knife slides in easily. Drain and peel while still warm, holding them in a cloth to protect your hands.
2. While the potatoes are hot, mash or rice them until completely smooth, with no lumps. Mix in the ají amarillo paste, lime juice, oil and salt. Taste and adjust: it should be tangy and warmly spicy. The mash should hold together like soft dough.
3. Mix the tuna with the mayonnaise in a bowl until creamy, flaking the fish well.
4. Line a 20 cm square tin with cling film, leaving some overhang. Press half the potato mixture into the base in an even layer, smoothing the top with a wet spatula.
5. Spread the tuna mixture evenly over the potato, then lay half the sliced avocado on top.
6. Press the remaining potato over the filling and smooth the surface. Fold over the cling film and chill for 1 hour, until firm enough to cut.
7. Turn the causa out onto a board, peel off the film and cut into 6 pieces. Top each with egg, olives and the remaining avocado, and serve chilled.

### Tips:
* Mash the potatoes while hot. Cold potatoes go gluey.
* If you cannot find ají amarillo paste, use 1 tbsp of mild chilli paste with 1 tsp of ground turmeric.
* Serve it chilled, not ice cold. Take it out of the fridge 10 minutes before serving.
* Dip the knife in hot water between cuts for clean edges.
* Toss the avocado in a little lime juice to stop it browning.
* Use a tin with a removable base, or line with cling film so you can lift out the terrine.

### Variations:
* Replace the tuna with shredded poached chicken or cooked crab.
* Make it vegetarian with extra avocado, sweetcorn and tomato in the filling.
* Cut the causa into small rounds with a ring cutter for a party starter.

### Make ahead and storage:
* The causa can be assembled up to 24 hours ahead and kept covered in the fridge. Add the avocado topping just before serving.

### To serve:
* Serve as a starter or light lunch, with a crisp salad and a glass of cold white wine or pisco sour.$t$, 6, 'causa-limena', 115, ARRAY['peruvian']::text[], ARRAY['appetisers','seafood','lunch']::text[]),
  (79, $t$Anticuchos$t$, $t$Peruvian grilled beef skewers marinated in ají panca, cumin, garlic and vinegar, served with boiled potato and corn.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAZIaAIpsqOahjB4yCTw1XWmldUFJsL6NGoSxu', $t$Anticuchos are sold from street stalls across Peru, grilled over charcoal and traditionally made with beef heart. Sirloin is used here for an easier version, marinated in ají panca, garlic, cumin and vinegar and served with boiled potatoes and corn. Ají panca is a mild, smoky dried chilli, and its paste is sold in jars. Smoked paprika works as a substitute.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 240 min

### Equipment:
* 8 skewers (wooden or metal)
* Griddle pan, barbecue or heavy frying pan
* Large bowl for marinating
* Pastry brush

### Ingredients:
**For the skewers:**
* 700 g beef sirloin, trimmed and cut into 3 cm cubes
* 3 tbsp (45 g) ají panca paste, or 2 tbsp smoked paprika
* 4 garlic cloves, crushed
* 3 tbsp (45 ml) red wine vinegar
* 3 tbsp (45 ml) neutral oil, plus more for brushing
* 1 tbsp ground cumin
* 1 tsp dried oregano
* 1 tsp (5 g) salt

**To serve:**
* 500 g small potatoes, halved
* 2 corn on the cob, each cut into 4 pieces

### Instructions:
1. Mix the paste, garlic, vinegar, oil, cumin, oregano and salt in a large bowl. Add the beef and turn to coat, then cover and marinate in the fridge for 4 hours.
2. If using wooden skewers, soak 8 of them in water for 30 minutes before grilling so they do not burn.
3. Boil the potatoes in salted water for 15–20 minutes, adding the corn for the last 10 minutes, until both are tender. Drain and keep warm.
4. Take the beef out of the fridge 15 minutes before cooking. Thread it onto the skewers, 4–5 cubes each, and pat lightly dry.
5. Heat a griddle pan or barbecue until very hot and brush with oil. Grill the skewers in two batches for 3–4 minutes per side, until browned and charred outside and still pink and juicy inside. The beef should reach 55°C for medium-rare.
6. Brush with a little leftover marinade only for the first 2 minutes of grilling, then discard it.
7. Rest the skewers for 3 minutes. Serve with the potatoes and corn.

### Tips:
* Do not marinate longer than 24 hours, as the vinegar makes the meat mushy.
* Pat the cubes lightly dry before grilling. They then brown instead of steaming.
* Do not use leftover raw marinade as a sauce. Boil it for 3 minutes first if you want to.
* Peruvians eat them with a hot ají sauce.
* Use metal skewers if you have them. They hold the meat in place and heat from the inside.

### Variations:
* Use chicken thighs, cooked to 74°C, or firm tofu for a lighter version.
* Add chunks of red pepper and onion between the meat on each skewer.
* Replace the cumin with ground coriander for a lighter flavour.

### Make ahead and storage:
* The marinade can be made 2 days ahead. Keep the meat in it for the 4 hours, then grill on the day.
* Leftover skewers keep for 2 days in the fridge and are good cold in a sandwich.
* Cook the skewers within a day of threading. Thread them just before grilling so that the meat does not leach juice into the marinade.

### To serve:
* Serve with a green salad, and with ají sauce or salsa criolla (thinly sliced red onion with lime juice and coriander) on the side.$t$, 4, 'anticuchos', 270, ARRAY['peruvian']::text[], ARRAY['grill-and-barbecue','beef','dinner']::text[]),
  (80, $t$Arroz Chaufa$t$, $t$Peruvian-Chinese fried rice with chicken, egg, spring onion and red pepper, seasoned with soy, ginger and sesame oil.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAm6MRkTLm4OQxpB3SDaWbzsA1Y02w5lhXGnfR', $t$Arroz chaufa is Peruvian fried rice, from chifa, the Chinese-Peruvian cooking brought by Cantonese immigrants in the 19th century. Soy, oyster sauce, ginger and spring onion flavour the rice, which is fried in a very hot wok with chicken, egg and red pepper. Cold rice is essential, since freshly cooked rice turns mushy in the wok. Cook the rice at least 2 hours ahead.

**Prep:** 12 min · **Cook:** 33 min · **Rest:** 120 min

### Equipment:
* Large wok or very large frying pan
* Medium saucepan with a tight lid
* Large tray for cooling the rice
* Wok spatula

### Ingredients:
* 300 g long-grain rice
* 450 ml water
* 300 g skinless chicken thighs, diced 1.5 cm
* 3 tbsp (45 ml) soy sauce
* 1 tbsp (15 ml) oyster sauce
* 3 tbsp (45 ml) neutral oil
* 3 large eggs, beaten with a pinch of salt
* 4 spring onions, sliced, whites and greens separated
* 1 red pepper (about 150 g), finely diced
* 3 garlic cloves, finely chopped
* 1 tbsp grated fresh ginger
* 1 tsp (5 ml) sesame oil
* 1/2 tsp ground white pepper

### Instructions:
1. Rinse the rice in a sieve until the water runs clear. Put it in a saucepan with the water, bring to the boil, then cover and cook over the lowest heat for 12 minutes. Leave covered off the heat for 10 minutes, then fluff with a fork.
2. Spread the rice on a large tray in a thin layer and leave to cool for 20 minutes, then chill it in the fridge for 1 hour 40 minutes, until cold and dry to the touch.
3. Toss the chicken with 1 tbsp of the soy sauce. Set out all the other ingredients next to the hob.
4. Heat 1 tbsp of the oil in a large wok over high heat until it shimmers. Add the eggs and scramble for 30 seconds, until just set. Tip onto a plate.
5. Add another 1 tbsp of oil and stir-fry the chicken for 4–5 minutes, until golden and cooked through at 74°C. Remove to the plate with the egg.
6. Heat the remaining oil and stir-fry the pepper, spring onion whites, garlic and ginger for 1 minute, until fragrant.
7. Add the cold rice, breaking up any clumps with the spatula, and stir-fry for 3 minutes, until the grains are hot and begin to jump. Add the remaining soy sauce, oyster sauce and white pepper and toss for 1 minute.
8. Return the chicken and egg, add the spring onion greens and sesame oil, and toss for 1 minute more. Taste and adjust with soy sauce, then serve at once.

### Tips:
* Use the biggest pan you have and cook in two batches if needed, as a crowded wok steams the rice instead of frying it.
* Keep the heat high and keep stirring.
* Cooked rice should be chilled quickly and used within 24 hours.
* Day-old rice from a takeaway also works well.

### Variations:
* Replace the chicken with prawns (cook for 2 minutes) or char siu pork.
* Add a handful of frozen peas or sliced Chinese sausage.
* Serve with a drizzle of ají sauce or a few slices of fresh chilli.

### Make ahead and storage:
* The rice can be cooked and chilled up to 24 hours ahead.
* Leftover chaufa keeps for 1 day in the fridge. Reheat until piping hot.

### To serve:
* Serve with a few slices of spring onion and a splash of soy sauce or ají sauce on the side.$t$, 4, 'arroz-chaufa', 165, ARRAY['peruvian']::text[], ARRAY['rice','chicken','dinner']::text[]),
  (81, $t$Papa a la Huancaína$t$, $t$Peruvian boiled potatoes in a yellow sauce of white cheese, ají amarillo and evaporated milk, with egg and olives.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAxQGh6nuN8aUdE2oBi1GQPyvKVhICkZT9gn7O', $t$Papa a la huancaína is a Peruvian cold starter of sliced potatoes under a spicy, creamy cheese sauce, named after Huancayo, a city in the Andes. The sauce is made from fresh white cheese blended with ají amarillo (a yellow chilli) and thickened with crackers. Ají amarillo paste is sold in jars in Latin American shops. The dish is traditionally served on lettuce with eggs and olives.

**Prep:** 10 min · **Cook:** 25 min · **Rest:** 10 min

### Equipment:
* Large saucepan
* Blender
* Serving platter

### Ingredients:
* 800 g yellow-fleshed waxy potatoes, such as Charlotte
* 150 g queso fresco or feta
* 2 tbsp (30 g) ají amarillo paste
* 100 ml evaporated milk
* 4 plain crackers (about 30 g)
* 3 tbsp (45 ml) neutral oil
* 1 garlic clove
* 1 tsp lime juice
* 3 large eggs
* 8 black olives
* 4 lettuce leaves

### Instructions:
1. Put the whole potatoes in a pan of cold salted water, bring to the boil and cook for 20–25 minutes, until a knife slides in easily. Add the eggs to the pan for the last 9 minutes.
2. Drain the potatoes and eggs. Cool the eggs in cold water. Leave the potatoes for 10 minutes, then peel and cut them into thick rounds. Peel and halve the eggs.
3. Blend the cheese, ají amarillo, evaporated milk, crackers, oil, garlic and lime juice for about 1 minute, until completely smooth and as thick as double cream. If it is too thick, add a spoonful of milk. Taste, and add salt only if needed, as the cheese is salty.
4. Arrange the lettuce on a platter and lay the potatoes on top.
5. Pour the sauce over the potatoes so that it coats them. Garnish with the eggs and olives and serve at room temperature.

### Tips:
* Feta is saltier than queso fresco, so do not add salt until you taste the sauce.
* Serve at room temperature, not hot.
* The sauce keeps for 3 days in the fridge and thickens as it chills. Loosen with a splash of milk.
* Use waxy potatoes. Floury potatoes break up when sliced.
* Crackers thicken the sauce, so add a few more if it is thin.
* Peel the potatoes while still warm, as the skin comes off more easily.
* If the sauce looks grainy, blend for another minute, then add a spoonful of milk.

### Variations:
* Add a pinch of ground turmeric to the sauce if your ají paste is pale.
* Serve it as a sauce for cold chicken or boiled eggs.
* Use two slices of white bread soaked in milk in place of the crackers.
* Replace the crackers with a slice of white bread, soaked in milk.
* Use sliced boiled sweet potato alongside the white potatoes.

### Make ahead and storage:
* The potatoes and sauce can be prepared a day ahead and kept separate in the fridge. Assemble at room temperature before serving.
* Boil the eggs and potatoes up to 1 day ahead. Keep them covered in the fridge and bring to room temperature before serving.

### To serve:
* Serve as a starter or a light lunch, with a squeeze of lime and a few extra olives.
* It also works as a side dish with grilled meat or chicken.$t$, 4, 'papa-a-la-huancaina', 45, ARRAY['peruvian']::text[], ARRAY['sides','appetisers','vegetarian']::text[]),
  (82, $t$Pisco Sour$t$, $t$Peruvian cocktail of pisco, lime juice, sugar syrup and egg white, shaken until foamy and finished with bitters.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjXo3E0CMkIGATz6aB7yRwcsp9XHvtgVCQZxU', $t$Pisco is a grape brandy from Peru and Chile, and the pisco sour is Peru's national cocktail, celebrated each year on the first Saturday of February. The egg white gives it a silky, creamy foam, and a dry shake first makes the foam thicker. It uses raw egg, so avoid it if you are pregnant or serving anyone vulnerable, or use pasteurised egg white. Contains alcohol: please drink responsibly.

**Prep:** 5 min

### Equipment:
* Cocktail shaker with a lid
* Strainer
* 2 chilled coupe or small glasses
* Jigger or measuring jug

### Ingredients:
* 120 ml pisco, ideally quebranta
* 60 ml fresh lime juice (from about 3 limes)
* 40 ml sugar syrup (equal parts sugar and water, dissolved)
* 1 egg white (about 30 g)
* 200 g ice cubes
* 4 drops Angostura bitters

### Instructions:
1. Chill two glasses in the freezer for 10 minutes if you have time.
2. Put the pisco, lime juice, sugar syrup and egg white in a cocktail shaker without ice. Shake hard for 15 seconds, until the mixture feels thick and sounds frothy.
3. Add the ice and shake again for 15 seconds, until the shaker is very cold and frosted on the outside.
4. Strain into the chilled glasses, so the foam forms a layer on top.
5. Let the foam settle for 30 seconds, then dot the bitters on top. Drag a cocktail stick through the drops to make a pattern if you like. Serve at once.

### Tips:
* Use fresh limes, not bottled juice. Limes with thin skins taste best. Peruvian limes are small and sharp, so use key limes if you can find them.
* Shaking without ice first creates a thicker foam.
* Use a very fresh egg, or pasteurised egg white from a carton.
* Make sugar syrup by dissolving 100 g of sugar in 100 ml of hot water and cooling it. It keeps for 2 weeks in the fridge.
* Strain through a fine strainer as well to remove any ice shards.
* Chill the glasses in the freezer for 10 minutes. A cold glass keeps the foam stable.

### Variations:
* For a maracuyá sour, replace 20 ml of the lime juice with passion fruit juice.
* For a vegan version, use 60 ml of aquafaba in place of the egg white.
* For a chilcano, top 60 ml of pisco with ginger ale, lime and ice.
* Add 2 slices of cucumber and shake with the other ingredients for a cooling twist.
* Shake a few basil leaves with the ice for a fragrant sour.

### To serve:
* Serve with salted nuts, ceviche or fried plantain chips.
* Serve as an aperitif with fried snacks, ceviche or empanadas.

### Make ahead and storage:
* The syrup keeps for 2 weeks in the fridge. Squeeze the lime juice no more than 2 hours in advance and keep it chilled.
* Shake each pair of drinks separately for the best foam.
* Add the bitters only at the end, so the drops sit on top of the foam rather than sinking into it.$t$, 2, 'pisco-sour', 5, ARRAY['peruvian']::text[], ARRAY['drinks']::text[]),
  (83, $t$Choripán$t$, $t$Argentine grilled chorizo in a crusty roll with a sharp, garlicky parsley chimichurri.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjJfFEieCMkIGATz6aB7yRwcsp9XHvtgVCQZx', $t$Choripán is a chorizo sausage in a crusty roll, the standard snack at Argentine barbecues and football matches, finished with a fresh, sharp chimichurri. Use fresh pork chorizo for grilling, not the hard, cured Spanish type. Cook the sausages gently so the skin does not split before the middle is cooked. The chimichurri is chopped by hand and left to stand while the sausages cook.

**Prep:** 10 min · **Cook:** 20 min · **Rest:** 5 min

### Equipment:
* Barbecue, griddle or heavy frying pan
* Tongs
* Small bowl for the chimichurri
* Instant-read thermometer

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
1. Stir the parsley, garlic, oregano, chilli, oil, vinegar and salt together in a bowl. Leave at room temperature while the sausages cook so that the flavours blend.
2. Heat a barbecue, griddle or frying pan over medium heat for 5 minutes. If using a barbecue, wait until the coals are ashy grey.
3. Cook the sausages for 15–20 minutes, turning often, until browned all over and the centre reaches 71°C. The juices should run clear.
4. Rest the sausages for 5 minutes. Split each one lengthwise, not quite all the way through, so it opens like a book.
5. Toast the cut sides of the rolls for 1 minute on the grill, until lightly crisp.
6. Put a sausage in each roll, stir the chimichurri again and spoon it over generously. Serve straight away.

### Tips:
* Cook on a moderate heat. Too hot and the skin splits before the middle is cooked.
* Make the chimichurri by hand, not in a blender, to keep the texture of the parsley.
* Keep leftover chimichurri in the fridge for 3 days, and bring it to room temperature before serving.
* Do not prick the sausages, which lets the fat and juices run out.
* Pat the rolls with a little olive oil before toasting for a crisper crust.
* Choose chorizo with a high meat content, as fatty sausages shrink and split.
* Slice the rolls only three-quarters through, so the sausage stays in place.

### Variations:
* Add a slice of provoleta (grilled provolone) in the roll.
* Use morcilla (blood sausage) for a morcipán.
* Add sliced tomato or pickled onion for freshness.
* Add pickled red onion or salsa criolla on top.

### To serve:
* Serve with a green salad or a simple tomato and onion salad, and a cold beer.
* Serve with a salad of tomatoes and onions, and extra chimichurri on the side.

### Make ahead and storage:
* Chimichurri keeps for 3 days in the fridge. Bring it back to room temperature and stir well before serving.
* Sausages can be cooked up to 2 days ahead and reheated on the grill for 5 minutes.$t$, 4, 'choripan', 35, ARRAY['argentine']::text[], ARRAY['sausages','sandwiches-wraps-and-rolls','grill-and-barbecue','pork']::text[]),
  (84, $t$Milanesa Napolitana$t$, $t$Argentine breaded beef cutlet topped with tomato sauce, ham and mozzarella, then baked until bubbling.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGANIn7w6yHFxgK8yfOLGn6boNrmSWAQcwkPq02', $t$Milanesa a la napolitana is an Argentine classic. Despite its name, it is generally said to come from Buenos Aires, not Naples. A thin breaded beef cutlet, much like a schnitzel, is shallow-fried until crisp, then topped with tomato sauce, ham and mozzarella and grilled until bubbling. A thin, even cutlet and a well-pressed coating are the keys to a crust that stays on.

**Prep:** 20 min · **Cook:** 20 min · **Rest:** 10 min

### Equipment:
* Meat mallet or rolling pin
* Large frying pan
* Baking tray
* 3 shallow dishes for coating

### Ingredients:
**For the cutlets:**
* 4 beef rump or topside steaks (about 150 g each)
* 2 garlic cloves, crushed
* 2 tbsp chopped fresh parsley
* 2 large eggs, beaten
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
1. Place each steak between sheets of cling film and pound to an even thickness of 5 mm, working from the centre out. Trim any gristle.
2. Stir the garlic and parsley into the eggs with half the salt. Season the flour with the remaining salt. Put the breadcrumbs in a third dish.
3. Coat each cutlet in the flour, shaking off the excess, then in the egg, then in the breadcrumbs, pressing so the crumbs stick. Rest on a rack or plate for 10 minutes, so the coating sets.
4. Heat the oven grill to its highest setting (about 220°C). Heat the oil in a large frying pan over medium-high heat for 2 minutes, until a breadcrumb sizzles at once.
5. Fry the cutlets 2 at a time for 2–3 minutes per side, until deep golden and crisp. Drain on kitchen paper and transfer to a baking tray.
6. Spread passata over each cutlet, sprinkle with oregano and lay a slice of ham on top, then cover with mozzarella.
7. Grill for 6–8 minutes, until the cheese is melted and bubbling and flecked with brown. Serve straight away.

### Tips:
* The oil should be about 1 cm deep, hot enough that the coating sizzles. If it is not hot enough, the crumbs absorb oil.
* Resting the coated cutlets helps the crumbs stay on.
* Pound evenly. Thin patches overcook while thick areas stay tough.
* Do not turn the cutlets more than once.
* Use a heavy pan so that the oil temperature stays steady and the cutlets do not drop it.
* If the coating falls off, dry the steak with kitchen paper before flouring, and press the crumbs on firmly.

### Variations:
* Serve it plain, with a squeeze of lemon, for a milanesa común.
* Use chicken breast, pounded thin, in place of the beef.
* Add a fried egg on top for a milanesa a caballo.

### To serve:
* Serve with chips or mashed potatoes and a green salad.

### Make ahead and storage:
* The breaded raw cutlets can be frozen between sheets of paper for up to 1 month and fried from frozen.
* Fry the cutlets up to 2 hours ahead, then top and grill just before serving.
* Cooked, topped milanesas keep for 2 days in the fridge. Reheat in a 200°C (180°C fan) oven for 10 minutes.$t$, 4, 'milanesa-napolitana', 50, ARRAY['argentine']::text[], ARRAY['beef','dinner']::text[]),
  (85, $t$Locro$t$, $t$Argentine winter stew of dried white maize, white beans, squash, beef, pork and chorizo, served with a spicy oil.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAq1XK0vQWthgCencKNLEjdu1P4G6Tp7IODbsR', $t$Locro is a thick, slow-cooked Argentine stew of maize, beans, squash and meat, traditionally eaten on 25 May, Argentina's national day, and through the cold months. Dried white maize and beans are soaked overnight, then simmered for hours with beef, pork and chorizo until the stew is almost porridge-like. It is finished with a spicy red oil (quiquirimba). The time below includes 12 hours of soaking.

**Prep:** 20 min · **Cook:** 195 min · **Rest:** 735 min (12 hours soaking and 15 minutes standing)

### Equipment:
* Very large heavy pot or casserole (at least 5 litres)
* Large bowl for soaking
* Small frying pan for the spicy oil
* Wooden spoon

### Ingredients:
**For the stew:**
* 250 g dried white maize (hominy)
* 150 g dried white beans (haricot or cannellini)
* 500 g beef shin, cut into 4 cm pieces
* 200 g pork belly, cut into 3 cm cubes
* 200 g fresh chorizo sausage
* 600 g butternut squash, peeled and diced into 3 cm pieces
* 1 large onion (about 200 g), chopped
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
1. Soak the maize and beans in plenty of cold water in a large bowl overnight, for at least 12 hours. Drain and rinse.
2. Put them in a large pot with the beef, pork, onion, garlic, paprika, cumin and water. Bring to the boil, skim off the scum, then cover and simmer gently for 1 hour 45 minutes, stirring now and then.
3. Add the squash, whole chorizo and salt. Simmer uncovered for 1 hour 20 minutes, stirring often, until the maize and beans are tender, the squash has broken down and the stew is thick. Add hot water if it gets too thick.
4. Lift out the chorizo, slice it and stir it back in. Check the pork and chorizo are cooked through, at 71°C in the centre.
5. For the oil, warm the oil with the spring onions, paprika and chilli in a small pan over medium heat for 2 minutes, until sizzling and deep red. Do not let the paprika burn.
6. Turn off the heat under the stew and stand for 15 minutes to thicken. Ladle the locro into warm bowls and spoon a little oil over each.

### Tips:
* Stir often towards the end, since it can catch on the base.
* Mash a few pieces of squash into the stew to thicken it.
* If the maize is still hard after the full time, keep simmering. Dried maize varies a lot.
* Do not add salt at the very start, as it can toughen the beans.
* Use a pot with a heavy base that holds heat evenly, and stir from the bottom every 10 minutes.

### Variations:
* Add a pig's trotter or a piece of cured pork rind for authentic richness.
* Use tinned hominy and cannellini beans to cut the cooking time to about 1 hour 30 minutes.

### Make ahead and storage:
* It tastes even better the next day. Keep for 4 days in the fridge, loosening with water when reheating.
* Freeze for up to 3 months.

### To serve:
* Serve in deep bowls with the spicy oil, a squeeze of lemon and plenty of crusty bread.$t$, 8, 'locro', 950, ARRAY['argentine']::text[], ARRAY['stews','beef','pork','dinner']::text[]),
  (86, $t$Fugazzeta$t$, $t$Argentine stuffed pizza from Buenos Aires: a thick crust filled with mozzarella and topped with soft onions.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAz9GtndJ0RjSTpz2t65Wwq4Nn3obBEkOxAmZu', $t$Fugazzeta was born in Buenos Aires when Italian immigrants added cheese to fugazza, a flat bread topped with onions. It is a stuffed pizza with two layers of dough and melted mozzarella between them, with no tomato sauce, and a crown of soft onions on top. The deep tin and the filled layer make it richer and softer than a Neapolitan pizza. It makes one 26 cm pizza.

**Prep:** 20 min · **Cook:** 35 min · **Rest:** 95 min

### Equipment:
* 26 cm round cake tin, 5 cm deep
* Rolling pin
* Large mixing bowl
* Frying pan for the onions

### Ingredients:
**For the dough:**
* 500 g strong white bread flour, plus more for dusting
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
1. Mix the flour, yeast and salt in a large bowl. Add the water and oil and mix to a dough, then knead on a floured surface for 8–10 minutes, until smooth and elastic.
2. Put the dough in an oiled bowl, cover and leave for 1 hour 30 minutes, until doubled in size.
3. Meanwhile, cook the onions with the oil and salt in a frying pan over medium-low heat for 10 minutes, stirring now and then, until soft but not coloured. Leave to cool completely.
4. Heat the oven to 220°C (200°C fan) with a baking tray on the middle shelf. Generously oil a 26 cm round cake tin.
5. Divide the dough into one-third and two-thirds. Roll the larger piece into a circle large enough to line the tin with a 2 cm overhang. Press it into the tin, pushing it into the corners.
6. Fill with the mozzarella, leaving a 2 cm gap at the edge. Roll the smaller piece into a 26 cm disc, lay it over the cheese and fold the edges of the lower dough over it, pinching to seal.
7. Spread the onions over the top, sprinkle with oregano and prick the top 4–5 times with a fork to let steam escape.
8. Bake on the hot tray for 28–30 minutes, until the crust is golden and the onions are lightly coloured at the edges. Rest for 5 minutes in the tin before cutting.

### Tips:
* Use low-moisture mozzarella, as fresh mozzarella makes the filling wet.
* Seal the edges well, or cheese will leak out.
* Take care with the first bite. The filling is very hot.
* Cool the onions completely before topping, or they will soften the dough.
* Let the pizza rest for 5 minutes before cutting so the cheese sets slightly and the slices hold together.

### Variations:
* Add 100 g of sliced ham between the cheese layer for a stuffed version.
* Use provolone for part of the cheese for more flavour.

### Make ahead and storage:
* The dough can rise slowly in the fridge for up to 24 hours. Bring to room temperature for 1 hour before using.
* Leftovers keep for 2 days in the fridge. Reheat in a 180°C (160°C fan) oven for 10 minutes.

### To serve:
* Serve in thick wedges with a green salad, or with a glass of cold red wine as in Buenos Aires pizzerias.$t$, 6, 'fugazzeta', 150, ARRAY['argentine']::text[], ARRAY['pizza','dinner','vegetarian']::text[]),
  (87, $t$Provoleta$t$, $t$Argentine barbecue starter: a thick slice of provolone cheese grilled until crisp outside and molten inside, with oregano.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGACYNdAAax2SH6QwKf3oNjuMVZlkr0UELviTpJ', $t$Provoleta is served first at an Argentine asado, while the meat is still cooking: a thick slice of provolone seared until it forms a golden crust, then baked until molten and scooped up with bread. The cheese must go into a very hot pan so that it crisps before it melts. Use provolone, not mozzarella, which melts to a stringy mass.

**Prep:** 5 min · **Cook:** 10 min

### Equipment:
* Small cast-iron pan or ovenproof dish (about 18 cm)
* Pastry brush
* Spatula

### Ingredients:
* 250 g provolone, in a single slice 2 cm thick
* 1 tsp dried oregano
* 1/2 tsp chilli flakes
* 1 tbsp (15 ml) olive oil
* 4 thick slices crusty bread
* 1 tbsp (15 g) honey, optional

### Instructions:
1. Heat the oven to 220°C (200°C fan). Put a small cast-iron pan or ovenproof dish over high heat for 2 minutes, then brush with the oil.
2. Put the cheese in the hot pan and cook for 2–3 minutes, until the underside forms a golden crust and the edges start to soften.
3. Scatter over the oregano and chilli flakes and transfer the pan to the oven. Bake for 5 minutes, until the cheese is soft and bubbling in the centre but still holds its shape.
4. While it bakes, toast the bread for 2 minutes under the grill, turning once, until golden at the edges.
5. Serve straight from the pan, with the bread to scoop and a drizzle of honey if you like.

### Tips:
* Use provolone, not mozzarella, which melts to a stringy mass.
* Eat within 5 minutes, as it sets as it cools.
* Serve on a board with a spoon, as it is soft.
* If the cheese starts to leak fat in the pan, lift it out sooner.
* Bring the cheese to room temperature for 20 minutes before cooking. It then melts evenly without leaking.
* Use a pan that is just larger than the slice, so the melted cheese does not spread out too thin.
* Do not move the cheese for the first 2 minutes, or the crust will tear.

### Variations:
* Add a few thin tomato slices or a spoonful of tomato sauce on top.
* Replace the chilli with a little fresh thyme or rosemary.
* Add a little chopped fresh tomato and basil for a lighter version.
* Drizzle with chimichurri instead of honey for a savoury finish.

### To serve:
* Serve as a starter with chimichurri, grilled vegetables or sliced chorizo.
* Serve with chimichurri, sliced tomatoes and a drizzle of olive oil, while the main meats finish on the grill.
* Serve with a green salad if you want a lighter plate.

### Make ahead and storage:
* The cheese slice can be seasoned up to 2 hours ahead. Cook it just before serving, since it sets as it cools.
* Leftovers do not reheat well. Eat the cheese warm.
* Do not cook the cheese in advance. It hardens as it cools and cannot be reheated.$t$, 4, 'provoleta', 15, ARRAY['argentine']::text[], ARRAY['appetisers','grill-and-barbecue','vegetarian']::text[]),
  (88, $t$Jamaican Patties$t$, $t$Flaky turmeric-yellow pastry turnovers filled with spiced beef, thyme and scotch bonnet.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA1ylJVMAUX2B1juWKQdZyHemIAz9tgNbwVRf5', $t$Jamaican patties are golden, flaky half-moon pastries filled with spiced beef. They get their yellow colour from turmeric and curry powder in the pastry, and the filling is seasoned with thyme and scotch bonnet, with breadcrumbs to soak up the juices. Keeping the butter cold gives layers, and a completely cool filling prevents soggy pastry. This makes 8 patties.

**Prep:** 30 min · **Cook:** 55 min · **Rest:** 45 min

### Equipment:
* Large mixing bowl
* Rolling pin
* 15 cm cutter or a small plate as a template
* Baking tray lined with baking parchment
* Frying pan

### Ingredients:
**For the pastry:**
* 400 g plain flour, plus more for dusting
* 1 tsp (5 g) salt
* 1 tbsp (6 g) curry powder
* 1 tsp ground turmeric
* 200 g cold butter, cubed
* 120 ml iced water

**For the filling:**
* 1 tbsp (15 ml) neutral oil
* 1 onion (about 150 g), finely chopped
* 2 garlic cloves, finely chopped
* 1/2 scotch bonnet pepper, deseeded and finely chopped
* 500 g beef mince
* 1 tbsp (6 g) curry powder
* 1 tsp dried thyme
* 1 tsp (5 g) salt
* 150 ml water
* 40 g dry breadcrumbs

**To finish:**
* 1 egg, beaten

### Instructions:
1. Mix the flour, salt, curry powder and turmeric in a bowl. Rub in the butter with your fingertips until it looks like coarse crumbs with some pea-sized pieces left. Stir in the iced water to form a dough. Wrap and chill for 30 minutes.
2. Heat the oil in a frying pan over medium heat and fry the onion for 5 minutes, until soft. Add the garlic and scotch bonnet for 1 minute.
3. Add the mince and cook for 8 minutes, breaking it up, until browned and cooked through at 71°C. Stir in the curry powder, thyme, salt and water and simmer for 10 minutes, until nearly dry.
4. Stir in the breadcrumbs and spread the filling on a plate. Cool completely, for 15 minutes in the fridge.
5. Heat the oven to 200°C (180°C fan). Roll the dough on a floured surface to 3 mm thick and cut eight 15 cm circles, re-rolling the offcuts once.
6. Put 3 tbsp of filling on one half of each circle, leaving a 1 cm border. Brush the edge with egg, fold over and press to seal. Crimp with a fork.
7. Put the patties on a lined tray, brush with egg and prick the tops once. Bake for 25–30 minutes, until golden and crisp. Cool for 10 minutes before serving.

### Tips:
* Keep the butter cold for a flaky crust. Chill again if the dough gets soft.
* Wear gloves when handling scotch bonnet, and wash your hands after.
* Let them cool for 10 minutes before eating, as the filling stays very hot.
* Do not overfill, as the filling will push out of the seam.

### Make ahead and storage:
* Freeze unbaked patties for up to 1 month and bake from frozen for 35 minutes.
* Baked patties keep for 3 days in the fridge. Reheat in a 180°C (160°C fan) oven for 12 minutes.

### Variations:
* Fill with spiced chicken, or with callaloo and vegetables for a vegetarian version.
* Serve inside a split coco bread for the classic Jamaican sandwich.

### To serve:
* Serve warm with a cold drink, or in a split coco bread (a soft Jamaican bun) for a filling snack.$t$, 8, 'jamaican-patties', 130, ARRAY['jamaican']::text[], ARRAY['pies','mince','snacks']::text[]),
  (89, $t$Ackee and Saltfish$t$, $t$Jamaica's national dish: salt cod sautéed with ackee, onion, tomato, thyme and scotch bonnet.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAGR6o2a55BDAPomv6gpyJ8lSIZN3zeTcUXQMG', $t$Ackee and saltfish is Jamaica's national dish and a classic weekend breakfast. Cooked ackee turns soft, creamy and pale yellow, much like scrambled egg, and it mellows the salty, flaked cod. Tinned ackee is the safe choice outside Jamaica, because unripe fresh ackee is poisonous. The saltfish needs a full day in water, so start the day before.

**Prep:** 25 min · **Cook:** 35 min · **Rest:** 1440 min

### Equipment:

* Large bowl or container for soaking
* Large frying pan or sauté pan (about 28 cm)
* Medium saucepan

### Ingredients:

**For the saltfish:**

* 300 g salt cod, in pieces
* 1 litre cold water, for simmering

**For the dish:**

* 540 g tin ackee, drained
* 3 tbsp (45 ml) neutral oil
* 1 large onion (about 200 g), thinly sliced
* 2 spring onions (about 40 g), thinly sliced
* 1 red pepper (about 150 g), deseeded and diced
* 2 garlic cloves, finely chopped
* 1/2 scotch bonnet pepper, deseeded and finely chopped
* 3 sprigs fresh thyme
* 2 ripe tomatoes (about 250 g), deseeded and diced
* 1/2 tsp ground black pepper
* Salt, to taste

### Instructions:

1. The day before, rinse the salt cod and put it in a large bowl with plenty of cold water. Cover and soak in the fridge for 24 hours, changing the water 4 times.
2. Drain the cod, put it in a saucepan with 1 litre of fresh cold water and bring to the boil. Simmer for 15 minutes, until the flesh flakes easily. Taste a flake: it should be pleasantly seasoned, not harshly salty. If it is, simmer for 10 minutes more in fresh water.
3. Drain the cod and let it cool for 5 minutes. Pull off the skin, discard the bones and flake the flesh into bite-size pieces. Drain the tinned ackee in a sieve and leave it to one side.
4. Heat the oil in a large frying pan over medium heat. Cook the onion, spring onions and red pepper for 5–6 minutes, stirring, until soft and translucent but not browned.
5. Add the garlic, scotch bonnet and thyme and cook for 1 minute, until fragrant. Stir in the tomatoes and cook for 3–4 minutes, until they break down and the pan looks jammy rather than wet.
6. Stir in the flaked saltfish and black pepper and cook for 3 minutes, so the fish absorbs the flavours of the vegetables.
7. Add the ackee. Fold it in with a spatula, lifting from the bottom of the pan and turning it over, rather than stirring. Cook for 3–4 minutes, until heated through; the ackee should stay in soft, intact pieces and look pale yellow.
8. Remove the thyme stalks. Taste and add salt only if needed, since the cod is already salty. Serve straight away.

### Tips:

* Fold, never stir, once the ackee is in, or it breaks down into a mush.
* Drain the tinned ackee well, because the brine will thin the dish.
* Wash your hands thoroughly after handling scotch bonnet, and keep them away from your eyes.
* Boneless salt cod saves time, but still check the flakes for stray bones.

### To serve:

* With fried dumplings, boiled green banana, yam or breadfruit
* Add slices of ripe avocado and fried plantain for a fuller plate

### Make ahead and storage:

* Soak and boil the saltfish up to 2 days ahead and keep it flaked in the fridge.
* The finished dish keeps for 2 days in the fridge. Reheat gently in a pan over low heat, adding a splash of water, and fold rather than stir.$t$, 4, 'ackee-and-saltfish', 1500, ARRAY['jamaican']::text[], ARRAY['breakfast','seafood']::text[]),
  (90, $t$Festival$t$, $t$Jamaican sweet fried dumplings made with flour and cornmeal, crisp outside and soft inside, eaten with jerk or fish.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAhYFC2B6SatcgYn0VMDQwXqzsx39HjpZThd28', $t$Festival is a long, lightly sweet Jamaican fried dumpling that sits beside jerk chicken, jerk pork and escovitch fish. Fine cornmeal gives the crust a gentle crunch, while the inside stays soft and slightly cakey. The dough is simple, but resting it and keeping the oil at a steady temperature make the difference. This makes 10.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 30 min

### Equipment:

* Deep, heavy pan or wok
* Cooking thermometer
* Slotted spoon or spider
* Tray lined with kitchen paper

### Ingredients:

**For the dough:**

* 250 g plain flour, plus extra for dusting
* 100 g fine yellow cornmeal
* 2 tbsp (25 g) caster sugar
* 1 tsp baking powder
* 1/2 tsp (3 g) salt
* 1/2 tsp ground nutmeg
* 1 tsp (5 ml) vanilla extract
* 180 ml whole milk, plus a splash if needed

**For frying:**

* 1 litre neutral oil, for deep-frying

### Instructions:

1. In a large bowl, mix the flour, cornmeal, sugar, baking powder, salt and nutmeg until evenly combined.
2. Stir in the vanilla and milk with a wooden spoon until the mixture clumps together, then tip it out and knead for 3 minutes, until the dough is smooth, soft and no longer sticky. If it feels dry or cracks, knead in milk a teaspoon at a time.
3. Shape the dough into a ball, cover the bowl with a damp tea towel and rest at room temperature for 30 minutes. The cornmeal absorbs the milk as it rests, so the dough firms up and fries more evenly.
4. Divide the dough into 10 pieces of about 55 g. Roll each on a lightly floured surface into a smooth sausage about 12 cm long, tapering the ends slightly.
5. Pour the oil into a deep, heavy pan so it is no more than half full. Heat over medium heat to 170°C, checking with a thermometer. A scrap of dough should sizzle steadily and float within a few seconds.
6. Lower in 3–4 festival at a time, without crowding the pan. Fry for 4–5 minutes, turning occasionally, until deep golden brown and puffed. They should sound slightly hollow when tapped.
7. Lift out with a slotted spoon, drain on kitchen paper and let the oil return to 170°C before the next batch. Serve warm.

### Tips:

* Hold the oil at 170°C. If it is hotter, the outside darkens before the middle cooks; if it is cooler, the festival absorb oil and turn greasy.
* Keep the shaped dough covered while you fry, so it does not form a skin.
* For a sweeter festival, add 1 tbsp more sugar. For a richer one, replace 30 ml of the milk with coconut milk.
* Cut one open from the first batch to check the middle is cooked through, with no raw patch.
* Roll the dough on a lightly floured surface, not an oiled one, so it grips and rolls into an even shape.
* If the dumplings sink and stay at the bottom for more than 20 seconds, the oil is too cool or the pan is crowded.

### Make ahead and storage:

* The dough can be kneaded and chilled, covered, for up to 8 hours. Bring it to room temperature before shaping.
* Festival are best within 2 hours of frying, as they go soft as they cool.
* To refresh, reheat in an oven at 180°C (160°C fan) for 5 minutes, until crisp at the edges.

### To serve:

* With jerk chicken, jerk pork or escovitch fish, to soak up the sauce and juices.
* With fried fish and bammy, a classic seaside combination in Jamaica.
* Split warm and fill with a piece of fried fish or cheese for a snack.$t$, 5, 'festival', 60, ARRAY['jamaican']::text[], ARRAY['bread','sides','vegetarian']::text[]),
  (91, $t$Escovitch Fish$t$, $t$Jamaican fried fish topped with a hot pickle of vinegar, onion, carrot, scotch bonnet and allspice.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAi6t7gKwko1JFR4LW6gfZM0mc5TPtVXAS7daz', $t$Escovitch comes from the Spanish escabeche, in which fried fish is preserved under a vinegar pickle. In Jamaica it is a Good Friday and Sunday staple, with crisp-skinned fish under a sharp, spicy mix of onion, carrot and scotch bonnet. Spooning the hot pickle over the fish and leaving it to sit lets the flavours soak in without making the skin soggy.

**Prep:** 15 min · **Cook:** 25 min · **Rest:** 30 min

### Equipment:

* Large, wide frying pan (30 cm)
* Medium saucepan
* Fish slice
* Serving platter with a lip

### Ingredients:

**For the fish:**

* 4 snapper or sea bream fillets (about 180 g each), skin on
* 1 tsp (5 g) salt
* 1 tsp ground black pepper
* 3 tbsp (25 g) plain flour
* 150 ml neutral oil, for frying

**For the pickle:**

* 150 ml white vinegar
* 100 ml water
* 1 large onion (about 200 g), thinly sliced
* 1 carrot (about 120 g), cut into thin matchsticks
* 1/2 scotch bonnet pepper, thinly sliced
* 8 allspice berries
* 1 tsp (5 g) sugar
* 1/2 tsp (3 g) salt

### Instructions:

1. Pat the fillets very dry with kitchen paper on both sides. Score the skin lightly 2–3 times, then rub the fish with the salt and pepper. Dust with the flour and shake off the excess.
2. Put the vinegar, water, allspice, sugar and salt in a saucepan and bring to the boil. Simmer for 5 minutes. Add the onion, carrot and scotch bonnet and simmer for 3 minutes, until just softened but still with some bite. Take off the heat and keep warm.
3. Heat the oil in a wide frying pan over medium-high heat for 2–3 minutes, until a pinch of flour sizzles at once.
4. Lay 2 fillets in the pan skin-side down, pressing gently with a fish slice for the first 30 seconds so the skin stays flat. Fry for 4 minutes, until the skin is crisp and deep golden.
5. Turn carefully and fry for 2–3 minutes more, until the flesh is opaque and flakes easily. Drain on kitchen paper and repeat with the other 2 fillets, wiping out any burnt flour from the pan if needed.
6. Arrange the fish on a platter, skin side up. Spoon the hot pickle and a few spoonfuls of its liquid over the fish, scattering the onion and carrot on top.
7. Leave for 30 minutes at room temperature before serving, so the pickle can flavour the fish while the skin stays crisp.

### Tips:

* Dry the fish thoroughly. Moisture is the main reason fried skin turns limp.
* Keep the pickle hot when you pour it on, as it penetrates better.
* Use whole small fish, such as red snapper or porgy, for a traditional presentation, and fry for 6–7 minutes per side.
* Wear gloves when slicing scotch bonnet, and keep the seeds in for a hotter pickle.
* Check that the vinegar tastes sharply sour but not harsh. If it is too strong, add 2 tbsp of water.

### Make ahead and storage:

* The pickle keeps in the fridge for 5 days. Reheat it before spooning over freshly fried fish.
* Dressed fish keeps in the fridge for 2 days; the skin will soften, but the flavour deepens. Serve at room temperature.

### To serve:

* With festival, bammy, or fried plantain
* With a simple green salad

### Variations:

* Use whole small fish, such as red snapper, scored on both sides, and fry for 6–7 minutes per side.
* Use thick white fish fillets such as hake or cod if snapper is hard to find, and fry the skin side for 4 minutes.
* Add a few slices of sweet red pepper to the pickle for colour and sweetness.$t$, 4, 'escovitch-fish', 70, ARRAY['jamaican']::text[], ARRAY['seafood','dinner']::text[]),
  (92, $t$Jamaican Rum Cake$t$, $t$Dense, moist cake with rum-soaked dried fruit and warming spice, soaked with a buttery rum glaze while hot.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAAq81tKTgnSWtq9HsfGe7vVOwyR2oCKIFjci8', $t$Jamaican rum cake descends from the dark Christmas black cake, itself a relative of British plum pudding. This simpler version soaks mixed dried fruit in dark rum and the baked cake in a buttery rum glaze, giving a dense, moist, spiced crumb that keeps well. Contains alcohol. It fills a 20 cm round tin.

**Prep:** 25 min · **Cook:** 75 min · **Rest:** 90 min

### Equipment:

* 20 cm round cake tin, 8 cm deep
* Electric whisk or stand mixer
* Small saucepan
* Skewer
* Wire rack

### Ingredients:

**For the fruit:**

* 200 g mixed dried fruit (raisins, currants, chopped prunes)
* 100 ml dark rum

**For the cake:**

* 225 g unsalted butter, softened, plus more for the tin
* 225 g dark brown sugar
* 4 large eggs, at room temperature
* 225 g plain flour
* 1 1/2 tsp baking powder
* 1 tsp mixed spice
* 1 tsp (5 ml) vanilla extract
* Zest of 1 orange
* 3 tbsp (45 ml) whole milk

**For the glaze:**

* 50 g butter
* 50 g dark brown sugar
* 50 ml water
* 60 ml dark rum

### Instructions:

1. Put the dried fruit and 100 ml rum in a small pan and warm over low heat for 2 minutes, until the rum is hot but not boiling. Cover and leave to plump up for 1 hour.
2. Heat the oven to 160°C (140°C fan). Grease the tin and line the base and sides with baking paper.
3. Beat the butter and sugar with an electric whisk for 3–4 minutes, until pale, light and fluffy. Beat in the eggs one at a time, adding a spoonful of the flour with each to stop the mixture splitting.
4. Sift in the remaining flour, baking powder and mixed spice. Fold in gently with a large metal spoon, then fold in the vanilla, orange zest, milk and the soaked fruit with any rum left in the pan, until just combined.
5. Spoon the mixture into the tin, level the top and make a shallow dip in the centre. Bake for 1 hour 10 minutes, until risen, deep golden and a skewer in the middle comes out clean. After 45 minutes, cover loosely with foil if the top is browning too quickly.
6. Ten minutes before the cake is done, make the glaze. Put the butter, sugar, water and rum in a small pan, stir over medium heat until the butter melts, then boil for 3 minutes, until slightly syrupy.
7. Leave the cake in its tin. Prick the hot cake all over with a skewer, reaching almost to the bottom, and spoon over the glaze in 3–4 stages, letting each addition sink in before adding the next.
8. Cool in the tin for 30 minutes, then turn out onto a rack. Leave to cool completely before slicing.

### Tips:

* Add the flour with each egg to prevent curdling. If the mixture does split, it will still bake, but be a little less light.
* Use the best dark rum you have, as the flavour is concentrated.
* For a version without alcohol, soak the fruit in orange juice and make the glaze with 60 ml orange juice in place of the rum.
* Pour the glaze slowly, or it runs down the sides of the tin instead of into the cake.

### Make ahead and storage:

* Wrap well and keep at room temperature for 5 days. The flavour is better on day 2.
* Freeze whole or in slices for up to 3 months. Defrost overnight at room temperature.$t$, 12, 'jamaican-rum-cake', 190, ARRAY['jamaican']::text[], ARRAY['cakes','desserts']::text[]),
  (93, $t$Chicken Yassa$t$, $t$Senegalese chicken marinated in lemon, mustard and a lot of onion, then browned and simmered until the onions turn sweet.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARp8wm4zckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$Yassa comes from the Casamance region of Senegal and is cooked with nearly as much onion as chicken. The chicken marinates in lemon and mustard, is browned, then simmers with the onions until they turn soft, sweet and sharp at once. Marinate it for at least 4 hours: the lemon does most of the work.

**Prep:** 20 min · **Cook:** 60 min · **Rest:** 240 min

### Equipment:

* Large bowl for marinating
* Wide, heavy pot or Dutch oven with a lid
* Medium saucepan with a lid
* Meat thermometer

### Ingredients:

**For the chicken:**

* 1.2 kg bone-in chicken thighs
* 5 large onions (about 900 g), halved and thinly sliced
* Juice of 4 lemons (about 120 ml)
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
* 1/2 tsp (3 g) salt

### Instructions:

1. In a large bowl, mix the onions with the lemon juice, mustard, garlic, 2 tbsp of the oil, scotch bonnet, salt and pepper. Add the chicken and turn to coat. Cover and marinate in the fridge for 4 hours, turning once if you can.
2. Lift the chicken out of the marinade, scraping the onions back into the bowl. Pat the chicken very dry with kitchen paper.
3. Heat the remaining 2 tbsp oil in a wide pot over medium-high heat. Brown the chicken skin-side down in two batches for 4–5 minutes, then turn and brown for 3–4 minutes more, until deep golden. Remove to a plate.
4. Tip the onions and all the marinade into the pot. Cook over medium heat for 10 minutes, stirring and scraping up the browned bits, until the onions are softened and the liquid has reduced slightly.
5. Return the chicken to the pot with the olives and water, nestling the pieces into the onions. Cover and simmer gently for 35–40 minutes, until the chicken reaches 74°C at the thickest part and the onions are very soft and golden.
6. About 25 minutes before the end, rinse the rice until the water runs clear. Put it in a saucepan with the 450 ml water and 1/2 tsp salt, bring to the boil, cover and cook on the lowest heat for 12 minutes. Take off the heat and leave covered for 10 minutes, then fluff with a fork.
7. If the sauce is thin, uncover the chicken for the last 10 minutes and let it reduce until it coats the onions. Taste, adding salt only if needed, as the olives are salty.
8. Serve the chicken and onions over the rice, spooning plenty of the sauce on top.

### Tips:

* Pat the chicken dry before browning. Wet chicken steams and never takes any colour.
* Do not marinate for more than 24 hours, as the lemon will make the meat mushy.
* Leave the scotch bonnet whole for fragrance with mild heat, or chop it for more.
* Wash your hands after handling the scotch bonnet.

### Make ahead and storage:

* The chicken tastes even better the next day. It keeps for 3 days in the fridge, or 3 months in the freezer.
* Reheat gently in a covered pan with a splash of water until piping hot.$t$, 6, 'chicken-yassa', 320, ARRAY['west-african']::text[], ARRAY['chicken','dinner','rice']::text[]),
  (94, $t$Mafé$t$, $t$West African peanut stew of beef, sweet potato, carrot and cabbage in a tomato and peanut sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAxw01MyjuN8aUdE2oBi1GQPyvKVhICkZT9gn7', $t$Mafé is a rich peanut stew eaten across Senegal, Mali and The Gambia, usually over rice. Beef simmers in a tomato and peanut sauce until the oil separates and the sauce turns thick and glossy, and root vegetables and cabbage finish in the same pot. Use smooth peanut butter with no added sugar or salt, and stir often, because the sauce sticks.

**Prep:** 20 min · **Cook:** 110 min

### Equipment:

* Large, heavy pot or Dutch oven with a lid
* Wooden spoon with a flat edge
* Medium saucepan for the rice

### Ingredients:

**For the stew:**

* 600 g beef stewing steak, cut into 3 cm cubes
* 2 tbsp (30 ml) neutral oil
* 1 large onion (about 200 g), chopped
* 3 garlic cloves, chopped
* 2 tbsp (30 g) tomato purée
* 400 g tin chopped tomatoes
* 120 g smooth unsweetened peanut butter
* 800 ml hot water
* 1 whole scotch bonnet pepper
* 400 g sweet potato, peeled and cut into 3 cm chunks
* 200 g carrots, peeled and cut into 3 cm chunks
* 200 g white cabbage, cut into 4 wedges with the core left in
* 1 1/2 tsp (8 g) salt

**To serve:**

* 300 g long-grain rice
* 450 ml water

### Instructions:

1. Pat the beef dry and season lightly with some of the salt. Heat the oil in a large pot over medium-high heat and brown the beef in two batches for about 5 minutes each, until deep brown on all sides. Remove to a plate.
2. Lower the heat to medium. Cook the onion in the same pot for 5 minutes, scraping up the browned bits, until soft. Add the garlic and tomato purée and cook for 2 minutes, stirring, until the purée darkens to brick red.
3. Add the tinned tomatoes and cook for 5 minutes, until thickened and the oil begins to separate at the edges.
4. Mix the peanut butter with 200 ml of the hot water in a bowl until smooth. Stir it into the pot with the remaining 600 ml water, the beef, the whole scotch bonnet and the remaining salt.
5. Bring to a gentle simmer, cover and cook for 1 hour, stirring every 10 minutes so it does not catch, until the beef is almost tender.
6. Add the sweet potato and carrots, pushing them under the sauce, and simmer for 15 minutes. Tuck in the cabbage wedges and cook for 15 minutes more, until all the vegetables are tender and the sauce has thickened and shows orange oil on top.
7. While the vegetables cook, rinse the rice and cook it with the 450 ml water in a covered pan for 12 minutes on low heat, then rest for 10 minutes.
8. Fish out the scotch bonnet. Taste and adjust the salt, and spoon off some of the orange oil if you prefer a lighter stew. Serve over the rice.

### Tips:

* Keep the scotch bonnet whole for flavour with mild heat. Split it open for a hotter stew.
* Whisk the peanut butter into hot water first, or it forms lumps in the sauce.
* If the stew gets too thick, loosen with a splash of hot water.
* Wash your hands after handling the scotch bonnet.

### Variations:

* Use chicken thighs instead of beef and simmer for 30 minutes before adding the vegetables.
* Add 1 tbsp of ground ginger with the garlic, or a handful of okra at the end.

### Make ahead and storage:

* It keeps for 4 days in the fridge and tastes better the next day. Freeze for up to 3 months.
* Reheat gently with a splash of water, stirring.$t$, 6, 'mafe', 130, ARRAY['west-african']::text[], ARRAY['stews','beef','dinner']::text[]),
  (95, $t$Suya$t$, $t$Nigerian grilled beef skewers coated in a dry rub of ground peanuts, paprika, ginger and cayenne.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAaxcZSSJM6NWLh8O0pKRzAoe7ilUEjTwIyC3b', $t$Suya is a street food from northern Nigeria, associated with the Hausa. Thin slices of beef are coated in yaji, a dry rub of ground peanuts, paprika, ginger and cayenne, then grilled hard until charred at the edges. It is eaten from paper with raw onion and tomato, with more yaji on the side. Thin slicing, a hot grill and a short cooking time keep the meat tender.

**Prep:** 20 min · **Cook:** 10 min · **Rest:** 150 min

### Equipment:

* 8 wooden or metal skewers
* Barbecue or heavy griddle pan
* Spice grinder or food processor
* Sharp knife

### Ingredients:

**For the yaji spice mix:**

* 60 g roasted unsalted peanuts, finely ground
* 2 tbsp (14 g) sweet paprika
* 1 tbsp (7 g) ground ginger
* 1 tbsp (8 g) garlic powder
* 1 tbsp (7 g) onion powder
* 1 tsp cayenne pepper
* 1 tsp (5 g) salt

**For the skewers:**

* 600 g beef sirloin, trimmed of thick fat
* 3 tbsp (45 ml) neutral oil

**To serve:**

* 1 red onion (about 150 g), sliced into thin rings
* 2 tomatoes (about 250 g), sliced

### Instructions:

1. Wrap the beef and freeze it for 30 minutes, until firm but not frozen solid. This makes it much easier to slice thinly.
2. Meanwhile, grind the peanuts in a spice grinder in short bursts until fine but not oily, then mix with the paprika, ginger, garlic powder, onion powder, cayenne and salt to make the yaji.
3. Slice the beef across the grain into slices 5 mm thick. Toss with the oil and two-thirds of the yaji until every slice is coated. Cover and marinate in the fridge for 2 hours.
4. About 30 minutes before cooking, soak 8 wooden skewers in water, if using wooden ones, to prevent scorching.
5. Thread the beef onto the skewers, folding or ruffling the slices so they sit snugly together.
6. Heat a barbecue to high, or a griddle pan over high heat for 5 minutes, until smoking hot.
7. Grill the skewers in two batches for 2–3 minutes per side, until the edges are charred and the meat is cooked through but still juicy. Avoid cooking longer, as thin slices dry out quickly.
8. Pile onto a plate, sprinkle with the remaining yaji and serve at once with the onion and tomato.

### Tips:

* Slice against the grain, otherwise the beef is chewy.
* Grind peanuts briefly and stop before they turn to paste.
* Cut a piece of the thickest slice to check it is cooked, with no pink raw centre.
* If you cannot get a barbecue, use the oven grill on its highest setting, 6 cm below the element, for 3 minutes per side.
* Keep the slices thin and even so they cook in the same time.
* Do not add salt to the marinade as well as the yaji, which is already seasoned.

### Variations:

* Use chicken thigh strips, cooked for 4–5 minutes per side, until they reach 74°C.
* Add 1 tsp ground cloves or a stock cube crumbled into the yaji for deeper savouriness.

### Make ahead and storage:

* The yaji keeps in a jar for 2 months.
* Marinated, unskewered beef keeps in the fridge for 24 hours.

### To serve:

* On a plate or paper with the sliced onion, tomato and a wedge of cabbage.
* With cold beer or a chilled hibiscus drink, and a pile of extra yaji for dipping.
* In a flatbread or soft roll with cucumber and chilli for a quick sandwich.$t$, 4, 'suya', 180, ARRAY['west-african']::text[], ARRAY['grill-and-barbecue','beef','snacks']::text[]),
  (96, $t$Akara$t$, $t$West African black-eyed pea fritters: skinned beans whipped with onion and chilli, then deep-fried until crisp.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA5lk5B4EGnKSRhBXpacitoOAw9HZ1qU5j7VzY', $t$Akara is a Yoruba breakfast and street food from Nigeria, also eaten in Ghana and Benin, and in Brazil as acarajé. Black-eyed peas are skinned, blended into a thick paste with onion and scotch bonnet, then whipped with air until pale and fluffy. Deep-fried, they come out crisp outside and light, almost creamy inside. The skins must go and the batter must be beaten, or the fritters are heavy. This makes about 20.

**Prep:** 35 min · **Cook:** 25 min · **Rest:** 210 min

### Equipment:

* Blender or food processor
* Large bowl and whisk or wooden spoon
* Deep, heavy pan
* Cooking thermometer
* Slotted spoon

### Ingredients:

* 250 g dried black-eyed peas
* 1 small onion (about 100 g), roughly chopped
* 1/2 scotch bonnet pepper, deseeded
* 1 tsp (5 g) salt
* 100 ml cold water, plus more as needed
* 1 litre neutral oil, for deep-frying

### Instructions:

1. Rinse the peas, put them in a large bowl and cover with plenty of cold water. Soak for 3 hours 30 minutes, until they have swelled and the skins are loose.
2. Rub the peas firmly between your hands under water so the skins slip off. Tilt the bowl so the skins float over the edge, then top up with water and repeat 2–3 times, until most of the skins are gone. Drain well.
3. Blend the peas with the onion, scotch bonnet, salt and 100 ml cold water until you have a thick, fairly smooth paste. If the blades stall, add water a tablespoon at a time. The paste should be thick enough to hold a spoon upright.
4. Tip the paste into a large bowl and beat with a whisk or wooden spoon for 3–4 minutes, until it looks lighter, paler and fluffy. A spoonful dropped into a glass of water should float.
5. Pour the oil into a deep, heavy pan so it is no more than half full. Heat over medium heat to 180°C. A small spoonful of batter should rise and sizzle within a few seconds.
6. Fry a single test fritter for 3–4 minutes. Cut it open, then taste it, and add salt or chilli to the batter if needed.
7. Drop in heaped tablespoons of batter, 5–6 at a time, without crowding. Fry for 3–4 minutes, turning once or twice, until deep golden brown and crisp. Lift out and drain on kitchen paper.
8. Let the oil return to 180°C between batches. Serve hot.

### Tips:

* The batter should fall from a spoon in a thick dollop without running. Add a spoonful of water only if it is stiff.
* Do not leave the batter standing for long once whipped, as it loses air. Fry within 15 minutes.
* If the fritters fall apart in the oil, the batter is too wet or the oil is too cool.
* Pour the oil away only when cool, and never down the sink.
* Use a stand mixer with a paddle for 3 minutes if you have one, which makes whipping easier.

### To serve:

* Hot, with pap (ogi) or soft white bread, for breakfast
* With a spicy tomato and pepper sauce, or ata din din
* As a snack with a squeeze of lime

### Make ahead and storage:

* Akara is best eaten within 1 hour. Leftovers keep in the fridge for 2 days; reheat in an oven at 200°C (180°C fan) for 8 minutes, until crisp.

### Variations:

* Add 1 tbsp of ground dried crayfish or shrimp to the batter for a deeper, savoury flavour, as is common in Nigeria.
* Add a little chopped red pepper to the batter for sweetness and colour.
* For acarajé, as eaten in Bahia, split the fritters and fill them with shrimp and a spicy sauce.$t$, 6, 'akara', 270, ARRAY['west-african']::text[], ARRAY['snacks','beans-and-lentils','vegetarian']::text[]),
  (97, $t$Red Red$t$, $t$Ghanaian black-eyed pea stew cooked in a tomato and palm oil sauce, served with fried ripe plantain.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAhLiiET56SatcgYn0VMDQwXqzsx39HjpZThd2', $t$Red red is a Ghanaian stew of black-eyed peas in a sauce of tomato and red palm oil, which gives the dish its colour and its name. It is traditionally served with fried ripe plantain, whose caramelised sweetness balances the earthy, spicy peas. Red palm oil is sold in African shops and many supermarkets; if you cannot find it, use neutral oil with 1 tsp of paprika.

**Prep:** 15 min · **Cook:** 35 min

### Equipment:

* Large heavy pot
* Wide frying pan
* Potato masher or wooden spoon

### Ingredients:

**For the stew:**

* 3 x 400 g tins black-eyed peas, drained and rinsed
* 4 tbsp (60 ml) red palm oil
* 2 large onions (about 400 g), finely chopped
* 3 garlic cloves, chopped
* 1 tbsp (10 g) fresh ginger, grated
* 400 g tin chopped tomatoes
* 2 tbsp (30 g) tomato purée
* 1/2 scotch bonnet pepper, deseeded and finely chopped
* 300 ml water
* 1 tsp (5 g) salt

**For the plantain:**

* 3 very ripe plantains (about 700 g), with mostly black skins
* 4 tbsp (60 ml) neutral oil
* Pinch of salt

### Instructions:

1. Heat the palm oil in a large pot over medium heat until it melts and shimmers. Add the onions and cook for 8 minutes, stirring, until soft and translucent but not browned.
2. Add the garlic and ginger and cook for 1 minute, until fragrant. Stir in the tomatoes, tomato purée and scotch bonnet and cook for 8 minutes, stirring often, until the sauce is thick and the oil separates and pools on top. Do not skip this step, as underdone tomato tastes sharp.
3. Add the black-eyed peas, water and salt. Bring to a simmer and cook for 15 minutes, until thick. Mash a handful of the peas against the side of the pot to thicken the sauce.
4. While the stew simmers, peel the plantains and cut them into 1.5 cm slices on the diagonal.
5. Heat the neutral oil in a wide frying pan over medium heat. Fry the plantain in 2 batches for 2–3 minutes per side, until deep golden brown and caramelised at the edges. Drain on kitchen paper and sprinkle with a pinch of salt.
6. Taste the stew and adjust the salt. Serve with the hot plantain alongside or on top.

### Tips:

* Use plantains with almost black skins. Yellow ones stay starchy and do not caramelise.
* Cook the tomato base until the oil visibly separates, to avoid a raw, sharp taste.
* Wash your hands after handling scotch bonnet.
* If the stew thickens too much, loosen it with a splash of hot water.
* Taste after 10 minutes of simmering. Tinned peas are already seasoned, so go carefully with the salt.

### To serve:

* With gari (a fermented cassava flour) sprinkled over the top, the traditional way
* With rice, or avocado slices on the side

### Make ahead and storage:

* The stew keeps for 4 days in the fridge and thickens as it sits; thin with water when reheating.
* Freeze the stew for up to 3 months. Fry the plantain fresh.

### Variations:

* Add a flaked fried or smoked fish, or a few pieces of fried tilapia, to the stew for the classic Ghanaian pairing.
* Use 250 g dried black-eyed peas, soaked overnight and boiled for 40 minutes until tender, in place of the tins.
* Stir in a spoonful of ground dried shrimp or crayfish for depth.$t$, 4, 'red-red', 50, ARRAY['west-african']::text[], ARRAY['stews','beans-and-lentils','vegetarian','dinner']::text[]),
  (98, $t$Pelmeni$t$, $t$Small Russian dumplings of thin egg dough around spiced pork and beef, boiled and served with butter, sour cream and dill.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAI73DeU8peuJfDL3xgy1i9oMtWXpTIqvz7EOG', $t$Pelmeni are small, thin-skinned Russian dumplings filled with raw spiced pork and beef, which cooks inside the dough in the boiling water and leaves a little juice in each one. They are shaped by hand into tiny hats, boiled, and served with butter, sour cream and dill. They freeze beautifully, so a double batch is worth making. This makes about 70.

**Prep:** 50 min · **Cook:** 20 min · **Rest:** 30 min

### Equipment:

* Rolling pin
* 5 cm round cutter or small glass
* Large pan
* Slotted spoon
* Floured tray or baking sheet

### Ingredients:

**For the dough:**

* 300 g plain flour, plus extra for dusting
* 1 large egg
* 120 ml cold water
* 1/2 tsp (3 g) salt

**For the filling:**

* 250 g minced pork
* 150 g minced beef
* 1 small onion (about 100 g), finely grated
* 3 tbsp (45 ml) cold water
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper

**To serve:**

* 40 g butter, melted
* 150 g sour cream
* 2 tbsp chopped fresh dill

### Instructions:

1. Mix the flour and salt in a bowl, make a well, then add the egg and water. Mix to a shaggy dough, then knead on a work surface for 8–10 minutes, until firm, smooth and elastic. Wrap and rest for 30 minutes.
2. Meanwhile, mix the pork, beef, onion, water, salt and pepper in a bowl and beat with your hand for 2 minutes, until sticky and well combined. The water makes the filling juicy. Cover and keep it in the fridge.
3. Cut the dough into 4 pieces and keep 3 wrapped. Roll one out on a floured surface to 1.5 mm thick. Cut out 5 cm circles with the cutter, then gather and re-roll the offcuts once.
4. Put 1 level teaspoon of filling in the middle of each circle. Fold over into a half-moon and pinch the edge firmly shut, with no air trapped. Pull the two corners together around your finger, overlap and pinch them to make a little hat.
5. Place the finished pelmeni on a floured tray, not touching. Repeat with the remaining dough and filling.
6. Bring a large pan of water to the boil with 1 tbsp of salt. Add a third of the pelmeni, stir once and reduce to a gentle simmer. When they float, cook for 5–6 minutes more; frozen ones take 8–10 minutes. The filling must reach 71°C, so cut one open to check.
7. Lift out with a slotted spoon, drain well, and toss with the melted butter. Repeat with the remaining batches, keeping the cooked ones covered and warm.
8. Serve hot with sour cream and dill.

### Tips:

* Keep the dough you are not using wrapped, so it does not dry out and crack when you pinch it.
* Keep the filling cold so the fat does not smear.
* A small amount of flour on the circles' edges stops them from sealing, so wipe it away before pinching.
* Do not crowd the pan, or the pelmeni stick together.

### Make ahead and storage:

* To freeze, spread raw pelmeni on a floured tray in the freezer for 1 hour until hard, then bag them for up to 3 months. Cook straight from frozen.
* Leftover cooked pelmeni are good fried in butter the next day.

### To serve:

* With vinegar, mustard or black pepper on the side
* In chicken broth, the way many Russian families eat them$t$, 4, 'pelmeni', 100, ARRAY['russian']::text[], ARRAY['dumplings','mince','dinner']::text[]),
  (99, $t$Syrniki$t$, $t$Russian curd cheese fritters, golden outside and soft inside, served with sour cream and jam for breakfast.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGACq5pZQOax2SH6QwKf3oNjuMVZlkr0UELviTp', $t$Syrniki are Russian curd cheese fritters, golden and slightly crisp outside and soft and creamy inside, and a favourite breakfast with sour cream and jam. They are made from tvorog, a dry, crumbly curd cheese, held together with an egg and only a little flour. The cheese must be dry, or the mixture will be too wet to shape. Quark drained in a sieve works if you cannot find tvorog. This makes 12.

**Prep:** 15 min · **Cook:** 15 min

### Equipment:

* Fine sieve
* Large non-stick frying pan
* Fish slice or spatula

### Ingredients:

* 500 g tvorog or full-fat quark, well drained
* 1 large egg
* 2 tbsp (25 g) caster sugar
* 1/4 tsp salt
* 1/2 tsp (2.5 ml) vanilla extract
* 4 tbsp (40 g) plain flour, plus 30 g for coating
* 3 tbsp (45 ml) neutral oil, for frying
* 150 g sour cream, to serve
* 100 g raspberry or cherry jam, to serve

### Instructions:

1. Press the cheese through a sieve into a bowl to break up any lumps. If it looks wet, wrap it in a clean cloth and squeeze out the liquid.
2. Stir in the egg, sugar, salt, vanilla and 40 g flour until you have a soft, thick dough that holds together but is still slightly tacky.
3. Spread the remaining 30 g flour on a plate. With floured hands, divide the mixture into 12 portions. Shape each into a patty about 6 cm across and 2 cm thick, and coat both sides lightly in flour, tapping off the excess.
4. Heat half the oil in a large non-stick frying pan over medium-low heat for 1 minute.
5. Fry half the syrniki for 3–4 minutes per side, until deep golden brown and a gentle press on the top feels springy. Do not turn them until they are browned and release easily.
6. Drain on kitchen paper. Wipe out the pan, add the remaining oil and repeat with the rest.
7. Serve warm with the sour cream and jam.

### Tips:

* Keep the heat moderate. High heat browns the outside before the middle sets.
* Do not add more flour than needed, because more flour makes them heavy.
* If the first patty collapses in the pan, the mixture is too wet. Add 1 tbsp more flour.
* A handful of raisins or the zest of half a lemon in the mixture works well.
* Test one patty first. If it spreads in the pan, chill the mixture for 15 minutes and add 1 tbsp more flour.
* Choose tvorog that is crumbly and dry, with little whey. Wet quark needs 1–2 tbsp more flour and gives denser syrniki.
* Shape with damp hands if the mixture sticks, but flour only the outside of the patties.
* Cook them in the middle of the pan, and turn once only, with a wide spatula, to keep the shape.

### Variations:

* Replace the vanilla with a pinch of cinnamon and serve with sliced banana.
* Serve with honey, condensed milk, or stewed berries instead of jam.

### Make ahead and storage:

* Shape the patties and keep them, uncooked, in the fridge for up to 6 hours.
* Cooked syrniki keep for 2 days in the fridge and reheat in a dry pan for 2 minutes per side.

### To serve:

* Warm, with cold sour cream and jam on the side, so each bite has both.
* With fresh berries and a drizzle of honey for a lighter breakfast.
* With a hot cup of black tea, the traditional Russian pairing.
* With a sprinkle of icing sugar and a few fresh berries.$t$, 4, 'syrniki', 30, ARRAY['russian']::text[], ARRAY['pancakes','breakfast','vegetarian']::text[]),
  (100, $t$Solyanka$t$, $t$A sour, salty Russian soup of mixed smoked meats and sausage, pickled cucumbers, olives and capers, finished with lemon and sour cream.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAuR4jHCiLFnEQ5m8WlN9OXHKoTAp0gPuGweBr', $t$Solyanka is a thick, sour and salty Russian soup built on contrast: smoked sausage and cooked meats, sharp pickled cucumbers and their brine, olives, capers, and a squeeze of lemon at the end. It comes together quickly in one pot and is traditionally served with a spoonful of sour cream. Because the sausage, olives and pickles are all salty, taste before adding any salt.

**Prep:** 15 min · **Cook:** 30 min

### Equipment:

* Large saucepan or pot (3 litre)
* Wooden spoon

### Ingredients:

* 1 tbsp (15 ml) neutral oil
* 1 large onion (about 200 g), finely chopped
* 2 tbsp (30 g) tomato purée
* 1.2 litres beef stock
* 200 g smoked sausage, cut into 5 mm slices
* 150 g cooked ham, cut into strips
* 150 g cooked beef, cut into strips
* 2 pickled cucumbers (about 150 g), diced
* 100 ml pickling brine from the jar
* 80 g pitted green olives, halved
* 1 tbsp (10 g) capers, drained
* 1 bay leaf
* 4 tbsp (60 g) sour cream, to serve
* 4 lemon slices, to serve
* 2 tbsp chopped fresh dill, to serve

### Instructions:

1. Prepare all the meat, pickles and olives before you start. Heat the oil in a large pan over medium heat. Cook the onion for 5 minutes, stirring, until soft and translucent.
2. Add the tomato purée and cook for 2 minutes, stirring, until it darkens and smells sweet.
3. Add the sausage and cook for 3 minutes, until the slices start to colour and release their fat into the pan.
4. Pour in the stock, add the bay leaf and bring to the boil. Reduce the heat and simmer for 10 minutes, so the stock takes on the smoky flavour.
5. Add the ham, beef, cucumbers, brine, olives and capers. Simmer gently for 10 minutes, until everything is hot and the flavours have mingled.
6. Taste. Add more brine if you want it more sour, or a little water if it is too salty or sharp. Salt is rarely needed. Remove the bay leaf.
7. Ladle into bowls and top each with a spoonful of sour cream, a lemon slice and a sprinkling of dill. Squeeze the lemon in at the table.

### Tips:

* Use whatever smoked and cooked meats you have, up to about 500 g in total. Frankfurters, kabanos and leftover roast pork are all good.
* Add the lemon at the table. It turns bitter if simmered in the soup.
* Rinse the capers if they are packed in salt rather than brine.
* If the soup tastes flat, it needs more brine, not salt.
* Cut the meat into bite-size strips so that every spoonful has a mix of flavours.
* Use a good beef stock. A weak stock gives a thin, salty soup.
* Skim any foam from the surface during the first simmer, for a clearer broth.

### Variations:

* Add 1 diced potato with the stock for a heartier soup, and simmer for 15 minutes.
* Use fish stock and smoked fish for a fish solyanka.

### Make ahead and storage:

* The soup tastes better the next day. It keeps for 3 days in the fridge.
* Reheat gently, and add the sour cream, lemon and dill only when serving.

### To serve:

* With slices of dark rye bread or black bread and butter.
* With a cold glass of kvass or a dry white wine.
* With extra sour cream and a few more olives at the table.
* Sprinkle with a little extra dill and a few olive halves for colour.$t$, 4, 'solyanka', 45, ARRAY['russian']::text[], ARRAY['soups','sausages']::text[]),
  (101, $t$Olivier Salad$t$, $t$Russian potato salad with diced ham, eggs, pickled cucumber, peas and carrot in mayonnaise, the usual centrepiece of a New Year table.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAaWQFMfSJM6NWLh8O0pKRzAoe7ilUEjTwIyC3', $t$Olivier is the Russian potato salad that sits at the centre of every New Year table: tiny, even cubes of potato, carrot, egg, ham and pickled cucumber, bound with mayonnaise and sweet peas. The neater the cutting, the better it looks and eats. The vegetables are boiled in their skins so they stay firm, and everything must be cold before it meets the mayonnaise.

**Prep:** 20 min · **Cook:** 25 min · **Rest:** 60 min

### Equipment:

* Large saucepan
* Sharp knife and board
* Large mixing bowl

### Ingredients:

* 400 g waxy potatoes, unpeeled
* 2 carrots (about 150 g), unpeeled
* 4 large eggs
* 200 g cooked ham, finely diced
* 150 g pickled cucumbers, finely diced
* 150 g tinned or frozen peas, drained or thawed
* 3 spring onions, thinly sliced
* 150 g mayonnaise
* 1/2 tsp (3 g) salt
* 1/4 tsp ground black pepper
* 1 tbsp chopped fresh dill

### Instructions:

1. Scrub the potatoes and carrots and put them in a pan of cold salted water. Bring to the boil, then simmer for 20–25 minutes, until a knife slides in easily. The carrots may be ready sooner, so lift them out when tender.
2. Meanwhile, lower the eggs into a separate pan of boiling water and cook for 10 minutes, until hard-boiled. Cool them in a bowl of cold water for 5 minutes.
3. Drain the potatoes and carrots and cool them, then chill in the fridge for at least 30 minutes. Cold vegetables are firmer and cut much more cleanly.
4. Peel the potatoes, carrots and eggs. Cut the potatoes and carrots into 7 mm dice, and chop the eggs to the same size.
5. Pat the diced cucumbers dry on kitchen paper. Put the potatoes, carrots, eggs, ham, cucumbers, peas and spring onions in a large bowl.
6. Add the mayonnaise, salt, pepper and dill and fold gently with a spatula, just until coated, so the potato stays in neat cubes.
7. Cover and chill for at least 30 minutes before serving, then taste and adjust the salt.

### Tips:

* Cook vegetables in their skins so they do not take up water and turn mushy.
* Pat the pickled cucumber dry, or the salad turns watery as it sits.
* The mayonnaise should just coat the pieces. Add a spoonful more only if it looks dry after chilling.
* Cut everything to the same size, as this is half the charm of the dish.
* Peel the carrots after cooking: the skins slip off easily and the carrots keep more of their sweetness.
* Taste before the final chill and correct the seasoning with a little more salt or a spoonful of pickle brine. Cold food needs more seasoning than warm.
* For a lighter salad, replace a third of the mayonnaise with sour cream or Greek yoghurt.

### Variations:

* Replace the ham with boiled chicken breast, or doktorskaya sausage, a mild boiled sausage that is the classic choice.
* Add a diced tart apple for freshness, or replace half the mayonnaise with sour cream.

### Make ahead and storage:

* Keep covered in the fridge and eat within 2 days. Do not freeze.
* Dress with the mayonnaise on the day you serve it for the best texture.

### To serve:

* Scoop into a bowl or shape in a ring mould on a platter, decorated with dill, a few peas and sliced egg.
* With dark rye bread and a plate of cured fish, as on a Russian New Year table.
* As a filling for sandwiches the next day.$t$, 6, 'olivier-salad', 105, ARRAY['russian']::text[], ARRAY['salads','sides']::text[]),
  (102, $t$Pirozhki$t$, $t$Soft baked Russian buns filled with cabbage and boiled egg, glazed and golden, for lunch or a snack.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAc6h1JK3uSeETZdKDskL6fROPcMnXUBYhA5mw', $t$Pirozhki are soft Russian buns with a savoury filling, eaten for lunch, as a snack or alongside soup. They can be fried or baked, and baking gives a lighter, less greasy result. This version has the classic cabbage and egg filling, which has to be cooked until dry so the dough stays soft, not soggy. It makes 12 buns.

**Prep:** 40 min · **Cook:** 35 min · **Rest:** 80 min

### Equipment:

* Large mixing bowl
* 2 baking trays
* Baking paper
* Wide frying pan
* Pastry brush

### Ingredients:

**For the dough:**

* 500 g plain flour, plus extra for dusting
* 7 g sachet fast-action dried yeast
* 50 g caster sugar
* 1 tsp (6 g) salt
* 250 ml warm milk (about 38°C)
* 1 large egg
* 60 g butter, melted and cooled slightly

**For the filling:**

* 2 tbsp (30 ml) neutral oil
* 1 onion (about 150 g), finely chopped
* 400 g white cabbage, finely shredded
* 3 large eggs, hard-boiled, peeled and chopped
* 1/2 tsp (3 g) salt
* 1/4 tsp ground black pepper
* 2 tbsp chopped fresh dill

**To finish:**

* 1 egg yolk beaten with 1 tbsp (15 ml) milk
* 10 g butter, melted, for brushing after baking

### Instructions:

1. Mix the flour, yeast, sugar and salt in a bowl. Add the milk, egg and melted butter and mix to a dough. Knead on a lightly floured surface for 10 minutes, until soft, smooth and slightly sticky. Cover and leave in a warm place for 1 hour, until doubled in size.
2. Meanwhile, put the eggs in boiling water for 10 minutes, cool in cold water, then peel and chop.
3. For the filling, heat the oil in a wide pan over medium heat and cook the onion for 5 minutes until soft. Add the cabbage, salt and pepper and cook for 15 minutes, stirring often, until very soft and all the liquid has evaporated. Cool completely, then stir in the chopped eggs and dill.
4. Heat the oven to 200°C (180°C fan) and line two trays with baking paper.
5. Knock the air out of the dough and divide it into 12 pieces of about 70 g. Flatten each into a 10 cm circle, thinner at the edges.
6. Put 2 tbsp of filling in the middle of each circle. Pull the edges up and pinch them together tightly in a seam, then place each bun seam-side down on the trays, 4 cm apart.
7. Cover loosely and leave for 20 minutes, until puffy. Brush with the yolk and milk glaze.
8. Bake for 18–20 minutes, swapping the trays halfway, until deep golden brown and hollow-sounding when tapped underneath. Brush with melted butter and cool slightly on a rack.

### Tips:

* Cool the filling fully before using, or it melts the dough and makes the buns hard to seal.
* Pinch the seam firmly, as any gap bursts open in the oven.
* The dough should be soft. If it feels stiff, add a tablespoon of milk.
* Brush the warm buns with melted butter for a softer crust.

### Variations:

* Rice and egg, or mashed potato and fried onion, are other classic fillings.
* Fry in 2 cm of oil at 170°C for 3 minutes per side for traditional fried pirozhki.

### Make ahead and storage:

* Freeze baked buns for up to 3 months. Reheat from frozen at 180°C (160°C fan) for 12 minutes.
* They keep for 2 days at room temperature in an airtight container.$t$, 6, 'pirozhki', 155, ARRAY['russian']::text[], ARRAY['pies','bread','snacks','vegetarian']::text[]),
  (103, $t$Palacsinta$t$, $t$Thin Hungarian pancakes rolled with apricot jam or ground walnuts and dusted with icing sugar.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA20TcjGmRJK9bzYnjuTyHxXfW438cUkCwiDpv', $t$Hungarian palacsinta are thin, tender and slightly stretchy, closer to French crêpes than to thick American pancakes. A splash of sparkling water in the batter lightens them, and a rest lets the flour hydrate so they stay supple. They are filled with apricot jam or sweet ground walnuts, rolled or folded, and dusted with icing sugar. This makes about 14.

**Prep:** 10 min · **Cook:** 20 min · **Rest:** 30 min

### Equipment:

* 22 cm non-stick frying pan
* Large bowl and whisk
* Ladle or 60 ml measuring cup
* Pastry brush
* Flat plate for stacking

### Ingredients:

**For the pancakes:**

* 250 g plain flour
* 2 large eggs
* 500 ml whole milk
* 100 ml sparkling water
* 1 tbsp (12 g) caster sugar
* 1/4 tsp salt
* 2 tbsp (30 ml) neutral oil, plus extra for the pan

**For the filling:**

* 150 g apricot jam
* 100 g ground walnuts mixed with 50 g caster sugar (optional, for the walnut version)

**To serve:**

* 2 tbsp icing sugar

### Instructions:

1. Whisk the flour, sugar and salt in a large bowl. Add the eggs and half the milk and whisk until completely smooth, with no lumps of flour.
2. Whisk in the rest of the milk, the sparkling water and the oil. The batter should be thin, like single cream. Rest at room temperature for 30 minutes.
3. Heat the frying pan over medium heat for 2 minutes. Brush lightly with oil.
4. Stir the batter, then pour in about 60 ml and tilt the pan quickly so it coats the base in a thin layer. Cook for 1 minute, until the surface looks set, the edge is golden and starts to lift.
5. Flip with a spatula, or by hand, and cook for 30 seconds on the second side. Slide onto a plate.
6. Repeat with the remaining batter, brushing the pan with oil only when pancakes begin to stick, and stacking them as you go. Keep the stack covered with a tea towel. You should get about 14.
7. Warm the jam in a small pan for 1 minute so it spreads easily. Spread each pancake with a thin layer of jam, or sprinkle with the walnut and sugar mix.
8. Roll up or fold into quarters. Dust with icing sugar and serve warm.

### Tips:

* The first pancake is a test. If it is too thick, thin the batter with a spoonful of milk; if it tears, lower the heat a little.
* Stacked pancakes keep in a covered dish in an oven at 100°C (80°C fan).
* Warm the jam so it spreads without tearing the pancakes.
* Do not overfill. A thin layer of jam goes a long way.
* Measure the batter into the pan with a ladle for pancakes of an even size.
* If the batter thickens as it stands, whisk in 2 tbsp of milk.

### Variations:

* Fill with sweetened quark and raisins, or with chocolate and hazelnut spread.
* Serve Hortobágyi-style with savoury meat filling by omitting the sugar from the batter.

### Make ahead and storage:

* The batter keeps in the fridge for 24 hours. Stir well and thin with a splash of milk.
* Unfilled pancakes keep for 2 days in the fridge, or 2 months in the freezer with baking paper between them.

### To serve:

* Warm, dusted with icing sugar, with a spoonful of apricot jam on the plate.
* With a dollop of whipped cream or sweetened quark and a squeeze of lemon.
* Rolled with walnuts and finished with a drizzle of chocolate sauce, as in Gundel-style palacsinta.$t$, 4, 'palacsinta', 60, ARRAY['hungarian']::text[], ARRAY['pancakes','desserts','vegetarian']::text[]),
  (104, $t$Lecsó$t$, $t$Hungarian stew of peppers, tomatoes and onions with paprika and smoked sausage, served with fresh bread.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjJN4G0bCMkIGATz6aB7yRwcsp9XHvtgVCQZx', $t$Lecsó is a Hungarian summer stew of peppers, tomatoes and onions, cooked down until soft and sweet, with smoked sausage for depth. It is best when peppers and tomatoes are in season. Traditionally the pale yellow Hungarian wax peppers are used, but ordinary yellow or green peppers also work. Paprika goes in off the heat, because it turns bitter if it scorches.

**Prep:** 12 min · **Cook:** 38 min

### Equipment:

* Wide, heavy pan or sauté pan with a lid
* Wooden spoon

### Ingredients:

* 2 tbsp (30 ml) sunflower oil
* 2 onions (about 300 g), sliced
* 600 g yellow or green peppers, cored and cut into 2 cm strips
* 500 g ripe tomatoes, chopped
* 200 g smoked sausage, sliced 5 mm thick
* 1 tbsp (7 g) sweet paprika
* 1 tsp (6 g) salt
* 1 pinch sugar
* 4 slices fresh bread, to serve

### Instructions:

1. Heat the oil in a wide pan over medium heat. Cook the onions for 8 minutes, stirring, until soft and translucent without browning.
2. Take the pan off the heat. Stir in the paprika for 10 seconds, so that it blooms in the residual heat without burning, then add the peppers and return the pan to the heat.
3. Cook the peppers for 10 minutes, stirring now and then, until they begin to soften and become glossy.
4. Add the tomatoes, salt and sugar. Cover and simmer over medium-low heat for 15 minutes, until the peppers are very soft and the tomatoes have released their juice into a loose sauce.
5. Stir in the sausage and cook uncovered for 5 minutes, until the sausage is hot through and the sauce has thickened a little but is still juicy.
6. Taste for salt and sweetness. Add a pinch more sugar if the tomatoes are sharp. Serve hot with the bread.

### Tips:

* Peel the tomatoes if you like: score a cross in the base, pour boiling water over them for 30 seconds, then slip off the skins.
* Do not let the paprika touch hot oil for long. Scorched paprika is bitter.
* The peppers should be soft but not mushy. Check after 12 minutes of covered cooking if your strips are thin.
* Cut the peppers evenly so they cook at the same rate.
* Choose ripe, flavourful tomatoes. In winter, replace them with a 400 g tin of tomatoes.
* Do not stir too often once the peppers are soft, as they break up.
* Use the best oil you have, since sunflower oil is the traditional choice and its mild flavour lets the peppers speak.
* If the stew looks watery at the end, simmer it uncovered for 5 minutes more, until a spoon drawn through leaves a trail.
* Do not cover the pan for the whole cooking time, or the sauce stays thin.

### Variations:

* Stir in 3 lightly beaten eggs at the end for a more filling dish. Cook for 2 minutes, stirring gently, until just set.
* Leave out the sausage for a vegetarian version, and serve with rice or boiled potatoes.
* Add a chopped fresh chilli with the peppers for heat.

### Make ahead and storage:

* It keeps for 4 days in the fridge and reheats well.
* Freeze, without the eggs, for up to 3 months.

### To serve:

* With crusty bread, as a light supper or breakfast.
* With rice or boiled potatoes as a side dish, or as a sauce for grilled meat.
* With a spoonful of sour cream on top and fresh bread.$t$, 4, 'lecso', 50, ARRAY['hungarian']::text[], ARRAY['stews','sausages','dinner']::text[]),
  (105, $t$Halászlé$t$, $t$Hungarian fisherman's soup of carp and onions in a deep red paprika broth, made hot or mild to taste.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAgnhq9BDzf4yTAkiEL8WHQZ0mRvjDcoM5J3dS', $t$Halászlé is the Hungarian fisherman's soup, a bright red broth of onion and sweet paprika with pieces of freshwater fish. The onions are boiled down to make the base, the head and trimmings add body, and the fish steaks poach in the end so they stay whole. Carp is traditional, and some versions mix in catfish or pike. Ask the fishmonger to scale, gut and cut the fish into steaks, and to keep the head.

**Prep:** 15 min · **Cook:** 45 min

### Equipment:

* Wide pot (28 cm) with a lid
* Fine sieve or slotted spoon
* Deep bowls

### Ingredients:

* 1.2 kg carp or other freshwater fish, cut into steaks, with the head and trimmings kept
* 3 onions (about 400 g), roughly chopped
* 1.2 litres water
* 1 green pepper (about 150 g), sliced
* 1 large tomato (about 150 g), chopped
* 2 1/2 tbsp (20 g) sweet paprika
* 1 tsp hot paprika, or 1 small hot chilli, chopped (optional)
* 2 tsp (10 g) salt

### Instructions:

1. Rinse the fish pieces and the head under cold water and pat dry. Put the onions, water, green pepper, tomato and salt in a wide pot, bring to the boil and cook for 20 minutes, until the onions are very soft and falling apart.
2. Add the fish head and any trimmings and simmer for 10 minutes. Lift them out with a slotted spoon and let cool slightly. Pull off any meat from the head and discard the bones.
3. Strain the broth through a sieve if you want a smooth base, pressing the vegetables through, then return it to the pot. Otherwise leave the onions in.
4. Stir in both paprikas and the picked meat. Bring back to a gentle simmer.
5. Slide in the fish steaks, so they sit in a single layer if possible, and bring back to a very gentle simmer. Cook for 12–15 minutes, until the flesh is opaque and flakes easily. The thickest part should reach 63°C.
6. Do not stir, as the fish will break up. Instead, shake the pot gently now and then to keep the pieces from sticking.
7. Taste for salt and heat, then serve hot in deep bowls, with fish and broth in each.

### Tips:

* Warn guests about the small bones, as carp has many.
* Keep the broth below a rolling boil, or the fish falls apart and the soup turns cloudy.
* Stir the paprika in off a hard boil, so it does not turn bitter.
* Fresh bread and a spoonful of soured cream suit it well.
* Use the head, as it is where much of the flavour and gelatin comes from. Ask the fishmonger to remove the gills.
* Strain the broth if you prefer a smoother soup, pressing the onions through the sieve to extract their flavour.
* If you cannot find carp, use a mix of firm freshwater fish and, as a last resort, cod or hake, poached for 8–10 minutes.

### Variations:

* Serve with pasta, cooked separately and added to the bowl, as in the Szeged style.
* Use pike-perch or catfish, with roe if available, for a richer broth.

### Make ahead and storage:

* The broth can be made up to 2 days ahead and chilled. Poach the fish fresh.
* Leftover soup keeps for 1 day in the fridge. Reheat gently without boiling.

### To serve:

* In deep bowls, with a little hot paprika paste on the side for those who like heat.
* With thick slices of fresh white bread to soak up the broth.
* With a glass of dry Hungarian white wine, such as Olaszrizling.$t$, 4, 'halaszle', 60, ARRAY['hungarian']::text[], ARRAY['soups','seafood','dinner']::text[]),
  (106, $t$Dobos Torte$t$, $t$Hungarian cake of six thin sponge layers filled with chocolate buttercream and topped with a hard caramel glaze.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA4WrtkgNld8b2s6FEMghL0r73JVBvZW9UIHcR', $t$The Dobos torte was first shown in Budapest in 1885, and its glossy caramel top is what sets it apart: six thin sponge layers sandwiched with chocolate buttercream under a crisp, shattering sheet of amber caramel. The layers are baked one or two at a time, so allow an afternoon. This makes a 20 cm cake for 10.

**Prep:** 60 min · **Cook:** 40 min · **Rest:** 170 min

### Equipment:

* Electric whisk or stand mixer
* 2 large baking sheets
* Baking paper
* Offset spatula
* Heavy saucepan for the caramel
* Thermometer
* 20 cm plate or cake board

### Ingredients:

**For the sponge:**

* 6 large eggs, separated, at room temperature
* 150 g caster sugar
* 150 g plain flour, sifted
* 1 tsp (5 ml) vanilla extract
* 1 pinch salt

**For the chocolate buttercream:**

* 4 egg yolks
* 100 g caster sugar
* 100 ml whole milk
* 200 g dark chocolate (70%), melted and cooled
* 250 g unsalted butter, very soft

**For the caramel top:**

* 150 g caster sugar
* 1 tsp (5 ml) lemon juice
* 1 tsp (5 ml) neutral oil, for the knife

### Instructions:

1. Draw six 20 cm circles on sheets of baking paper, using a plate as a guide, and turn the paper over so the pencil is underneath. Heat the oven to 200°C (180°C fan).
2. Beat the yolks with half the sugar and the vanilla for 5 minutes, until pale and thick. In a clean bowl, whisk the whites with the salt to soft peaks, then add the rest of the sugar gradually and whisk to stiff, glossy peaks. Fold a third of the whites into the yolks, then the flour, then the remaining whites, keeping as much air as you can.
3. Spread a sixth of the batter thinly and evenly inside each circle. Bake one or two layers at a time on the middle shelf for 5–6 minutes, until pale gold and springy. Slide the paper onto a wire rack, peel off the layer when cool, and repeat with the rest.
4. For the buttercream, whisk the yolks and sugar in a heavy pan, add the milk and stir over low heat for 6–8 minutes, until it coats the back of a spoon and reaches 82°C. Do not let it boil. Strain into a bowl and cool for 20 minutes to room temperature, then beat in the chocolate.
5. Beat in the butter one spoonful at a time, until the buttercream is thick, smooth and fluffy.
6. Choose the neatest sponge layer for the top and set it aside. Sandwich the other five layers with buttercream, then coat the top and sides of the stack with the rest. Chill the stack for 30 minutes.
7. For the caramel, put the sugar and lemon juice in a clean heavy pan over medium heat. Do not stir, but swirl occasionally, for 5–7 minutes, until it turns a deep amber. Pour it at once over the reserved layer lying on baking paper, spread it quickly with an oiled knife, and mark 10 portions with a lightly oiled knife before it sets.
8. Once the caramel has hardened, set the top layer on the cake. Chill for at least 2 hours before slicing.

### Tips:

* Wet the knife in hot water before cutting, to slice the caramel cleanly.
* Work quickly with the caramel, as it hardens in about 1 minute.
* Spread the batter thinly and evenly, as thick spots bake unevenly.
* If the buttercream looks curdled, warm the bowl briefly over hot water and beat again.

### Make ahead and storage:

* The unfinished stack keeps for 2 days in the fridge, but add the caramel on the day.
* Keep the cake in the fridge and eat within 4 days. Take it out 30 minutes before serving.$t$, 10, 'dobos-torte', 270, ARRAY['hungarian']::text[], ARRAY['cakes','desserts','vegetarian']::text[]),
  (107, $t$Körözött$t$, $t$A Hungarian paprika-spiced curd cheese spread with butter, onion and caraway, eaten on rye bread.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAOKGgFx2g6xYLQNuXPicv3s4hOZrfotUmBHTM', $t$Körözött is an everyday Hungarian cheese spread, orange from paprika and sharp from raw onion and caraway. It is traditionally made with soft sheep's milk cheese, but quark gives a milder, easier version. It is spread thickly on rye bread, with sliced pepper and radishes, and keeps well in the fridge. Chilling lets the flavours blend and the spread firm up.

**Prep:** 15 min · **Rest:** 60 min

### Equipment:

* Medium bowl
* Fork or wooden spoon
* Small bowl for the onion

### Ingredients:

* 250 g quark or soft sheep's cheese
* 100 g soft unsalted butter
* 1 small onion (about 80 g), very finely chopped
* 1 tbsp (7 g) sweet paprika
* 1 tsp caraway seeds, lightly crushed
* 1 tsp (5 g) Dijon mustard
* 1/2 tsp (3 g) salt
* 4 slices rye bread, to serve
* 1 red pepper (about 150 g), sliced, to serve
* 4 radishes, sliced, to serve

### Instructions:

1. Put the chopped onion in a small bowl of cold water for 5 minutes, then drain well and pat dry. This softens its raw bite.
2. Take the butter out of the fridge in advance so it is very soft. Mash the quark and butter together in a bowl with a fork for 2–3 minutes, until completely smooth and evenly combined.
3. Stir in the onion, paprika, caraway, mustard and salt until the spread is a uniform pale orange.
4. Taste and adjust the seasoning. Go gently with the salt, as sheep's cheese is already salty.
5. Cover and chill for at least 1 hour, so the flavours blend and the spread firms up.
6. Spread thickly on the rye bread, and serve with the sliced pepper and radishes on the side.

### Tips:

* Use full-fat quark. Low-fat quark makes the spread thin and watery.
* Crush the caraway only lightly, or its flavour dominates.
* Press the quark in a sieve for 10 minutes if it looks wet.
* Use mild sweet paprika. Hot paprika makes the spread fiery.
* Mash the butter in first, so the spread is smooth, and then add the quark.
* Use a good rye bread with a firm crumb, so that the spread sits well on top.
* Taste after 1 hour in the fridge, because the onion and paprika flavours develop and the salt may need adjusting.
* Serve it at cool room temperature, not straight from the fridge, for the best flavour and spreadable texture.
* Keep the spread at least 1 hour in the fridge, but let it come to room temperature for 10 minutes before spreading.

### Variations:

* Add a spoonful of capers, chopped chives or a few chopped anchovies.
* Stir in 1 tsp of hot paprika paste (Erős Pista) for heat.
* Add 1 tsp of finely chopped fresh chives, or 1 grated garlic clove, for a sharper spread.
* Replace half the butter with cream cheese for a milder, creamier result.
* Pack into a small bowl and top with a sprinkle of paprika and a few caraway seeds.

### Make ahead and storage:

* It keeps for 4 days in the fridge in a covered container. Stir before serving.
* Do not freeze, as the texture turns grainy.

### To serve:

* On rye bread, as a starter or light supper
* With a cold beer and radishes
* On toasted rye or on thick slices of fresh bread, with sliced radishes and pepper strips.
* With boiled eggs and fresh tomatoes for a light supper.$t$, 6, 'korozott', 75, ARRAY['hungarian']::text[], ARRAY['dips-and-sauces','appetisers','vegetarian']::text[]),
  (108, $t$Currywurst$t$, $t$Berlin street food: grilled sausage sliced and covered in a spiced tomato and curry sauce, with chips.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGACqy5CjRax2SH6QwKf3oNjuMVZlkr0UELviTp', $t$Currywurst is sliced sausage under a warm, sweet-sour tomato sauce spiced with curry powder, sold from kiosks across Germany and loved in Berlin and the Ruhr. The sauce comes together in 20 minutes, keeps for a week and is the part worth getting right: simmer it until thick and glossy, and use a mild curry powder. It is served with chips.

**Prep:** 10 min · **Cook:** 25 min

### Equipment:

* Medium saucepan
* Large frying pan
* Baking tray
* Stick blender (optional)

### Ingredients:

**For the sauce:**

* 1 tbsp (15 ml) neutral oil
* 1 small onion (about 100 g), finely chopped
* 1 garlic clove, crushed
* 2 tbsp (30 g) tomato purée
* 200 ml passata
* 100 ml water
* 1 tbsp (15 ml) white wine vinegar
* 1 tbsp (15 g) soft brown sugar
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

1. Heat the oven to 220°C (200°C fan) and bake the chips on a tray, following the pack instructions, which are usually 20–25 minutes.
2. Heat the sauce oil in a saucepan over medium heat. Cook the onion for 5 minutes, until soft and translucent. Add the garlic and tomato purée and cook for 1 minute, stirring, until the purée darkens.
3. Stir in the passata, water, vinegar, sugar, curry powder, paprika, Worcestershire sauce and salt. Bring to the boil, then simmer over low heat for 15 minutes, stirring now and then, until thick and glossy. Blend until smooth with a stick blender if you like.
4. Meanwhile, heat the sausage oil in a frying pan over medium heat. Fry the sausages for 12–15 minutes, turning regularly, until evenly browned and the centre reaches 71°C.
5. Taste the sauce and adjust, adding sugar if too sharp or a splash of vinegar if too sweet.
6. Cut the sausages into 2 cm slices and pile onto plates with the chips.
7. Spoon the hot sauce over the sausages and dust with curry powder.

### Tips:

* Use a smooth, mild curry powder. Strong blends overwhelm the sauce.
* Add a little water if the sauce thickens too much as it sits.
* Brown the sausages slowly, as high heat splits the skins before the centre cooks.
* Serve with a bread roll to mop up the sauce.
* Prick the sausages once or twice with a fork before frying to stop the skins splitting.
* Taste the sauce hot and adjust the balance: more sugar if it is sharp, more vinegar if it is sweet, more curry powder if it is flat.
* Use a good quality bratwurst or Bockwurst, since the sausage is half of the dish.

### Variations:

* Add a pinch of cayenne for a hot version, or use a vegetarian sausage.
* Serve with mayonnaise on the chips, as is common in Germany.

### Make ahead and storage:

* The sauce keeps in the fridge for 1 week and freezes for 3 months. Reheat gently with a splash of water.

### To serve:

* With chips and a dollop of mayonnaise, as sold at kiosks in Berlin.
* With a crusty bread roll (Brötchen) to mop up the sauce.
* With a cold lager or a glass of Berliner Weisse.$t$, 4, 'currywurst', 35, ARRAY['german']::text[], ARRAY['sausages','snacks','dinner']::text[]),
  (109, $t$Flammkuchen$t$, $t$Thin crisp Alsatian flatbread topped with crème fraîche, onion and smoked bacon, baked in a very hot oven.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA23JTkrRJK9bzYnjuTyHxXfW438cUkCwiDpvV', $t$Flammkuchen, or tarte flambée, comes from the Alsace and Baden border region. A yeast-free dough is rolled as thin as a cracker, spread with crème fraîche, and topped with onion and smoky bacon. It bakes in under 10 minutes in a very hot oven, which gives blistered edges and a crisp base. Preheating the trays is the key to the crunch.

**Prep:** 15 min · **Cook:** 10 min · **Rest:** 20 min

### Equipment:

* 2 baking trays
* Baking paper
* Rolling pin
* Pizza wheel

### Ingredients:

**For the dough:**

* 250 g plain flour, plus extra for dusting
* 1/2 tsp (3 g) salt
* 120 ml lukewarm water
* 2 tbsp (30 ml) olive oil

**For the topping:**

* 200 g crème fraîche
* 1 pinch grated nutmeg
* 1/4 tsp (1.5 g) salt
* 1/4 tsp ground black pepper
* 1 large onion (about 150 g), very thinly sliced
* 150 g smoked bacon lardons

### Instructions:

1. Mix the flour and salt in a bowl. Add the water and olive oil and mix to a dough, then knead on a lightly floured surface for 3 minutes, until smooth and elastic. Cover and rest for 20 minutes.
2. Meanwhile, heat the oven to its highest setting, at least 240°C (220°C fan), with two baking trays inside, upside down, for at least 20 minutes.
3. Stir the crème fraîche with the nutmeg, salt and pepper.
4. Halve the dough. Roll each half on a sheet of baking paper into a very thin rectangle, about 30 x 20 cm and 1–2 mm thick, dusting with flour as you go. The dough should be nearly translucent in places.
5. Spread the crème fraîche over each rectangle, leaving a 1 cm border. Scatter with the onion and lardons.
6. Slide the baking paper with the first flammkuchen onto a hot tray, using a board or peel to help, and bake on the top shelf for 8–10 minutes, until the edges are blistered and golden and the bacon is crisp. Repeat with the second.
7. Slide onto a board, cut with a pizza wheel and eat at once.

### Tips:

* Roll as thin as you can. Thick dough turns bready instead of crisp.
* Keep the topping light, because too much crème fraîche makes the base soggy.
* The lardons do not need pre-cooking, as they crisp in the oven.
* If the oven has a pizza setting, use it.
* Do not overload the topping. Thin layers of onion and bacon crisp much faster.
* Use a thin metal baking tray, turned upside down, rather than a thick tin, as it heats faster.
* If the dough springs back as you roll it, rest it for 5 minutes and try again.

### Variations:

* For a vegetarian version, replace the bacon with sliced mushrooms and thyme.
* Add grated Gruyère on top, or finish with a few torn sage leaves.
* For a sweet version, spread with crème fraîche and top with sliced apple, sugar and cinnamon.

### Make ahead and storage:

* Make the dough up to 1 day ahead. Wrap it and keep it in the fridge, then bring to room temperature before rolling.
* Flammkuchen is best eaten straight from the oven.

### To serve:

* Straight from the oven, cut into strips, with a green salad dressed with a sharp vinaigrette.
* With a glass of Alsace Riesling or Pinot Blanc, or a cold beer.
* Cut into small squares as a party snack.$t$, 4, 'flammkuchen', 45, ARRAY['german']::text[], ARRAY['pizza','dinner']::text[]),
  (110, $t$Vanillekipferl$t$, $t$Crumbly vanilla and almond crescent biscuits, rolled in vanilla sugar while still warm, a Christmas favourite in Germany and Austria.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAvizPH0cxQ5bLMZBVRxTcoiUzAKrSkJspy0q7', $t$Vanillekipferl are crescent-shaped Christmas biscuits from Austria and Germany, short, fragile and melting, with ground almonds in the dough and a coat of vanilla sugar. The dough is crumbly and must be kept cold, and the biscuits are rolled in sugar while still warm so that it sticks. This makes about 40, so enough to give away.

**Prep:** 35 min · **Cook:** 25 min · **Rest:** 60 min

### Equipment:

* 2 baking trays
* Baking paper
* Large mixing bowl
* Palette knife
* Wire rack

### Ingredients:

**For the dough:**

* 280 g plain flour
* 100 g ground almonds
* 70 g caster sugar
* 210 g cold unsalted butter, cubed
* 1 egg yolk
* 1 vanilla pod, seeds scraped, or 2 tsp (10 ml) vanilla extract
* 1 pinch salt

**For the coating:**

* 60 g icing sugar
* 1 tbsp (12 g) vanilla sugar

### Instructions:

1. Put the flour, almonds, sugar, vanilla seeds and salt in a bowl. Rub in the cold butter with your fingertips for 3–4 minutes, until the mixture looks like coarse crumbs.
2. Add the egg yolk and press the mixture together into a dough, handling it as little as possible, as warm hands melt the butter.
3. Shape into a flat disc, wrap and chill for 1 hour, until firm.
4. Heat the oven to 180°C (160°C fan) and line two trays with baking paper.
5. Pinch off hazelnut-sized pieces of dough, about 12 g each. Roll each into a 6 cm sausage, thinner at the ends, and bend into a crescent. Place 2 cm apart on the trays. If the dough softens, chill it for 15 minutes.
6. Bake for 10–12 minutes, swapping the trays halfway, until the edges are pale gold. The tops should stay pale.
7. Sift the icing sugar and vanilla sugar together in a shallow dish. Leave the biscuits on the trays for 3 minutes, then roll them gently in the sugar while still warm. Cool on a rack, then dust again.

### Tips:

* If the dough cracks as you roll it, warm a piece in your palm for a few seconds, or add 1 tsp of cold water.
* Do not overbake. Browned Kipferl lose their delicate flavour.
* They are fragile, so lift with a palette knife and handle gently.
* Make vanilla sugar by leaving a used vanilla pod in a jar of caster sugar for a week.
* Weigh each piece of dough for a more even bake. About 12 g gives 40 biscuits.
* Use cold butter straight from the fridge. Warm butter makes the biscuits spread and lose their shape.
* Chill the shaped crescents on the tray for 10 minutes before baking if the kitchen is warm, so that they keep their shape.
* Roll the warm biscuits in the sugar gently, in two stages, so they do not crack.
* Bake one tray at a time on the middle shelf if your oven has hot spots, turning the tray halfway.

### Variations:

* Replace the almonds with ground hazelnuts or walnuts.
* Dip the cooled ends in melted dark chocolate.
* Add the zest of half a lemon to the dough for a fresher note.
* Replace the vanilla sugar with icing sugar mixed with a pinch of cinnamon for a spiced version.

### Make ahead and storage:

* Keep in an airtight tin, layered with baking paper, for up to 3 weeks.
* The dough can be chilled for 2 days or frozen for 1 month.

### To serve:

* With coffee or hot chocolate, as part of a Christmas biscuit plate.
* Packed in a tin or paper bag as a gift, layered with baking paper.$t$, 12, 'vanillekipferl', 120, ARRAY['german']::text[], ARRAY['biscuits-and-cookies','desserts','vegetarian']::text[]),
  (111, $t$Rouladen$t$, $t$German beef rolls filled with mustard, bacon, onion and gherkin, then braised in red wine gravy until tender.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAhj0Guu6SatcgYn0VMDQwXqzsx39HjpZThd28', $t$Rouladen are thin slices of beef rolled around mustard, bacon, onion and gherkin, then browned and braised slowly until the meat is tender and the braising liquid turns into a rich gravy. It is a German Sunday classic, usually served with potatoes and red cabbage. Ask the butcher for four slices of topside cut 5 mm thick, each about 15 x 20 cm.

**Prep:** 25 min · **Cook:** 125 min

### Equipment:

* Ovenproof casserole with a lid
* Cocktail sticks or kitchen string
* Meat mallet or rolling pin
* Fine sieve

### Ingredients:

* 4 slices beef topside, 5 mm thick (about 600 g)
* 2 tbsp (30 g) Dijon mustard
* 8 thin rashers streaky bacon (about 80 g)
* 1 large onion (about 200 g), thinly sliced
* 4 small gherkins (about 100 g)
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 2 tbsp (30 ml) neutral oil
* 1 carrot (about 100 g), diced
* 1 tbsp (15 g) tomato purée
* 150 ml red wine
* 400 ml beef stock
* 800 g potatoes, peeled and boiled, to serve

### Instructions:

1. Heat the oven to 160°C (140°C fan). If the slices are uneven or thicker than 5 mm, lay them between sheets of baking paper and pound them gently until even.
2. Lay the beef flat and season with the salt and pepper. Spread each slice with mustard, then top with 2 bacon rashers, a quarter of the onion (saving the rest) and a gherkin laid along one short edge.
3. Roll up tightly from the short side, tucking in the edges as you go, and secure with cocktail sticks or tie with kitchen string.
4. Heat the oil in the casserole over medium-high heat. Brown the rolls for 6–8 minutes, turning, until deep golden on all sides. Remove to a plate.
5. Lower the heat to medium. Cook the carrot and the remaining onion for 5 minutes, until soft. Stir in the tomato purée and cook for 1 minute, then add the wine and boil for 2 minutes, scraping up the browned bits from the base.
6. Add the stock and return the rolls to the pot. Cover and braise in the oven for 1 hour 30 minutes, turning once halfway, until a knife slides through the meat with no resistance.
7. Boil the potatoes in salted water for about 20 minutes during the last half hour of braising, until tender, then drain.
8. Lift the rolls onto a plate and remove the sticks or string. Boil the sauce on the hob for 5 minutes to thicken, and strain it if you prefer it smooth. Taste for seasoning.
9. Serve the rolls with the sauce spooned over and the potatoes alongside.

### Tips:

* Roll tightly so that the filling stays inside while braising.
* Brown well. The colour on the rolls and on the pot base gives the gravy its depth.
* If the sauce is thin, reduce it for a few extra minutes. If it is too strong, add a splash of water.
* Red cabbage is the usual side dish.

### Make ahead and storage:

* Rouladen reheat well and taste better the next day. Keep in the sauce in the fridge for 3 days, or freeze for 3 months.
* Reheat gently in a covered pan for 15 minutes, until hot.

### To serve:

* With boiled or mashed potatoes, red cabbage and a spoonful of the sauce over everything.
* With spätzle and a green salad, or with dumplings (Klösse).
* With a glass of dry red wine, such as Spätburgunder.

### Variations:

* Use a filling of finely diced pickled cucumber and onions, with a few slices of smoked ham in place of the bacon.
* Add 1 tbsp of plain flour to the carrot and onion for a thicker gravy.$t$, 4, 'rouladen', 150, ARRAY['german']::text[], ARRAY['beef','dinner']::text[]),
  (112, $t$Adjarian Khachapuri$t$, $t$Georgian boat-shaped bread filled with melted cheese and finished with an egg yolk and butter, torn and dipped.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAis0ars8wko1JFR4LW6gfZM0mc5TPtVXAS7da', $t$This is the boat-shaped khachapuri from Adjara, on Georgia's Black Sea coast. A soft yeasted dough is shaped into a boat, filled with molten cheese, and finished with an egg yolk and butter in the middle. You tear the crust and dip it into the cheese, stirring the yolk and butter in as you go. Sulguni is the cheese used in Georgia; mozzarella and feta together give a similar salty, stretchy result. This makes 2 large boats.

**Prep:** 25 min · **Cook:** 25 min · **Rest:** 60 min

### Equipment:

* Large mixing bowl
* Baking tray, preheated
* Baking paper
* Rolling pin

### Ingredients:

**For the dough:**

* 350 g strong white bread flour, plus extra for dusting
* 7 g sachet fast-action dried yeast
* 1 tsp (5 g) caster sugar
* 1 tsp (6 g) salt
* 200 ml warm milk (about 38°C)
* 2 tbsp (30 ml) neutral oil, plus a little for the bowl

**For the filling:**

* 250 g grated low-moisture mozzarella
* 150 g feta, crumbled
* 2 egg yolks
* 30 g butter, cut into 2 pieces

### Instructions:

1. Mix the flour, yeast, sugar and salt in a bowl. Add the milk and oil and mix to a dough. Knead on a floured surface for 8–10 minutes, until soft, smooth and elastic. Put it in an oiled bowl, cover and leave in a warm place for 1 hour, until doubled in size.
2. Heat the oven to 230°C (210°C fan) with a baking tray on the middle shelf. Mix the mozzarella and feta in a bowl.
3. Halve the dough and roll each piece on a floured surface into an oval about 30 cm long and 20 cm wide.
4. Roll the long edges in toward the middle to make thick ropes, leaving a 6 cm open channel. Pinch the ends together firmly into points to make a boat shape, and press down the middle flat.
5. Slide each boat onto a sheet of baking paper. Fill the middle with half of the cheese, piling it high.
6. Lift the paper onto the hot tray and bake for 12–15 minutes, until the crust is deep golden and the cheese is melted and bubbling.
7. Take the tray out, make a well in the middle of each boat with a spoon, and drop in a yolk and half of the butter. Bake for 2 minutes more, until the white of the yolk is just beginning to set, or 5 minutes for a firmer yolk.
8. Serve at once. At the table, stir the yolk and butter into the cheese with a fork, then tear off pieces of crust to dip.

### Tips:

* Raw or lightly cooked egg yolk is not suitable for people who should avoid it. Bake for 5 minutes longer to set it if in doubt.
* Use low-moisture mozzarella, not the kind in brine, or the filling turns watery.
* Pinch the ends tightly so the boat does not open in the oven.
* Eat while hot, as the cheese firms as it cools.
* Brush the rim of the dough lightly with beaten egg or milk before baking for a glossy crust.

### Variations:

* Use a Georgian-style mix of Gouda and feta, or Emmental and feta.
* Add a pinch of black pepper, or a spoonful of chopped fresh coriander, on top.

### Make ahead and storage:

* The dough can be left to rise slowly in the fridge overnight.
* Khachapuri is best eaten at once. Reheat leftovers at 180°C (160°C fan) for 8 minutes.

### To serve:

* Straight from the oven, shared between 2 people, with a fork for stirring and tearing crust.
* With a green salad of cucumber, tomato and fresh herbs.
* With a glass of Georgian white wine or sparkling water.$t$, 2, 'khachapuri', 110, ARRAY['georgian']::text[], ARRAY['bread','breakfast','vegetarian']::text[]),
  (113, $t$Khinkali$t$, $t$Georgian dumplings with a twisted top, filled with spiced beef and pork and a juicy broth, boiled and eaten with plenty of black pepper.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjJWu0ABCMkIGATz6aB7yRwcsp9XHvtgVCQZx', $t$Khinkali are Georgian dumplings filled with raw spiced meat and cold water, which turns to broth as they boil. They are eaten by hand: hold one by the twisted knob, bite a small hole, drink the broth, then eat the rest. The knob is traditionally left on the plate. The dough is stiff and the pleats take practice, but the filling is simple. This makes 20.

**Prep:** 45 min · **Cook:** 25 min · **Rest:** 30 min

### Equipment:

* Rolling pin
* Large wide pan, 5 litres or more
* Slotted spoon
* Floured tray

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
* 1 tbsp (15 g) salt, for the cooking water

### Instructions:

1. Mix the flour and salt in a bowl, add the water and knead on a work surface for 10 minutes, until you have a stiff, smooth dough. Wrap and rest for 30 minutes.
2. Meanwhile, mix the beef, pork, onion, salt, cumin, pepper and coriander in a bowl. Add the water a little at a time, beating with your hand for 3 minutes, until the mixture is loose, wet and sticky. Keep it cold in the fridge.
3. Divide the dough into 20 pieces. Roll each into a 12 cm circle on a floured surface, keeping the middle thicker than the edge, and keep the others covered with a tea towel.
4. Put 2 tbsp of filling in the middle of a circle. Pleat the edge in small, overlapping folds all the way round, turning and pulling each fold toward the centre, then pinch them together at the top into a knob. Stand the khinkali on a floured tray, not touching.
5. Bring a very large pan of water to a gentle boil with 1 tbsp of salt. Add half the khinkali, stir once to stop them sticking and cook for 12 minutes, until they float and the dough looks glossy. The filling must reach 71°C.
6. Lift out with a slotted spoon, drain, and keep warm. Cook the second batch the same way.
7. Serve hot with plenty of black pepper.

### Tips:

* Work with a few circles at a time, keeping the rest under a cloth.
* If a dumpling leaks, the dough was too thin or the pleats were not sealed.
* Handle them gently when lifting, because a torn skin loses the broth.
* Do not use a fork. The tradition is to eat them by hand.

### Make ahead and storage:

* Uncooked khinkali freeze well on a tray, then in a bag, for 3 months. Cook from frozen for 15 minutes.
* Leftover cooked khinkali are good pan-fried in butter the next day.

### Variations:

* Fill with a mixture of 500 g minced lamb or all beef, with a little chopped parsley.
* For a vegetarian filling, use 400 g sautéed mushrooms with onion, or mashed potato with cheese.
* Add a small pinch of chilli flakes to the filling for a gentle warmth.

### To serve:

* With a bowl of black pepper on the table and a cold Georgian beer.
* Fried in butter the next day, as a crisp-bottomed leftover.$t$, 4, 'khinkali', 100, ARRAY['georgian']::text[], ARRAY['dumplings','mince','dinner']::text[]),
  (114, $t$Kharcho$t$, $t$Georgian beef and rice soup thickened with ground walnuts and flavoured with sour plum, garlic and herbs.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA45JavMNld8b2s6FEMghL0r73JVBvZW9UIHcR', $t$Kharcho is a thick, tangy Georgian beef soup, enriched with ground walnuts and a little rice, and sharpened with tkemali, a sour plum sauce. The beef simmers gently until it falls apart, and the walnuts add body and richness. Tomato purée with lemon juice is a fair substitute for tkemali if you cannot find it.

**Prep:** 20 min · **Cook:** 120 min

### Equipment:

* Large heavy pot (4 litre) with a lid
* Frying pan
* Food processor

### Ingredients:

* 600 g beef shin or chuck, cut into 3 cm cubes
* 1.5 litres cold water
* 1 tbsp (15 ml) neutral oil
* 1 large onion (about 200 g), finely chopped
* 3 garlic cloves, crushed
* 2 tbsp (30 g) tomato purée
* 3 tbsp (45 g) tkemali, or 1 tbsp (15 ml) lemon juice
* 100 g walnuts, finely ground
* 70 g long-grain rice, rinsed
* 1 tbsp (7 g) khmeli-suneli, or a mix of ground coriander, fenugreek and paprika
* 1 1/2 tsp (9 g) salt
* 40 g fresh coriander, chopped

### Instructions:

1. Put the beef and the cold water in a large pot, bring to the boil and skim off the grey foam. Reduce to a gentle simmer, partly cover and cook for 1 hour 30 minutes, until the beef is nearly tender.
2. Meanwhile, grind the walnuts in a food processor in short bursts until fine but not oily. Heat the oil in a frying pan over medium heat and cook the onion for 8 minutes, until soft and golden. Add the garlic and tomato purée and cook for 2 minutes, until the purée darkens.
3. Add the onion mixture, tkemali, walnuts, spice mix and salt to the pot, and stir well.
4. Stir in the rice. Simmer gently for 20 minutes, stirring now and then, until the rice is tender and the soup has thickened.
5. Stir in half the coriander and simmer for 2 minutes. Taste for salt and sourness, adding a squeeze of lemon or more tkemali if it needs it.
6. Ladle into bowls and top with the remaining coriander.

### Tips:

* Grind the walnuts in short bursts so they do not turn to paste.
* Add a little hot water if the soup thickens too much on standing, since the rice keeps absorbing liquid.
* Keep the simmer gentle to keep the beef tender. Fast boiling toughens it.
* Do not add the walnuts early, or the soup turns bitter.
* Skim the foam in the first 10 minutes. It makes the soup clear and clean-tasting.
* If the soup is too thin, simmer it uncovered for 10 minutes, or add another handful of ground walnuts.
* Taste for sourness at the end and balance with a little tkemali or lemon juice. It should be pleasantly tart, not sharp.
* Rinse the rice first to remove surface starch, so the soup stays silky rather than gluey.

### Variations:

* Use lamb shoulder or chicken thighs, simmered for 1 hour.
* Add a finely chopped chilli with the garlic for heat.

### To serve:

* With bread or mchadi, Georgian cornbread
* With a spoonful of chopped fresh herbs and a little more tkemali at the table
* With a sprinkling of fresh coriander and dill, a slice of lemon, and extra bread.

### Make ahead and storage:

* The soup tastes better the next day. It keeps for 4 days in the fridge and freezes for 3 months.
* Add the fresh coriander only when reheating, so it stays green.$t$, 6, 'kharcho', 140, ARRAY['georgian']::text[], ARRAY['soups','beef','rice']::text[]),
  (115, $t$Badrijani Nigvzit$t$, $t$Georgian aubergine rolls spread with garlicky walnut paste and topped with pomegranate seeds, served cold.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARYb5fMzckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$The name means aubergine with walnuts. Slices of soft aubergine are rolled around a garlicky walnut paste scented with coriander and a little vinegar, then topped with pomegranate seeds. They are a staple of the Georgian supra table. The slices are roasted here instead of fried, which uses much less oil and gives the same soft, silky texture. Serve them cold or at room temperature.

**Prep:** 15 min · **Cook:** 25 min · **Rest:** 30 min

### Equipment:

* 2 baking trays
* Baking paper
* Food processor or blender
* Pastry brush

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
* 80 ml water, plus more as needed
* 1/2 tsp (3 g) salt

**To finish:**

* 30 g fresh coriander, chopped
* 50 g pomegranate seeds

### Instructions:

1. Heat the oven to 220°C (200°C fan) and line two trays with baking paper. Trim the aubergines and cut them lengthways into 7 mm slices, discarding the outer skin-only slices.
2. Lay the slices on a tray, sprinkle with the 1 tsp salt and leave for 20 minutes. Blot dry with kitchen paper, pressing off the beads of moisture.
3. Brush both sides of the slices with the oil and lay them on the lined trays. Roast for 20–25 minutes, turning once, until soft, golden and pliable.
4. While the aubergines roast, blend the walnuts, garlic, ground coriander, chilli, vinegar, water and the 1/2 tsp salt in a food processor until a thick, spreadable paste. Add more water a spoonful at a time if it is too stiff. Taste and adjust.
5. Cool the aubergine slices for 10 minutes, until you can handle them. Spread a spoonful of walnut paste along each slice, leaving the ends clear, and roll up from the wider end.
6. Arrange the rolls on a plate, seam-side down. Scatter with the fresh coriander and pomegranate seeds.

### Tips:

* Slices thicker than 1 cm do not fold neatly. A mandoline helps.
* To fry in a pan instead, use extra oil and cook for 3 minutes per side, then drain well on kitchen paper.
* Spread the paste thinly, or the rolls split.
* Let them sit for 20 minutes in the fridge before serving, if time allows, for a firmer roll.
* Choose firm, glossy aubergines with few seeds, as they are less bitter.
* Taste the paste before rolling. It should be savoury, garlicky and slightly sharp, since the aubergine is mild.
* Roll while the slices are still slightly warm, since cold aubergine cracks, but not hot, or the paste melts.

### Variations:

* Add a few pomegranate seeds into the paste for a fruity note.
* Stir 1 tbsp of chopped dill or parsley into the paste.
* Add a pinch of ground fenugreek or marigold petals (Imeretian saffron) to the paste for a Georgian touch.

### Make ahead and storage:

* The rolls keep for 2 days in the fridge, covered. Add the pomegranate seeds just before serving.
* The walnut paste keeps for 3 days in the fridge.

### To serve:

* As a starter on a spread with pkhali, lobio, bread and cheese.
* With a glass of chilled Georgian white wine.
* Garnished with a few pomegranate seeds and a sprig of coriander.$t$, 6, 'badrijani-nigvzit', 70, ARRAY['georgian']::text[], ARRAY['appetisers','vegetarian']::text[]),
  (116, $t$Lobio$t$, $t$Georgian kidney bean stew with onion, walnuts, garlic and fresh coriander, eaten with bread.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGANKemztyHFxgK8yfOLGn6boNrmSWAQcwkPq02', $t$Lobio is the Georgian word for beans, and the stew is a staple across the country, eaten warm or at room temperature with bread, pickles and cheese. Tinned beans make this version quick. The walnuts, herbs and a splash of vinegar set it apart from other bean dishes: nutty, sour and fragrant. Crushing a few beans in the pot gives it body.

**Prep:** 10 min · **Cook:** 30 min

### Equipment:

* Medium saucepan or deep frying pan
* Wooden spoon

### Ingredients:

* 2 tbsp (30 ml) neutral oil
* 2 onions (about 250 g), finely chopped
* 4 garlic cloves, crushed
* 2 x 400 g tins kidney beans, drained and rinsed
* 100 ml water
* 60 g walnuts, finely chopped
* 1 tsp ground coriander
* 1 tsp (3 g) khmeli-suneli, or dried fenugreek leaves
* 1/2 tsp chilli flakes
* 1 tbsp (15 ml) red wine vinegar
* 3/4 tsp (4 g) salt
* 30 g fresh coriander, chopped

### Instructions:

1. Heat the oil in a pan over medium heat. Cook the onions for 10 minutes, stirring now and then, until soft and golden brown.
2. Add the garlic, ground coriander, khmeli-suneli and chilli flakes and cook for 1 minute, stirring, until fragrant.
3. Add the beans and water. Bring to a simmer and cook gently for 15 minutes, stirring occasionally, until the sauce has reduced and the beans are very tender.
4. Crush about a quarter of the beans against the side of the pan with the back of a spoon, to thicken the sauce. It should be thick but still moist.
5. Stir in the walnuts, vinegar and salt and cook for 3 minutes, until the walnuts have softened and the flavours blend.
6. Stir in the fresh coriander, taste for salt and acidity, and serve warm with bread.

### Tips:

* Use 250 g dried beans if you prefer. Soak overnight, drain, boil hard for 10 minutes, then simmer for about 1 hour until tender. Never cook kidney beans in a slow cooker, as it does not reach a high enough temperature to destroy the toxin in raw beans.
* Brown the onions well, because they provide most of the sweetness.
* Add a little hot water if it dries out when reheating.
* Add the vinegar late. It tastes sharper if cooked for long.
* Use a heavy pan to prevent the beans from catching.
* Mash the beans a little more for a thicker, creamier stew, or leave them whole for a more rustic dish.
* Cook the onions until deeply golden, not just soft, because they provide most of the flavour.

### To serve:

* With mchadi (Georgian cornbread) or warm flatbread
* With pickled vegetables and a few slices of cheese
* As a main course, with pickled vegetables and a few slices of cheese such as sulguni.

### Make ahead and storage:

* It tastes better the next day. It keeps for 4 days in the fridge and freezes for 3 months.
* Serve at room temperature on a hot day, as it is traditionally eaten warm or cool.

### Variations:

* Add 1 tbsp of tomato purée or a chopped fresh tomato with the beans for a redder, sweeter stew.
* Use a mix of red and white beans, or 2 tins of black-eyed peas.
* Add a chopped red pepper with the onions for sweetness.
* Serve as a thick soup by adding 200 ml more water and simmering for 10 minutes.$t$, 4, 'lobio', 40, ARRAY['georgian']::text[], ARRAY['stews','beans-and-lentils','vegetarian']::text[]),
  (117, $t$Spinach Pkhali$t$, $t$Georgian cold spinach and walnut balls with garlic and coriander, topped with pomegranate seeds.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA1zsVgDAUX2B1juWKQdZyHemIAz9tgNbwVRf5', $t$Pkhali is a cold Georgian starter of finely chopped vegetables bound with a ground walnut paste, sharpened with vinegar and garlic. Spinach is the most common version, with beetroot and aubergine others. It is shaped into small balls, topped with pomegranate seeds and served as part of a spread of small dishes. The key is to squeeze the spinach until it is very dry, so that the balls hold their shape.

**Prep:** 25 min · **Cook:** 5 min · **Rest:** 30 min

### Equipment:

* Large pan
* Clean cloth or muslin
* Food processor
* Tray or plate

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

1. Bring a large pan of water to the boil and blanch the spinach for 2 minutes, in two batches if needed, until bright green and wilted. Drain and cool under cold running water.
2. Gather the spinach into a clean cloth and squeeze firmly, twisting the cloth, until it is very dry and no more liquid comes out. Chop the spinach very finely.
3. Blend the walnuts and garlic in a food processor to a fine paste, adding 2 tablespoons of water if it is too dry.
4. Mix the spinach, walnut paste, onion, coriander, vinegar and salt in a bowl, kneading it with your hands for 1 minute, until the mixture is well combined and holds together when pressed.
5. Taste and adjust the salt and vinegar. The mixture should be nutty, sharp and savoury.
6. Shape into 12 balls with damp hands and flatten them slightly. Place on a tray and chill for 30 minutes.
7. Top each with a few pomegranate seeds just before serving.

### Tips:

* Dry the spinach very well. If the mixture is wet, the balls will not hold their shape and will weep onto the plate.
* If the mixture is too loose, add 1 tbsp of finely ground walnuts.
* Wash the spinach thoroughly, since grit often hides in the leaves.
* Serve cold or at room temperature.
* Taste the walnut paste before mixing. Fresh walnuts give a sweet, creamy flavour; stale ones are bitter.
* If the mixture feels too soft, chill it for 10 minutes before shaping.
* Blanch the spinach briefly to keep its colour, and cool it fast in cold water.
* Chop the cooked spinach by hand for a better texture than a blender gives.
* Keep the walnuts chilled before grinding, so that they grind to a paste rather than an oil.

### Variations:

* Replace the spinach with 500 g cooked beetroot, grated, or roasted aubergine flesh.
* Use chopped fresh coriander and dill in the mixture for a herbier flavour.
* Add a pinch of chilli flakes or fenugreek to the mixture for extra flavour.
* Serve spooned into a bowl rather than shaped, if you prefer, topped with the pomegranate seeds.

### To serve:

* With bread as part of a plate of cold dishes
* With cheese, pickles and lobio

### Make ahead and storage:

* It keeps for 2 days in the fridge, covered. Add the pomegranate seeds just before serving.
* The mixture, unshaped, keeps for 2 days in the fridge, covered. Shape it and add the pomegranate shortly before serving.$t$, 6, 'pkhali', 60, ARRAY['georgian']::text[], ARRAY['appetisers','vegetarian']::text[]),
  (118, $t$Chakhokhbili$t$, $t$Georgian chicken stew braised with tomatoes, onions, garlic and fresh herbs, with no added water.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAwXztpVZVzTo8FADGaIl4N7sB3vpnk95PEghx', $t$Chakhokhbili is a Georgian chicken braised in its own juices and in tomato, with a lot of fresh herbs stirred in at the end. The name comes from the word for pheasant, which it was once made with. No water is added: onions and ripe tomatoes provide all of the liquid, so make it in summer when tomatoes are at their best.

**Prep:** 15 min · **Cook:** 60 min

### Equipment:

* Wide, deep sauté pan or casserole with a lid
* Meat thermometer
* Wooden spoon

### Ingredients:

* 8 bone-in chicken thighs (about 1 kg)
* 1 tbsp (15 ml) neutral oil
* 30 g butter
* 3 onions (about 400 g), sliced
* 800 g ripe tomatoes, chopped
* 3 garlic cloves, crushed
* 1 red chilli, chopped
* 1 tbsp (7 g) khmeli-suneli, or dried fenugreek leaves
* 1 1/2 tsp (9 g) salt
* 40 g fresh coriander, chopped
* 20 g fresh basil, chopped

### Instructions:

1. Season the chicken with half the salt. Heat the oil in a wide pan over medium-high heat and brown the thighs skin-side down for 6–8 minutes, until the skin is deep golden. Turn and brown for 3 minutes. Remove to a plate.
2. Pour off most of the fat, leaving about 1 tbsp. Melt the butter in the pan over medium heat and cook the onions for 8 minutes, stirring, until soft and golden.
3. Add the tomatoes, garlic, chilli, spice and remaining salt. Cook for 5 minutes, until the tomatoes begin to collapse and release their juice.
4. Return the chicken, skin-side up, and cover the pan. Simmer on low heat for 30–35 minutes, stirring now and then, until the chicken reaches 74°C at the thickest part and the sauce is thick and rich.
5. If the sauce is thin, uncover and simmer for 5 minutes to reduce.
6. Stir in the coriander and basil and cook for 3 minutes, until the herbs are wilted and fragrant.
7. Taste for salt, skim any excess fat from the surface, and serve with bread or boiled potatoes.

### Tips:

* No water is added. If the tomatoes are dry, add 50 ml.
* Peel the tomatoes first for a smoother sauce: score a cross in the base, cover with boiling water for 30 seconds, then slip off the skins.
* Do not skip the browning. It gives the sauce its depth.
* Skim excess fat from the surface before serving.
* Use full-flavoured tomatoes. If you can only find pale ones, add 1 tbsp of tomato purée with the onions.
* Simmer gently with the lid slightly ajar if the sauce looks too thin, until thick and glossy.
* Add the herbs at the end so that they stay green and fresh.

### Variations:

* Use a whole jointed chicken, adding the breast pieces for the last 20 minutes.
* Add a diced aubergine or a few chopped peppers with the tomatoes.
* Use a mix of thighs and drumsticks, or add a spoonful of adjika for heat.

### Make ahead and storage:

* It tastes better the next day. It keeps for 3 days in the fridge and freezes for 3 months.
* Reheat gently, adding the fresh herbs after reheating if you can.

### To serve:

* With warm bread, to mop up the sauce.
* With boiled potatoes or plain rice.
* With a salad of cucumber and tomato dressed with oil and salt.$t$, 4, 'chakhokhbili', 75, ARRAY['georgian']::text[], ARRAY['stews','chicken','dinner']::text[]),
  (119, $t$Shkmeruli$t$, $t$Georgian chicken fried until crisp, then simmered in a milk and garlic sauce.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA4gCT27Nld8b2s6FEMghL0r73JVBvZW9UIHcR', $t$Shkmeruli is named after the village of Shkmeri in Racha, and it is a simple dish: crisp-skinned chicken in a creamy garlic sauce. There are eight cloves of garlic here, yet the sauce is not harsh, because the garlic softens as it simmers in milk and cream. Keep the heat low so the sauce does not curdle, and use a wide pan so it reduces rather than boils.

**Prep:** 10 min · **Cook:** 40 min

### Equipment:

* Large lidded frying pan or sauté pan (28–30 cm)
* Tongs
* Meat thermometer

### Ingredients:

* 1 kg bone-in chicken thighs and drumsticks
* 1 1/2 tsp (9 g) salt
* 1/2 tsp ground black pepper
* 1 tbsp (15 ml) neutral oil
* 30 g unsalted butter
* 8 garlic cloves (about 40 g), halved
* 250 ml whole milk
* 100 ml double cream
* 15 g fresh coriander, chopped

### Instructions:

1. Pat the chicken dry and season on all sides with the salt and pepper.
2. Heat the oil in a large lidded frying pan over medium-high heat. Brown the chicken skin-side down for 8 minutes, without moving it, until the skin is deep golden and crisp. Turn and brown for 4 minutes on the other side.
3. Pour off all but 1 tbsp of the fat. Lower the heat to medium, add the butter and garlic and cook for 1 minute, stirring, until fragrant but not coloured.
4. Pour in the milk and cream, scraping up the browned bits. Bring to a bare simmer, with small bubbles at the edge only, then cover and cook on low heat for 15 minutes.
5. Uncover and simmer gently for 8–10 minutes, turning the chicken once, until the sauce has reduced, coats the back of a spoon, and the chicken reaches 74°C at the thickest part.
6. Taste the sauce and adjust the salt. Scatter with the coriander and serve with plenty of bread.

### Tips:

* If the sauce looks split, take the pan off the heat and stir in 1 tbsp of cold milk.
* Do not let the milk boil hard. Low, gentle heat keeps it smooth.
* Keep the skin above the liquid so that it stays crisp.
* Mash a few garlic cloves into the sauce for a stronger flavour.
* Make sure the pan is wide enough, or the sauce will not reduce in time.
* Taste the sauce before serving. It should be rich, garlicky and seasoned enough to carry the plain bread.
* Use a lid that fits well for the first half of cooking, to keep the chicken moist, and take it off to reduce the sauce.
* Add the garlic after browning, because it burns quickly in hot oil.

### Variations:

* Use a whole spatchcocked chicken, roasted for 45 minutes, and pour the sauce over.
* Add a pinch of ground coriander seed or dried fenugreek for a more Georgian note.

### To serve:

* With warm bread to mop up the sauce
* With boiled potatoes and a cucumber and tomato salad
* With warm bread such as shotis puri, and a salad of sliced tomatoes and cucumber.
* With boiled potatoes dressed with butter and dill.

### Make ahead and storage:

* It keeps for 2 days in the fridge. Reheat gently over low heat, adding a splash of milk if the sauce has thickened.
* It keeps for 2 days in the fridge. Reheat gently over low heat with a splash of milk.$t$, 4, 'shkmeruli', 50, ARRAY['georgian']::text[], ARRAY['chicken','dinner']::text[]),
  (120, $t$Ghormeh Sabzi$t$, $t$Iranian herb stew of lamb, kidney beans and a lot of fresh parsley, coriander and fenugreek, soured with dried limes.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGARDGgg7zckjWz09XmZnfrFS6DvwhHT7qKt13s', $t$Ghormeh sabzi is the dark green, sour Persian herb stew, often called Iran's national dish. Lamb simmers with kidney beans, and a huge quantity of herbs is fried slowly in oil until it darkens and loses its raw edge, giving the stew its deep savoury flavour. Dried limes, sold in Middle Eastern shops, give the sourness. Do not skip the long herb frying.

**Prep:** 25 min · **Cook:** 125 min

### Equipment:

* Large heavy pot with a lid
* Wide frying pan
* Medium saucepan for the rice

### Ingredients:

**For the stew:**

* 600 g boneless lamb shoulder, cut into 3 cm cubes
* 3 tbsp (45 ml) neutral oil
* 2 onions (about 300 g), chopped
* 1/2 tsp ground turmeric
* 150 g fresh parsley, finely chopped
* 100 g fresh coriander, finely chopped
* 100 g spring onions, finely chopped
* 2 tbsp (6 g) dried fenugreek leaves
* 400 g tin kidney beans, drained and rinsed
* 4 dried limes, pierced a few times with a knife
* 700 ml water
* 2 tsp (10 g) salt

**To serve:**

* 300 g basmati rice
* 1 tbsp (15 g) salt, for the rice water

### Instructions:

1. Pat the lamb dry. Heat half the oil in a large pot over medium-high heat and brown the lamb in two batches for about 8 minutes in total, until deep brown. Add the onions and turmeric and cook for 8 minutes, until soft and golden.
2. Add the water and bring to the boil. Cover and simmer gently for 45 minutes.
3. Meanwhile, heat the remaining oil in a wide frying pan over medium heat. Fry the parsley, coriander, spring onions and fenugreek for 15–20 minutes, stirring often, until the herbs turn very dark green, reduce to a fraction of their volume and smell toasted and fragrant. Do not rush this step.
4. Stir the fried herbs, kidney beans, dried limes and salt into the lamb.
5. Cover and simmer gently for 1 hour, until the lamb is very tender and a layer of green-tinted oil rises to the surface. Taste for salt and sourness.
6. About 20 minutes before serving, rinse the rice. Boil it in plenty of water with the salt for 6–8 minutes, until tender outside but still firm in the centre, then drain. Return it to the pot with a splash of water, cover with a tea towel and the lid, and steam on low heat for 10 minutes.
7. Remove the dried limes if the stew is sour enough. Serve the stew with the rice.

### Tips:

* If the stew is too sour, remove the limes. If it is not sour enough, add 1 tbsp of lime juice.
* Never skip browning the herbs, or the stew tastes raw and grassy.
* Pierce the dried limes so the juice seeps out, but do not crush them, which turns the stew bitter.
* Use frozen chopped herbs if fresh are out of season, and fry them for a little longer.

### Make ahead and storage:

* It keeps for 4 days in the fridge and tastes better after a day. Freeze for up to 3 months.
* Reheat gently, adding a splash of water.

### Variations:

* Use beef chuck instead of lamb, adding 20 minutes to the simmering time.
* Use 400 g tin of black-eyed peas in place of kidney beans, which is also traditional.
* For a vegetarian version, leave out the meat and use two tins of beans, simmering for 30 minutes.

### To serve:

* With saffron-tinted rice and a plate of fresh herbs, radishes and raw onion.
* With yoghurt or mast-o-khiar on the side.$t$, 6, 'ghormeh-sabzi', 150, ARRAY['persian']::text[], ARRAY['stews','lamb','dinner']::text[]),
  (121, $t$Fesenjan$t$, $t$Iranian chicken stew in a thick sauce of ground walnuts and pomegranate molasses, sweet, sour and rich.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAI5BdP7peuJfDL3xgy1i9oMtWXpTIqvz7EOGc', $t$Fesenjan is a dark, glossy Persian stew of chicken in a sauce of ground walnuts and pomegranate molasses, rich and nutty with a sweet-sour finish. It is a dish for celebrations and for the winter solstice. The walnuts are toasted and ground, then cooked long and gently until their oil rises to the top. Pomegranate molasses varies in sharpness between brands, so start with less and add more at the end.

**Prep:** 15 min · **Cook:** 95 min

### Equipment:

* Food processor
* Heavy pot or casserole with a lid
* Baking tray
* Medium saucepan for the rice

### Ingredients:

**For the stew:**

* 250 g walnut halves
* 2 tbsp (30 ml) neutral oil
* 2 onions (about 300 g), finely chopped
* 700 g boneless, skinless chicken thighs, halved
* 1/2 tsp ground turmeric
* 1/2 tsp ground cinnamon
* 500 ml chicken stock
* 100 ml pomegranate molasses
* 2 tbsp (25 g) caster sugar
* 1 tsp (5 g) salt

**To serve:**

* 300 g basmati rice
* 1 tbsp (15 g) salt, for the rice water

### Instructions:

1. Heat the oven to 180°C (160°C fan). Toast the walnuts on a tray for 8 minutes, until fragrant and a shade darker. Cool for 5 minutes, then grind in a food processor to a coarse paste, stopping before it turns oily.
2. Heat the oil in a heavy pot over medium heat and cook the onions for 10 minutes, stirring, until golden. Add the chicken, turmeric, cinnamon and salt and cook for 5 minutes, turning, until the chicken is sealed and lightly coloured.
3. Add the walnuts, stock, molasses and sugar and stir well. Bring to a simmer.
4. Cover and cook over very low heat for 1 hour, stirring from time to time to stop the walnuts catching on the base. The sauce should become thick, dark and glossy, with the oil rising to the surface. The chicken should reach 74°C.
5. About 25 minutes before the end, rinse the rice. Boil it for 6–8 minutes in plenty of water with the salt, until tender outside but still firm in the middle, then drain. Return to the pot, cover with a tea towel and the lid, and steam on low heat for 15 minutes.
6. Taste the stew and balance with more molasses for sourness or more sugar for sweetness. Add a splash of water if it is too thick.
7. Serve with the rice.

### Tips:

* Do not burn the walnuts: bitter nuts make a bitter stew.
* Add water if it thickens too much. It should have the texture of a thick sauce, not a paste.
* The stew should be dark brown, not black. If it is dark too early, lower the heat.
* Add the sugar in two stages and taste, as molasses strength varies.
* Do not let the stew boil hard once the walnuts are in, because it can turn oily and bitter.

### Variations:

* Use duck legs, simmered for 1 hour 30 minutes, in place of the chicken.
* Make it with butternut squash for a vegetarian version, cooking for 40 minutes.

### Make ahead and storage:

* It tastes better the next day. It keeps for 4 days in the fridge and freezes for 3 months.

### To serve:

* With plain basmati rice, and a spoonful of pomegranate seeds on top.
* With a simple salad of cucumber and herbs, and fresh bread.
* Garnished with a drizzle of pomegranate molasses and a few chopped walnuts.$t$, 4, 'fesenjan', 110, ARRAY['persian']::text[], ARRAY['stews','chicken','dinner']::text[]),
  (122, $t$Tahdig$t$, $t$Persian steamed rice with a crisp, golden saffron crust on the bottom, turned out whole.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGApKKjcWHdH2bt4yJrGSDFxjvMgkAsZRIiqcn9', $t$Tahdig means bottom of the pot, and the crisp, golden saffron crust is often the best part of a Persian meal. The rice is washed, soaked, parboiled, then layered over a yoghurt and rice base and steamed. A good non-stick pot makes turning out much easier, and a tea towel under the lid stops condensation dripping onto the crust. This serves 6 as a side.

**Prep:** 10 min · **Cook:** 50 min · **Rest:** 30 min

### Equipment:

* 22–24 cm non-stick pot with a lid
* Large pan for boiling the rice
* Fine sieve or colander
* Clean tea towel
* Large serving plate

### Ingredients:

* 300 g basmati rice
* 2 tbsp (30 g) salt, for the water, plus 1/2 tsp (3 g) for the yoghurt rice
* 1/2 tsp saffron threads, ground and mixed with 3 tbsp hot water
* 3 tbsp (45 g) plain yoghurt
* 1 egg yolk
* 3 tbsp (45 ml) neutral oil
* 30 g butter, melted

### Instructions:

1. Rinse the rice in cold water, swirling and draining, until the water runs clear. Soak in a bowl of water with 1 tbsp of the salt for 30 minutes, then drain.
2. Bring 2 litres of water to the boil with the remaining 1 tbsp salt. Add the rice and boil for 5–6 minutes, until the grains are soft on the outside but still firm in the middle when bitten. Drain and rinse briefly with lukewarm water.
3. Mix 100 g of the drained rice with the yoghurt, egg yolk, half the saffron water and the 1/2 tsp salt in a bowl.
4. Heat the oil in the non-stick pot over medium heat for 1 minute. Spread the yoghurt rice over the base in an even, flat layer, pressing it down with a spoon.
5. Pile the rest of the rice on top in a mound, rather than packing it down. Poke 5 holes through to the base with the handle of a wooden spoon. Drizzle the butter and the remaining saffron water over the top.
6. Wrap the lid in a clean tea towel, cover the pot tightly and cook over medium heat for 10 minutes, until you hear a gentle sizzle. Then reduce to low and steam for 30 minutes without lifting the lid.
7. Take the pot off the heat and set it in 2 cm of cold water in the sink for 2 minutes, which loosens the crust. Run a spatula around the edge.
8. Place a large plate over the pot, flip firmly and lift the pot away. The rice should come out in a golden cake. Break up the crust and serve it alongside the rice.

### Tips:

* If the crust is pale, it needs more time. If it smells burnt, the heat is too high.
* Keep the lid on while steaming. Lifting it lets out steam and ruins the crust.
* Do not overcook the rice at the boiling stage, or the grains break.
* Thin slices of potato or lavash bread in the oil is another common base.

### Make ahead and storage:

* Tahdig is best eaten at once. Leftover rice keeps for 2 days in the fridge and reheats with a splash of water, covered, in a microwave or pan.
* The crust can be re-crisped in a dry non-stick pan for 3 minutes.

### Variations:

* Line the pot with slices of potato, 5 mm thick, in place of the yoghurt rice, for a crisp potato tahdig.
* Use a sheet of lavash or flatbread, softened with water, for a bread tahdig.
* Mix a handful of cooked lentils or broad beans into the rice for a more filling dish.

### To serve:

* With a Persian stew such as ghormeh sabzi or fesenjan, or alongside kebabs.
* Broken into large pieces and served in a heap on the side, so everyone gets some crust.$t$, 6, 'tahdig', 90, ARRAY['persian']::text[], ARRAY['rice','sides','vegetarian']::text[]),
  (123, $t$Kuku Sabzi$t$, $t$Persian baked herb frittata packed with parsley, coriander and dill, served warm or cold with flatbread.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA0SdekPU1e2gCLDXqYJMbkEZwR5j8Gn7K6uTf', $t$Kuku sabzi is a Persian herb frittata, more herbs than egg, where the eggs only just hold the greens together. It is traditionally eaten at Nowruz, the Persian new year, with its green colour symbolising spring. Chop the herbs very finely by hand, because a food processor turns them to a paste. Walnuts and tart barberries are the classic additions. Baked in a very hot pan, it forms a crisp golden crust.

**Prep:** 20 min · **Cook:** 25 min · **Rest:** 5 min

### Equipment:

* 22 cm ovenproof non-stick frying pan
* Large mixing bowl
* Salad spinner or clean tea towel

### Ingredients:

* 6 large eggs
* 100 g fresh parsley, finely chopped
* 100 g fresh coriander, finely chopped
* 100 g fresh dill, finely chopped
* 4 spring onions (about 60 g), finely chopped
* 1 tbsp (8 g) plain flour
* 1/2 tsp baking powder
* 1/2 tsp ground turmeric
* 1 tsp (6 g) salt
* 1/2 tsp ground black pepper
* 30 g walnuts, chopped
* 30 g dried barberries (optional)
* 3 tbsp (45 ml) neutral oil

### Instructions:

1. Wash the herbs, spin them dry or pat them in a tea towel, and chop very finely, discarding thick stalks. They must be dry, or the kuku will be watery.
2. Heat the oven to 180°C (160°C fan). Put 2 tbsp of the oil in the ovenproof pan and heat in the oven for 5 minutes, until very hot.
3. Beat the eggs in a large bowl with the flour, baking powder, turmeric, salt and pepper until smooth.
4. Stir in the herbs, spring onions, walnuts and barberries, if using. The mixture should look like a thick green mass held together with egg, with only a little visible egg.
5. Carefully take the hot pan out of the oven. Pour in the mixture, which should sizzle as it hits the oil, and smooth the top. Drizzle with the remaining oil.
6. Bake for 25 minutes, until the kuku is firm in the middle, the edges are golden brown and pull away from the sides, and a knife in the centre comes out clean.
7. Rest for 5 minutes, then loosen the edge with a knife and cut into wedges. Serve hot or cold.

### Tips:

* Dry the washed herbs very well, or the kuku will be watery and fall apart.
* Chop by hand. A food processor turns the herbs to a paste.
* Do not skip the baking powder. It lightens the mix.
* Barberries are tart; soak them in cold water for 5 minutes and drain if they are very hard.
* Use a non-stick pan, or line the base with baking paper, so that it comes out cleanly.
* Cut the wedges with a sharp knife and serve from the pan, since the kuku is delicate when hot.
* If using frozen herbs, thaw and squeeze them very dry before using.

### To serve:

* With yoghurt, flatbread and fresh herbs
* In a sandwich with flatbread, a classic lunch

### Make ahead and storage:

* It keeps for 3 days in the fridge and is good cold. Freeze for up to 2 months.
* Reheat in a 160°C (140°C fan) oven for 10 minutes.

### Variations:

* Add 100 g chopped fresh fenugreek or 1 tbsp of dried fenugreek leaves for a stronger flavour.
* Add 50 g of finely chopped spinach, or 50 g of sliced leeks, for more bulk.
* Fry in a pan on the hob, with a lid, for 8 minutes per side, if you prefer.$t$, 4, 'kuku-sabzi', 50, ARRAY['persian']::text[], ARRAY['appetisers','breakfast','vegetarian']::text[]),
  (124, $t$Joojeh Kabab$t$, $t$Iranian saffron and lemon chicken skewers marinated in yoghurt and onion, grilled until golden.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAnLOQMCXKqm9Id0CfXlZjir8EBzStUx1n3pbV', $t$Joojeh kabab is Iran's favourite chicken kebab. The chicken marinates for several hours in yoghurt, grated onion, lemon and saffron, which keeps it tender and gives it a golden colour. Boneless thighs stay juicier than breast on the grill. The chicken is grilled over a high heat, brushed with saffron butter and served with rice and a grilled tomato.

**Prep:** 15 min · **Cook:** 15 min · **Rest:** 240 min

### Equipment:

* 4–6 skewers, flat metal ones if possible
* Barbecue or griddle pan
* Meat thermometer
* Pastry brush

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

1. Squeeze the grated onion over the bowl to catch the juice, then add the onion and juice to the bowl. Mix with the yoghurt, lemon juice, saffron water, oil, salt, pepper and turmeric. Add the chicken and mix well, making sure every piece is coated.
2. Cover and chill for 4 hours, or overnight, turning once.
3. If using wooden skewers, soak them in water for 30 minutes while the chicken marinates.
4. Heat the barbecue or a griddle pan until very hot. Lift the chicken from the marinade, wiping off the excess with your fingers, and thread onto skewers, packing the pieces tightly, with a cherry tomato at the end of each.
5. Cook for 12–15 minutes, turning every 3 minutes and brushing with melted butter, until golden at the edges with a few charred spots. The chicken must reach 74°C at the thickest part.
6. Cook the tomatoes on the grill for the last 3 minutes, until the skins blister.
7. Rest for 3 minutes, loosely covered, and serve hot.

### Tips:

* Do not marinate longer than 24 hours: the lemon makes the meat mushy.
* Wipe excess marinade off before grilling so it does not burn.
* Cut the pieces evenly so that they cook at the same speed.
* Use a flat skewer to stop the pieces from spinning when turned.
* Add the butter only at the end of cooking. It browns quickly.
* Thread the chicken so the pieces touch, which keeps them moist.
* Let the grill get very hot before the chicken goes on, for good colour in a short time.
* Use a thermometer to check the thickest piece, and take care not to overcook.

### To serve:

* With saffron rice, grilled tomatoes and flatbread
* With raw onion, sumac and a bowl of mast-o-khiar

### Make ahead and storage:

* The marinated chicken keeps in the fridge for up to 24 hours.
* Leftover cooked chicken keeps for 2 days in the fridge and is good cold in wraps.

### Variations:

* Use poussin or chicken thighs on the bone, grilled for 25–30 minutes, for a traditional bone-in version.
* Cook under a hot oven grill, 8 cm from the element, for 6 minutes per side.
* Replace the lemon juice with a little sour grape juice (verjuice) for a gentler tang.$t$, 4, 'joojeh-kabab', 270, ARRAY['persian']::text[], ARRAY['grill-and-barbecue','chicken','dinner']::text[]),
  (125, $t$Ash Reshteh$t$, $t$Thick Iranian soup of noodles, beans, lentils and fresh herbs, finished with fried onion, mint and yoghurt-like kashk.$t$, 'medium', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAaKotnrJM6NWLh8O0pKRzAoe7ilUEjTwIyC3b', $t$Ash reshteh is a thick, herby Persian noodle soup, eaten in cold weather and at Nowruz, the new year. Lentils, chickpeas, beans, plenty of fresh herbs and spinach give it body, and reshteh, the flat wheat noodles, stand for good fortune. It is finished with fried onion, garlic and mint, and tangy kashk, a fermented whey. Kashk is salty, so taste before adding salt. Broken linguine can stand in for reshteh, and plain yoghurt for kashk.

**Prep:** 20 min · **Cook:** 70 min

### Equipment:

* Large heavy pot (4 litre)
* Frying pan
* Wooden spoon

### Ingredients:

**For the soup:**

* 2 tbsp (30 ml) neutral oil
* 2 onions (about 300 g), chopped
* 1 tsp ground turmeric
* 1.6 litres water
* 100 g dried green lentils, rinsed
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

* 1 large onion (about 150 g), thinly sliced
* 3 garlic cloves, sliced
* 2 tbsp (30 ml) neutral oil
* 1 tbsp (2 g) dried mint
* 100 g kashk or plain yoghurt

### Instructions:

1. Heat the oil in a large pot over medium heat and cook the onions for 8 minutes, until soft and golden. Add the turmeric and cook for 1 minute, stirring.
2. Add the water and lentils, bring to the boil, then simmer for 25 minutes, until the lentils are almost tender.
3. Add the chickpeas, kidney beans, parsley, coriander, dill, spring onions and spinach. Simmer for 15 minutes, until the herbs are very soft and the soup has darkened.
4. Add the noodles and salt and cook for 10 minutes more, stirring often so they do not stick, until the noodles are tender. The soup should be thick.
5. While the noodles cook, make the topping. Heat the oil in a frying pan over medium heat and fry the sliced onion for 10 minutes, stirring, until deep golden. Add the garlic for the last 2 minutes, then take the pan off the heat and stir in the mint for 20 seconds.
6. Taste the soup and adjust the salt, remembering that kashk is salty.
7. Ladle the soup into bowls and top with the fried onion mixture and a spoonful of kashk or yoghurt.

### Tips:

* Add water if the soup becomes too thick as it stands, because the noodles keep absorbing liquid.
* Do not boil the mint, or it turns bitter. Stir it in off the heat.
* Add the herbs in full. They should look like too many at first, then cook down.
* Break the noodles into short lengths so they are easy to eat with a spoon.
* Use a large pot, as the noodles and legumes expand as they cook.
* Stir often during the last 10 minutes, as the noodles stick to the base.

### Make ahead and storage:

* The soup keeps for 4 days in the fridge and tastes better after a day. Freeze for up to 3 months, without the topping.
* Keep the topping separate and make it fresh for the best flavour.

### To serve:

* With extra kashk drizzled on top, a spoonful of fried mint and more fried onion.
* With warm flatbread and a plate of fresh herbs.
* As a main dish, with a squeeze of lemon or a spoonful of vinegar if you like some sharpness.$t$, 6, 'ash-reshteh', 90, ARRAY['persian']::text[], ARRAY['soups','noodles','beans-and-lentils','vegetarian']::text[]),
  (126, $t$Zereshk Polo$t$, $t$Iranian saffron rice with sweet-sour barberries, served with braised chicken.$t$, 'hard', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAEIZ1qm4G729FdAQlKhj3BqpWNYcX4ia81vo6', $t$Zereshk polo is a festive Persian dish of saffron rice with bright red, sharp-sweet barberries, served with saffron chicken. It is a staple of weddings and celebrations. The rice is soaked, parboiled and steamed to give separate grains and a golden crust. Barberries are tart and burn easily, so cook them only briefly.

**Prep:** 15 min · **Cook:** 75 min · **Rest:** 30 min

### Equipment:

* Large non-stick pot with a lid
* Large pan for boiling rice
* Heavy pan with a lid for the chicken
* Colander
* Clean tea towel

### Ingredients:

**For the chicken:**

* 800 g bone-in chicken thighs
* 1 large onion (about 150 g), sliced
* 2 tbsp (30 ml) neutral oil
* 1/2 tsp ground turmeric
* 1 tsp (6 g) salt
* 250 ml water
* 1/2 tsp saffron threads, ground and mixed with 3 tbsp hot water, divided

**For the rice:**

* 300 g basmati rice
* 2 tbsp (30 g) salt, divided
* 30 g butter
* 2 tbsp (30 ml) neutral oil

**For the barberries:**

* 60 g dried barberries
* 20 g butter
* 1 tbsp (12 g) caster sugar
* 30 g slivered pistachios

### Instructions:

1. Rinse the rice until the water runs clear, then soak it in water with 1 tbsp of the salt for 30 minutes. Soak the barberries in cold water for 10 minutes, then drain.
2. Heat the oil in a heavy pan over medium heat and brown the onion for 8 minutes. Add the chicken and turmeric and brown for 5 minutes. Add the salt, water and half the saffron water. Cover and simmer for 35 minutes, until the chicken reaches 74°C at the thickest part and the sauce is rich.
3. Bring 2 litres of water to the boil with the remaining 1 tbsp salt. Drain the rice and boil it for 5–6 minutes, until just tender outside but still firm in the middle. Drain.
4. Melt the 30 g butter and the oil in a non-stick pot over medium heat. Spoon in the rice in a mound and poke 5 holes with the handle of a spoon. Wrap the lid in a tea towel, cover and cook for 10 minutes on medium heat, then 35 minutes on low, without lifting the lid.
5. About 5 minutes before the rice is ready, melt the 20 g butter in a small pan over low heat. Add the barberries and sugar and stir for 1 minute only, until glossy and plump. Take off the heat at once.
6. Mix a few spoonfuls of rice with the remaining saffron water. Pile the rest of the rice on a platter, top with the saffron rice, the barberries and the pistachios.
7. Serve with the chicken and its sauce.

### Tips:

* Barberries scorch in seconds, so stay at the pan and keep the heat low.
* Dried cranberries are a fair substitute, using less sugar.
* The crust at the bottom of the pot is good to serve too. Turn out by dipping the pot base in cold water for 2 minutes first.
* Do not stir the rice once it is steaming.

### Make ahead and storage:

* The chicken keeps for 3 days in the fridge and tastes better after a day. Make the rice fresh.
* Leftover rice reheats with a splash of water, covered, for 3 minutes.

### Variations:

* Use boneless chicken breast, cooked for 20 minutes, in place of thighs, if you prefer.
* Add a spoonful of saffron butter over the top of the rice.
* Serve with a simple salad of cucumber and tomato, dressed with lemon.

### To serve:

* On a large platter, with the saffron rice on top, the barberries scattered over and the chicken to one side.
* With yoghurt or a bowl of mast-o-khiar and a plate of fresh herbs.$t$, 6, 'zereshk-polo', 120, ARRAY['persian']::text[], ARRAY['rice','chicken','dinner']::text[]),
  (127, $t$Mast-o-Khiar$t$, $t$Persian cucumber and yoghurt dip with dried mint, walnuts and raisins, served cold.$t$, 'easy', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAjYfbeICMkIGATz6aB7yRwcsp9XHvtgVCQZxU', $t$Mast-o-khiar is a cooling Persian yoghurt and cucumber dish, served beside rich rice dishes and kebabs. It is thick enough to eat as a dip, and the raisins and walnuts are a traditional touch, with dried mint adding its distinctive fragrance. Salting and draining the cucumber stops the yoghurt turning watery. It can be thinned with cold water to make a chilled soup.

**Prep:** 10 min · **Rest:** 30 min

### Equipment:

* Sieve
* Medium bowl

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

1. Put the diced cucumber in a sieve over a bowl with a pinch of the salt and leave for 10 minutes. Press down with a spoon to drain the excess water, then blot with kitchen paper.
2. In a medium bowl, stir the yoghurt with the garlic, 1 tbsp of the mint, the rest of the salt and the pepper until smooth.
3. Stir in the drained cucumber, raisins and half the walnuts.
4. Cover and chill for at least 30 minutes, so the flavours blend and the raisins soften.
5. Taste and adjust the salt, garlic and mint. The yoghurt should taste fresh, tangy and gently herbal.
6. Spoon into a serving bowl and top with the dill, the remaining mint and the remaining walnuts.

### Tips:

* Use Greek-style yoghurt. Thin yoghurt makes a runny dip.
* Crush the dried mint between your fingers to release its oil before adding.
* Add the garlic carefully, as raw garlic gets stronger as it sits.
* Add the walnuts at the end, so they stay crunchy.
* Chill the serving bowl as well, for a colder dish on a hot day.
* Add the mint just before serving, for the freshest flavour, and keep a little for the top.
* Squeeze the cucumber well, so the dip stays thick for several hours.

### Variations:

* Thin with 100 ml of cold water and add ice to make a cold soup.
* Swap the raisins for a few chopped dried apricots, or the walnuts for pistachios.
* Add a handful of chopped fresh mint or a little rose petal for a floral note.
* Stir in 1 tbsp of chopped spring onion or chives for a savoury kick.
* Use goat's or sheep's yoghurt for a stronger, tangier flavour.
* Use 1 tsp of ground cumin for a Middle Eastern note.

### Make ahead and storage:

* It keeps for 2 days in the fridge, covered. Stir before serving, as the cucumber will release some liquid.
* Do not freeze.
* Make it 2–3 hours ahead and chill, for the best flavour. Top with the walnuts and mint just before serving.

### To serve:

* Beside kebabs, rice dishes and stews, or as a dip with warm flatbread
* With a stew or kebab as a side, scooped up with warm flatbread, or as a cooling meze with olives and pickles.
* Drizzled with a little olive oil and sprinkled with dried mint.

### Notes:

* Persian meals are often served with a plate of fresh herbs, radishes, spring onions and walnuts alongside, and this dish belongs on that table.
* Soak the raisins in a little hot water for 5 minutes if they are very dry, then drain.$t$, 4, 'mast-o-khiar', 40, ARRAY['persian']::text[], ARRAY['dips-and-sauces','sides','vegetarian']::text[])
) AS v(n, title, description, difficulty, image, content, servings, slug, time, cuisines, categories);
--> statement-breakpoint
WITH taken AS (
  SELECT "publishedAt"::date AS d FROM "easy-and-tasty_recipe" WHERE "publishedAt" IS NOT NULL
  UNION SELECT "publishedAt"::date FROM "easy-and-tasty_article" WHERE "publishedAt" IS NOT NULL
), free AS (
  SELECT d::date AS d, row_number() OVER (ORDER BY d) - 1 AS rn, count(*) OVER () AS total
  FROM generate_series(date '2024-05-02', date '2026-12-12', interval '1 day') AS d
  WHERE d::date NOT IN (SELECT d FROM taken WHERE d IS NOT NULL)
), placed AS (
  SELECT n.*, f.d + time '09:00' + (n.n * 37 % 600) * interval '1 minute' AS at
  FROM "new_recipe" n
  JOIN free f ON f.rn = (n.n * (f.total - 1)) / 127
)
INSERT INTO "easy-and-tasty_recipe" ("title", "description", "difficulty", "image", "content", "servings", "slug", "time", "created_at", "publishedAt")
SELECT title, description, difficulty::"difficulty", image, content, servings, slug, time, at, at FROM placed
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO "easy-and-tasty_recipe_cuisine" ("cuisine_id", "recipe_id")
SELECT c.id, r.id FROM "new_recipe" n
JOIN "easy-and-tasty_recipe" r ON r.slug = n.slug
CROSS JOIN unnest(n.cuisines) AS s(slug)
JOIN "easy-and-tasty_cuisine" c ON c.slug = s.slug
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO "easy-and-tasty_recipe_category" ("category_id", "recipe_id")
SELECT c.id, r.id FROM "new_recipe" n
JOIN "easy-and-tasty_recipe" r ON r.slug = n.slug
CROSS JOIN unnest(n.categories) AS s(slug)
JOIN "easy-and-tasty_category" c ON c.slug = s.slug
ON CONFLICT DO NOTHING;
--> statement-breakpoint
UPDATE "easy-and-tasty_article" AS a SET "image" = v.image, "updatedAt" = now()
FROM (VALUES
  ('christmas-baking-day', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA7uP0m4gPjy2HMdTieVLzZqGXhcgUSJa9t04s'),
  ('winter-soups', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAJvCw3yqWEGKUIT1CnexfLsVlh79JwDXrcQq0'),
  ('lunches-that-travel', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA9ZJOdvjvfLurwOSjaqm1HW23JhlAGDB4N8d7'),
  ('sunday-roast', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAaiBgw1JM6NWLh8O0pKRzAoe7ilUEjTwIyC3b'),
  ('tapas-night', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAmvIiYQLm4OQxpB3SDaWbzsA1Y02w5lhXGnfR'),
  ('first-loaf-of-bread', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAZPMWx2sqOahjB4yCTw1XWmldUFJsL6NGoSxu'),
  ('how-to-cook-rice', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA7KKOjhgPjy2HMdTieVLzZqGXhcgUSJa9t04s'),
  ('freezing-and-reheating', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGA1G4VgQkAUX2B1juWKQdZyHemIAz9tgNbwVRf'),
  ('dumplings-around-the-world', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGApaCFrLHdH2bt4yJrGSDFxjvMgkAsZRIiqcn9'),
  ('cooking-temperatures', 'https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAR2Br0tzckjWz09XmZnfrFS6DvwhHT7qKt13s')
) AS v(slug, image)
WHERE a."slug" = v.slug AND a."image" IS NULL;
--> statement-breakpoint
-- Adds the recipes these articles left out until now. "@slug@" stands for a recipe id, which differs per
-- database. An article edited since it was imported no longer matches "before" and stays as it is.
DO $do$
DECLARE
  a record;
  r record;
BEGIN
  FOR a IN SELECT * FROM (VALUES
    ('christmas-baking-day', $t$[{"id":"intro","type":"markdown","content":"Baking four things for Christmas sounds like four days of work. Most of that time is dough sitting in the fridge, though, and doughs can rest at the same moment. With the plan below one person finishes in about five hours, with a proper break in the middle.\n\nEverything here keeps for at least five days in a tin, so you can do it the weekend before."},{"id":"plan","type":"markdown","content":"## The plan\n\n| Time | What to do | Oven |\n| --- | --- | --- |\n| 13:00 | Make the gingerbread dough and chill it | Off |\n| 13:20 | Make the mince pie pastry and chill it | Off |\n| 13:40 | Press the shortbread into its tin and chill | Heat to 160 °C |\n| 14:00 | Bake the shortbread, wash up, have some tea | 160 °C |\n| 14:45 | Roll and cut the gingerbread | Raise to 180 °C |\n| 15:00 | Bake the gingerbread in two batches | 180 °C |\n| 15:30 | Roll, fill and top the mince pies | Raise to 190 °C |\n| 16:00 | Bake the mince pies | 190 °C |\n| 16:30 | Ice the gingerbread and start the mulled wine | Off |\n\nThe order matters. The oven only ever gets hotter, so you never wait for it to cool down.\n\n## What to buy\n\nFor all three bakes you need about 1 kg plain flour, 600 g butter, 60 g fine semolina, 110 g caster sugar, 150 g dark brown sugar, 300 g icing sugar, 3 eggs, 80 g golden syrup, a 400 g jar of mincemeat, 1 orange, 1 lemon, 1 apple, ground ginger, cinnamon and cloves."},{"id":"tip","type":"callout","variant":"tip","title":"Baking with children","text":"Give them the gingerbread. The dough does not mind being handled, the cutters are fun, and icing keeps everyone busy while the pies are in the oven."},{"id":"gifts","type":"markdown","content":"## Packing it as a present\n\n* Let everything cool completely first. Warm biscuits make the box damp and go soft.\n* Pack gingerbread and shortbread separately. Shortbread picks up the smell of spice within a day.\n* Line a tin or box with baking paper and put the heaviest things at the bottom.\n* Add a note with the date and the allergens. All three contain wheat and milk; the gingerbread and mince pies also contain egg."},{"id":"drinks","type":"scrollable_recipes","heading":"Something warm to go with it","recipeFeed":{"mode":"specific","recipeIds":[@masala-chai@],"limit":1}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Baking four things for Christmas sounds like four days of work. Most of that time is dough sitting in the fridge, though, and doughs can rest at the same moment. With the plan below one person finishes in about five hours, with a proper break in the middle.\n\nEverything here keeps for at least five days in a tin, so you can do it the weekend before."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@gingerbread-biscuits@,@shortbread@,@mince-pies@],"limit":3}},{"id":"plan","type":"markdown","content":"## The plan\n\n| Time | What to do | Oven |\n| --- | --- | --- |\n| 13:00 | Make the gingerbread dough and chill it | Off |\n| 13:20 | Make the mince pie pastry and chill it | Off |\n| 13:40 | Press the shortbread into its tin and chill | Heat to 160 °C |\n| 14:00 | Bake the shortbread, wash up, have some tea | 160 °C |\n| 14:45 | Roll and cut the gingerbread | Raise to 180 °C |\n| 15:00 | Bake the gingerbread in two batches | 180 °C |\n| 15:30 | Roll, fill and top the mince pies | Raise to 190 °C |\n| 16:00 | Bake the mince pies | 190 °C |\n| 16:30 | Ice the gingerbread and start the mulled wine | Off |\n\nThe order matters. The oven only ever gets hotter, so you never wait for it to cool down.\n\n## What to buy\n\nFor all three bakes you need about 1 kg plain flour, 600 g butter, 60 g fine semolina, 110 g caster sugar, 150 g dark brown sugar, 300 g icing sugar, 3 eggs, 80 g golden syrup, a 400 g jar of mincemeat, 1 orange, 1 lemon, 1 apple, ground ginger, cinnamon and cloves."},{"id":"tip","type":"callout","variant":"tip","title":"Baking with children","text":"Give them the gingerbread. The dough does not mind being handled, the cutters are fun, and icing keeps everyone busy while the pies are in the oven."},{"id":"gifts","type":"markdown","content":"## Packing it as a present\n\n* Let everything cool completely first. Warm biscuits make the box damp and go soft.\n* Pack gingerbread and shortbread separately. Shortbread picks up the smell of spice within a day.\n* Line a tin or box with baking paper and put the heaviest things at the bottom.\n* Add a note with the date and the allergens. All three contain wheat and milk; the gingerbread and mince pies also contain egg."},{"id":"drinks","type":"scrollable_recipes","heading":"Something warm to go with it","recipeFeed":{"mode":"specific","recipeIds":[@mulled-wine@,@hot-chocolate@,@masala-chai@,@kanelbullar@],"limit":4}}]$t$),
    ('winter-soups', $t$[{"id":"intro","type":"markdown","content":"Soup is the most forgiving thing you can cook. It takes tired vegetables, it scales up without extra work, and most of it can go in the freezer. The recipes below go from a 40-minute lentil soup to a broth that simmers all afternoon."},{"id":"method","type":"markdown","content":"## Four things that improve any soup\n\n1. **Cook the onions longer than you think.** Ten minutes over medium heat gives sweetness you cannot add later.\n2. **Salt in stages.** A little with the onions and the rest at the end. Soup reduces as it simmers, so salt added early becomes stronger.\n3. **Finish with acid.** If a soup tastes flat but salty enough, it needs lemon juice or vinegar. Start with 1 teaspoon per litre.\n4. **Add contrast on top.** Toasted seeds, croutons, herbs or a spoonful of yoghurt make a smooth soup far less dull.\n\n## How to thicken it\n\n* **Blend a third of it** and stir that back in. This works for any soup with potato, beans or lentils.\n* **Simmer it without a lid** for 10 minutes more.\n* **Add a potato at the start.** One medium potato thickens about 1.5 litres.\n\n## What freezes and what does not\n\nLentil, bean and blended vegetable soups freeze for 3 months. Leave out cream, pasta and fresh herbs, and add them when you reheat: cream can split, and pasta turns to mush."},{"id":"more","type":"recipes_list","heading":"More for the soup pot","recipeFeed":{"mode":"specific","recipeIds":[@french-onion-soup@,@borscht@,@zurek@,@rosol@,@harira@],"limit":5}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Soup is the most forgiving thing you can cook. It takes tired vegetables, it scales up without extra work, and most of it can go in the freezer. The recipes below go from a 40-minute lentil soup to a broth that simmers all afternoon."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@butternut-squash-soup@,@mercimek-corbasi@,@caldo-verde@],"limit":3}},{"id":"method","type":"markdown","content":"## Four things that improve any soup\n\n1. **Cook the onions longer than you think.** Ten minutes over medium heat gives sweetness you cannot add later.\n2. **Salt in stages.** A little with the onions and the rest at the end. Soup reduces as it simmers, so salt added early becomes stronger.\n3. **Finish with acid.** If a soup tastes flat but salty enough, it needs lemon juice or vinegar. Start with 1 teaspoon per litre.\n4. **Add contrast on top.** Toasted seeds, croutons, herbs or a spoonful of yoghurt make a smooth soup far less dull.\n\n## How to thicken it\n\n* **Blend a third of it** and stir that back in. This works for any soup with potato, beans or lentils.\n* **Simmer it without a lid** for 10 minutes more.\n* **Add a potato at the start.** One medium potato thickens about 1.5 litres.\n\n## What freezes and what does not\n\nLentil, bean and blended vegetable soups freeze for 3 months. Leave out cream, pasta and fresh herbs, and add them when you reheat: cream can split, and pasta turns to mush."},{"id":"more","type":"recipes_list","heading":"More for the soup pot","recipeFeed":{"mode":"specific","recipeIds":[@french-onion-soup@,@borscht@,@zurek@,@rosol@,@harira@],"limit":5}}]$t$),
    ('lunches-that-travel', $t$[{"id":"intro","type":"markdown","content":"The problem with most packed lunches is water. Dressing wilts the leaves, tomato soaks the bread and hot rice steams in its box. Choose food that is happy to sit for a few hours, keep the wet parts separate, and lunch is something to look forward to."},{"id":"rules","type":"markdown","content":"## Pack it in the right order\n\n* **Dressing goes at the bottom or in its own jar.** Then sturdy things such as beans, potatoes or grains. Leaves go on top.\n* **Dry the bread's inside.** A layer of butter, mayonnaise or cheese keeps tomato and pickles from soaking in.\n* **Cool cooked food before closing the lid.** Trapped steam makes everything soggy, and warm boxes let bacteria grow.\n\n## Cook once on Sunday\n\n| Make | Use it for | Keeps in the fridge |\n| --- | --- | --- |\n| A tortilla | Wedges with salad, or a sandwich filling | 3 days |\n| Tabbouleh without the dressing | Side dish, wrap filling | 2 days |\n| Chana masala | Hot lunch in a flask | 3 days |\n| Hummus | Dip, or spread under roast vegetables | 4 days |"},{"id":"safety","type":"callout","variant":"warning","title":"Keep it below 5 °C","text":"Meat, fish, eggs, rice and dairy need an ice pack if there is no fridge at work. For a hot lunch, fill the flask with boiling water for 5 minutes first, empty it, then add the food while it is steaming."},{"id":"more","type":"recipes_list","heading":"More to pack","recipeFeed":{"mode":"specific","recipeIds":[@chana-masala@,@falafel@,@quiche-lorraine@,@granola@],"limit":4}}]$t$, $t$[{"id":"intro","type":"markdown","content":"The problem with most packed lunches is water. Dressing wilts the leaves, tomato soaks the bread and hot rice steams in its box. Choose food that is happy to sit for a few hours, keep the wet parts separate, and lunch is something to look forward to."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@tortilla-espanola@,@salade-nicoise@,@banh-mi@],"limit":3}},{"id":"rules","type":"markdown","content":"## Pack it in the right order\n\n* **Dressing goes at the bottom or in its own jar.** Then sturdy things such as beans, potatoes or grains. Leaves go on top.\n* **Dry the bread's inside.** A layer of butter, mayonnaise or cheese keeps tomato and pickles from soaking in.\n* **Cool cooked food before closing the lid.** Trapped steam makes everything soggy, and warm boxes let bacteria grow.\n\n## Cook once on Sunday\n\n| Make | Use it for | Keeps in the fridge |\n| --- | --- | --- |\n| A tortilla | Wedges with salad, or a sandwich filling | 3 days |\n| Tabbouleh without the dressing | Side dish, wrap filling | 2 days |\n| Chana masala | Hot lunch in a flask | 3 days |\n| Hummus | Dip, or spread under roast vegetables | 4 days |"},{"id":"safety","type":"callout","variant":"warning","title":"Keep it below 5 °C","text":"Meat, fish, eggs, rice and dairy need an ice pack if there is no fridge at work. For a hot lunch, fill the flask with boiling water for 5 minutes first, empty it, then add the food while it is steaming."},{"id":"more","type":"recipes_list","heading":"More to pack","recipeFeed":{"mode":"specific","recipeIds":[@tabbouleh@,@chana-masala@,@falafel@,@quiche-lorraine@,@granola@],"limit":5}}]$t$),
    ('sunday-roast', $t$[{"id":"intro","type":"markdown","content":"Nothing in a roast dinner is hard on its own. Getting it to the table together is the skill, and that comes down to one habit: decide when you want to eat, then work backwards."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@roast-leg-of-lamb@,@roast-chicken@,@beef-wellington@],"limit":3}},{"id":"schedule","type":"markdown","content":"## A schedule for lunch at 14:00\n\nThis one is for a 2 kg leg of lamb, cooked pink.\n\n| Time | Step |\n| --- | --- |\n| 11:00 | Take the lamb out of the fridge. Peel the potatoes |\n| 11:45 | Oven on at 220 °C |\n| 12:00 | Lamb in. After 20 minutes, turn down to 180 °C |\n| 12:35 | Boil the potatoes for 8 minutes, drain, shake to roughen the edges |\n| 12:50 | Potatoes into hot fat, on the shelf above the lamb |\n| 13:20 | Check the lamb: take it out at 55 °C and cover loosely with foil |\n| 13:25 | Oven up to 220 °C to crisp the potatoes |\n| 13:35 | Make the gravy in the roasting tin and steam the greens |\n| 13:55 | Carve |\n\nThe resting time is what makes it work. It frees the oven for the potatoes and leaves the hob clear for gravy.\n\n## Roast potatoes that crunch\n\nUse a floury variety such as Maris Piper or King Edward. Boil the pieces until the edges start to break, let them steam dry for 5 minutes, then roast in a single layer in 5 mm of hot fat for about 55 minutes, turning twice."},{"id":"faq","type":"faq","heading":"Roast questions","items":[{"question":"How much meat do I need per person?","answer":"Allow about 200 g of boneless meat or 350 g on the bone. A 2 kg leg of lamb or a 1.8 kg chicken feeds five to six people, or four with leftovers."},{"question":"Do I have to rest the meat?","answer":"Yes. During 15 to 20 minutes of resting the temperature evens out and less juice runs out when you carve. Cover it loosely; a tight wrap softens the crust."},{"question":"Can I make the gravy ahead?","answer":"Make a base the day before from roasted chicken wings, onion and stock. On the day, add it to the roasting tin to pick up the juices."}]},{"id":"more","type":"recipes_list","heading":"Sides, leftovers and dessert","recipeFeed":{"mode":"specific","recipeIds":[@ratatouille@,@shepherds-pie@,@chicken-pot-pie@,@sticky-toffee-pudding@],"limit":4}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Nothing in a roast dinner is hard on its own. Getting it to the table together is the skill, and that comes down to one habit: decide when you want to eat, then work backwards."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@roast-leg-of-lamb@,@roast-chicken@,@beef-wellington@],"limit":3}},{"id":"schedule","type":"markdown","content":"## A schedule for lunch at 14:00\n\nThis one is for a 2 kg leg of lamb, cooked pink.\n\n| Time | Step |\n| --- | --- |\n| 11:00 | Take the lamb out of the fridge. Peel the potatoes |\n| 11:45 | Oven on at 220 °C |\n| 12:00 | Lamb in. After 20 minutes, turn down to 180 °C |\n| 12:35 | Boil the potatoes for 8 minutes, drain, shake to roughen the edges |\n| 12:50 | Potatoes into hot fat, on the shelf above the lamb |\n| 13:20 | Check the lamb: take it out at 55 °C and cover loosely with foil |\n| 13:25 | Oven up to 220 °C to crisp the potatoes |\n| 13:35 | Make the gravy in the roasting tin and steam the greens |\n| 13:55 | Carve |\n\nThe resting time is what makes it work. It frees the oven for the potatoes and leaves the hob clear for gravy.\n\n## Roast potatoes that crunch\n\nUse a floury variety such as Maris Piper or King Edward. Boil the pieces until the edges start to break, let them steam dry for 5 minutes, then roast in a single layer in 5 mm of hot fat for about 55 minutes, turning twice."},{"id":"faq","type":"faq","heading":"Roast questions","items":[{"question":"How much meat do I need per person?","answer":"Allow about 200 g of boneless meat or 350 g on the bone. A 2 kg leg of lamb or a 1.8 kg chicken feeds five to six people, or four with leftovers."},{"question":"Do I have to rest the meat?","answer":"Yes. During 15 to 20 minutes of resting the temperature evens out and less juice runs out when you carve. Cover it loosely; a tight wrap softens the crust."},{"question":"Can I make the gravy ahead?","answer":"Make a base the day before from roasted chicken wings, onion and stock. On the day, add it to the roasting tin to pick up the juices."}]},{"id":"more","type":"recipes_list","heading":"Sides, leftovers and dessert","recipeFeed":{"mode":"specific","recipeIds":[@ratatouille@,@shepherds-pie@,@chicken-pot-pie@,@apple-pie@,@sticky-toffee-pudding@],"limit":5}}]$t$),
    ('tapas-night', $t$[{"id":"intro","type":"markdown","content":"Tapas suit a small kitchen, because nothing has to be ready at the same time. Put something cold on the table when people arrive, and bring the hot dishes as they are done.\n\nFor six people, count on three cooked dishes and three that only need opening or slicing."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@patatas-bravas@],"limit":1}},{"id":"plan","type":"markdown","content":"## Who does what, when\n\n* **The day before:** make the gazpacho and the bravas sauce. Bake a Basque cheesecake if you want dessert.\n* **Two hours before:** cook the tortilla. It is meant to be eaten at room temperature.\n* **When guests arrive:** pour the gazpacho into small glasses.\n* **During the evening:** roast the potatoes and serve them straight from the oven.\n\n## Good things that need no cooking\n\n* Manchego, cut into triangles, with quince paste\n* Jamón serrano or another dry-cured ham, at room temperature\n* Olives, warmed for 5 minutes in olive oil with orange zest\n* Toasted bread rubbed with garlic and ripe tomato, with salt and olive oil\n\n## How much to buy\n\nFor six people: 150 g ham, 250 g cheese, 300 g olives and two large loaves."},{"id":"more","type":"recipes_list","heading":"If you want a bigger table","recipeFeed":{"mode":"specific","recipeIds":[@paella@,@basque-cheesecake@,@churros@],"limit":3}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Tapas suit a small kitchen, because nothing has to be ready at the same time. Put something cold on the table when people arrive, and bring the hot dishes as they are done.\n\nFor six people, count on three cooked dishes and three that only need opening or slicing."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@patatas-bravas@,@tortilla-espanola@,@gazpacho@],"limit":3}},{"id":"plan","type":"markdown","content":"## Who does what, when\n\n* **The day before:** make the gazpacho and the bravas sauce. Bake a Basque cheesecake if you want dessert.\n* **Two hours before:** cook the tortilla. It is meant to be eaten at room temperature.\n* **When guests arrive:** pour the gazpacho into small glasses.\n* **During the evening:** roast the potatoes and serve them straight from the oven.\n\n## Good things that need no cooking\n\n* Manchego, cut into triangles, with quince paste\n* Jamón serrano or another dry-cured ham, at room temperature\n* Olives, warmed for 5 minutes in olive oil with orange zest\n* Toasted bread rubbed with garlic and ripe tomato, with salt and olive oil\n\n## How much to buy\n\nFor six people: 150 g ham, 250 g cheese, 300 g olives and two large loaves."},{"id":"more","type":"recipes_list","heading":"If you want a bigger table","recipeFeed":{"mode":"specific","recipeIds":[@paella@,@basque-cheesecake@,@churros@],"limit":3}}]$t$),
    ('first-loaf-of-bread', $t$[{"id":"intro","type":"markdown","content":"Bread has a reputation for being fussy. In practice it needs four ingredients and patience, and the dough tells you what it wants once you know the signs. Start with focaccia. It is wet, it is never kneaded, and it is supposed to look uneven."},{"id":"basics","type":"markdown","content":"## What each ingredient does\n\n* **Flour** gives structure. Bread flour has 12–14% protein, which makes a stretchier dough than plain flour.\n* **Water** decides the texture. 65 g of water per 100 g of flour is easy to handle. 80 g gives big holes and sticky hands.\n* **Yeast** makes gas. One 7 g sachet of fast-action yeast raises 500 g of flour in about an hour in a warm room.\n* **Salt** adds flavour and slows the yeast a little. Use 10 g per 500 g of flour.\n\n## Signs to look for\n\n1. **Kneaded enough:** a small piece stretches thin enough to let light through before it tears.\n2. **Risen enough:** the dough has doubled. A floured finger leaves a dent that fills back slowly.\n3. **Baked enough:** the base sounds hollow when tapped, and the centre reads 93–98 °C.\n\nWatch the dough and not the clock. At 18 °C it may need two hours to do what it does in 50 minutes at 26 °C."},{"id":"tip","type":"callout","variant":"tip","title":"Weigh the water too","text":"1 ml of water weighs 1 g. Putting the bowl on the scales and pouring is faster and more exact than reading a jug."},{"id":"faq","type":"faq","heading":"When it goes wrong","items":[{"question":"My dough did not rise.","answer":"Either the yeast is old or the room is cold. Move it somewhere around 25 °C, such as the oven with only the light on, and give it another hour. If nothing happens, the yeast is dead."},{"question":"The loaf is dense and gummy.","answer":"It probably needed a longer rise or a longer bake, or it was cut hot. The crumb goes on setting for about an hour out of the oven."},{"question":"Can I use plain flour?","answer":"Yes, for flatbreads and focaccia. Use about 5% less water, because plain flour absorbs less."}]},{"id":"more","type":"recipes_list","heading":"When you are ready for more","recipeFeed":{"mode":"specific","recipeIds":[@langos@],"limit":1}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Bread has a reputation for being fussy. In practice it needs four ingredients and patience, and the dough tells you what it wants once you know the signs. Start with focaccia. It is wet, it is never kneaded, and it is supposed to look uneven."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@focaccia@,@naan@,@cornbread@],"limit":3}},{"id":"basics","type":"markdown","content":"## What each ingredient does\n\n* **Flour** gives structure. Bread flour has 12–14% protein, which makes a stretchier dough than plain flour.\n* **Water** decides the texture. 65 g of water per 100 g of flour is easy to handle. 80 g gives big holes and sticky hands.\n* **Yeast** makes gas. One 7 g sachet of fast-action yeast raises 500 g of flour in about an hour in a warm room.\n* **Salt** adds flavour and slows the yeast a little. Use 10 g per 500 g of flour.\n\n## Signs to look for\n\n1. **Kneaded enough:** a small piece stretches thin enough to let light through before it tears.\n2. **Risen enough:** the dough has doubled. A floured finger leaves a dent that fills back slowly.\n3. **Baked enough:** the base sounds hollow when tapped, and the centre reads 93–98 °C.\n\nWatch the dough and not the clock. At 18 °C it may need two hours to do what it does in 50 minutes at 26 °C."},{"id":"tip","type":"callout","variant":"tip","title":"Weigh the water too","text":"1 ml of water weighs 1 g. Putting the bowl on the scales and pouring is faster and more exact than reading a jug."},{"id":"faq","type":"faq","heading":"When it goes wrong","items":[{"question":"My dough did not rise.","answer":"Either the yeast is old or the room is cold. Move it somewhere around 25 °C, such as the oven with only the light on, and give it another hour. If nothing happens, the yeast is dead."},{"question":"The loaf is dense and gummy.","answer":"It probably needed a longer rise or a longer bake, or it was cut hot. The crumb goes on setting for about an hour out of the oven."},{"question":"Can I use plain flour?","answer":"Yes, for flatbreads and focaccia. Use about 5% less water, because plain flour absorbs less."}]},{"id":"more","type":"recipes_list","heading":"When you are ready for more","recipeFeed":{"mode":"specific","recipeIds":[@simit@,@kanelbullar@,@injera@,@langos@],"limit":4}}]$t$),
    ('how-to-cook-rice', $t$[{"id":"intro","type":"markdown","content":"Good rice takes a pan with a tight lid, the right amount of water and ten minutes of leaving it alone. This is the absorption method: the rice drinks all the water, so there is nothing to drain."},{"id":"method","type":"markdown","content":"## The method\n\n1. Weigh 75 g of rice per person. Rinse it in a sieve until the water runs almost clear, and drain well.\n2. Put it in a pan with the water from the table and 1/2 teaspoon of salt per 300 g of rice.\n3. Bring to the boil without a lid, stir once, then cover and turn the heat to its lowest setting.\n4. Cook for the time in the table. Do not lift the lid.\n5. Take the pan off the heat and leave it covered for 10 minutes. Fluff with a fork.\n\n## Water and time\n\n| Rice | Water per 100 g | Time on low heat |\n| --- | --- | --- |\n| Basmati | 150 ml | 10 minutes |\n| Jasmine | 140 ml | 12 minutes |\n| Long grain | 170 ml | 15 minutes |\n| Sushi rice | 125 ml | 12 minutes |\n| Brown long grain | 220 ml | 30 minutes |\n\nThese are for a pan with a well-fitting lid. If your lid lets steam out, add 20 ml.\n\nRisotto and paella work differently. Their rice should not be rinsed, because the starch thickens the dish."},{"id":"safety","type":"callout","variant":"warning","title":"Leftover rice","text":"Cooked rice can carry bacteria that survive cooking. Spread leftovers on a plate so they cool fast, put them in the fridge within an hour, eat them within a day and reheat only once, until steaming hot."},{"id":"recipes","type":"recipes_list","heading":"Put it to use","subheading":"Fried rice is better with yesterday's rice","recipeFeed":{"mode":"specific","recipeIds":[@shrimp-fried-rice@,@kimchi-fried-rice@,@rice-and-peas@,@risotto@,@paella@],"limit":5}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Good rice takes a pan with a tight lid, the right amount of water and ten minutes of leaving it alone. This is the absorption method: the rice drinks all the water, so there is nothing to drain."},{"id":"method","type":"markdown","content":"## The method\n\n1. Weigh 75 g of rice per person. Rinse it in a sieve until the water runs almost clear, and drain well.\n2. Put it in a pan with the water from the table and 1/2 teaspoon of salt per 300 g of rice.\n3. Bring to the boil without a lid, stir once, then cover and turn the heat to its lowest setting.\n4. Cook for the time in the table. Do not lift the lid.\n5. Take the pan off the heat and leave it covered for 10 minutes. Fluff with a fork.\n\n## Water and time\n\n| Rice | Water per 100 g | Time on low heat |\n| --- | --- | --- |\n| Basmati | 150 ml | 10 minutes |\n| Jasmine | 140 ml | 12 minutes |\n| Long grain | 170 ml | 15 minutes |\n| Sushi rice | 125 ml | 12 minutes |\n| Brown long grain | 220 ml | 30 minutes |\n\nThese are for a pan with a well-fitting lid. If your lid lets steam out, add 20 ml.\n\nRisotto and paella work differently. Their rice should not be rinsed, because the starch thickens the dish."},{"id":"safety","type":"callout","variant":"warning","title":"Leftover rice","text":"Cooked rice can carry bacteria that survive cooking. Spread leftovers on a plate so they cool fast, put them in the fridge within an hour, eat them within a day and reheat only once, until steaming hot."},{"id":"recipes","type":"recipes_list","heading":"Put it to use","subheading":"Fried rice is better with yesterday's rice","recipeFeed":{"mode":"specific","recipeIds":[@nasi-goreng@,@shrimp-fried-rice@,@kimchi-fried-rice@,@rice-and-peas@,@risotto@,@paella@],"limit":6}}]$t$),
    ('freezing-and-reheating', $t$[{"id":"intro","type":"markdown","content":"A freezer stops food from spoiling, but it does not stop it from drying out. Pack things flat, tight and labelled, and a Tuesday dinner can be as easy as moving a box to the fridge on Monday night."},{"id":"table","type":"markdown","content":"## How long things keep at −18 °C\n\nFrozen food stays safe for longer than this. These are the times after which taste and texture suffer.\n\n| Food | Best within | Good to know |\n| --- | --- | --- |\n| Stews, curries, chilli | 3 months | Leave 2 cm of space, as liquid expands |\n| Blended soups | 3 months | Add cream when reheating |\n| Cooked meatballs | 3 months | Freeze on a tray first, then bag |\n| Bread, sliced | 3 months | Toast straight from frozen |\n| Cookie dough balls | 3 months | Bake from frozen, 2 minutes longer |\n| Raw dumplings | 2 months | Cook from frozen, do not thaw |\n| Cooked rice | 1 month | Freeze as soon as it is cool |\n\n## What to leave out\n\nSalad leaves, cucumber, boiled eggs, mayonnaise and dishes thickened only with soured cream all come out watery or split.\n\n## Cooling and thawing\n\n* Get cooked food into the fridge or freezer within 2 hours. Shallow boxes cool much faster than a full pot.\n* Thaw in the fridge overnight, not on the worktop. A 1 kg box of stew takes about 24 hours.\n* Never refreeze raw meat that has thawed. You can cook it and freeze the finished dish.\n\n## Reheating\n\nHeat food until it is steaming all the way through, 74 °C in the centre, and only once. Stir halfway in a microwave, which heats unevenly. Crisp things such as fried chicken and pastry belong in a 180 °C oven."},{"id":"tip","type":"callout","variant":"tip","title":"Freeze sauce flat","text":"Fill a freezer bag, press out the air and lay it flat on a tray. It takes a third of the space, and thaws in 20 minutes in a bowl of cold water."},{"id":"recipes","type":"recipes_list","heading":"Made for the freezer","recipeFeed":{"mode":"specific","recipeIds":[@lasagne@,@kottbullar@,@chili-con-carne@,@goulash@,@bigos@],"limit":5}}]$t$, $t$[{"id":"intro","type":"markdown","content":"A freezer stops food from spoiling, but it does not stop it from drying out. Pack things flat, tight and labelled, and a Tuesday dinner can be as easy as moving a box to the fridge on Monday night."},{"id":"table","type":"markdown","content":"## How long things keep at −18 °C\n\nFrozen food stays safe for longer than this. These are the times after which taste and texture suffer.\n\n| Food | Best within | Good to know |\n| --- | --- | --- |\n| Stews, curries, chilli | 3 months | Leave 2 cm of space, as liquid expands |\n| Blended soups | 3 months | Add cream when reheating |\n| Cooked meatballs | 3 months | Freeze on a tray first, then bag |\n| Bread, sliced | 3 months | Toast straight from frozen |\n| Cookie dough balls | 3 months | Bake from frozen, 2 minutes longer |\n| Raw dumplings | 2 months | Cook from frozen, do not thaw |\n| Cooked rice | 1 month | Freeze as soon as it is cool |\n\n## What to leave out\n\nSalad leaves, cucumber, boiled eggs, mayonnaise and dishes thickened only with soured cream all come out watery or split.\n\n## Cooling and thawing\n\n* Get cooked food into the fridge or freezer within 2 hours. Shallow boxes cool much faster than a full pot.\n* Thaw in the fridge overnight, not on the worktop. A 1 kg box of stew takes about 24 hours.\n* Never refreeze raw meat that has thawed. You can cook it and freeze the finished dish.\n\n## Reheating\n\nHeat food until it is steaming all the way through, 74 °C in the centre, and only once. Stir halfway in a microwave, which heats unevenly. Crisp things such as fried chicken and pastry belong in a 180 °C oven."},{"id":"tip","type":"callout","variant":"tip","title":"Freeze sauce flat","text":"Fill a freezer bag, press out the air and lay it flat on a tray. It takes a third of the space, and thaws in 20 minutes in a bowl of cold water."},{"id":"recipes","type":"recipes_list","heading":"Made for the freezer","recipeFeed":{"mode":"specific","recipeIds":[@lasagne@,@kottbullar@,@chili-con-carne@,@goulash@,@bigos@,@chocolate-chip-cookies@],"limit":6}}]$t$),
    ('dumplings-around-the-world', $t$[{"id":"intro","type":"markdown","content":"Wrap something savoury in dough and cook it. Nearly every cuisine arrived at that idea, and the differences are in the dough and the heat. Dumplings also reward company: with four people around a table, fifty are folded in half an hour."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@gyoza@,@pierogi@,@samosas@],"limit":3}},{"id":"compare","type":"markdown","content":"## Same idea, five ways\n\n| Dumpling | Dough | Filling | Cooked by |\n| --- | --- | --- | --- |\n| Gyoza | Thin wheat wrapper | Pork and cabbage | Frying, then steaming |\n| Pierogi | Soft dough with warm water | Potato and curd cheese | Boiling, then frying |\n| Samosas | Short, firm pastry | Spiced potato and peas | Deep-frying |\n| Empanadas | Pastry with lard or butter | Beef, onion and egg | Baking or frying |\n| Lumpia | Paper-thin wrapper | Pork and vegetables | Deep-frying |\n\n## Folding without leaks\n\n* **Use less filling than you want to.** One heaped teaspoon is enough for a 9 cm wrapper.\n* **Keep the filling cold and dry.** Squeeze salted cabbage, and let cooked fillings cool completely.\n* **Push the air out** before you seal. Trapped air expands and bursts the seam.\n* **Wet only one edge.** Water on both sides makes them slide.\n\nFreeze them on a tray, not touching, for 2 hours. After that they can share a bag."},{"id":"more","type":"recipes_list","heading":"Keep folding","recipeFeed":{"mode":"specific","recipeIds":[@empanadas@,@lumpia-shanghai@,@tequenos@],"limit":3}}]$t$, $t$[{"id":"intro","type":"markdown","content":"Wrap something savoury in dough and cook it. Nearly every cuisine arrived at that idea, and the differences are in the dough and the heat. Dumplings also reward company: with four people around a table, fifty are folded in half an hour."},{"id":"recipes","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@gyoza@,@pierogi@,@samosas@],"limit":3}},{"id":"compare","type":"markdown","content":"## Same idea, five ways\n\n| Dumpling | Dough | Filling | Cooked by |\n| --- | --- | --- | --- |\n| Gyoza | Thin wheat wrapper | Pork and cabbage | Frying, then steaming |\n| Pierogi | Soft dough with warm water | Potato and curd cheese | Boiling, then frying |\n| Samosas | Short, firm pastry | Spiced potato and peas | Deep-frying |\n| Empanadas | Pastry with lard or butter | Beef, onion and egg | Baking or frying |\n| Lumpia | Paper-thin wrapper | Pork and vegetables | Deep-frying |\n\n## Folding without leaks\n\n* **Use less filling than you want to.** One heaped teaspoon is enough for a 9 cm wrapper.\n* **Keep the filling cold and dry.** Squeeze salted cabbage, and let cooked fillings cool completely.\n* **Push the air out** before you seal. Trapped air expands and bursts the seam.\n* **Wet only one edge.** Water on both sides makes them slide.\n\nFreeze them on a tray, not touching, for 2 hours. After that they can share a bag."},{"id":"more","type":"recipes_list","heading":"Keep folding","recipeFeed":{"mode":"specific","recipeIds":[@empanadas@,@lumpia-shanghai@,@tequenos@,@fresh-spring-rolls@],"limit":4}}]$t$),
    ('vegetarian', $t$[{"id":"intro","type":"markdown","content":"Vegetarian food is most satisfying when it was never meant to have meat in it. These dishes come from kitchens in India, the Levant, Ethiopia and the Mediterranean, where beans, eggs and vegetables have always been the main event."},{"id":"mains","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@chana-masala@,@shakshuka@,@black-bean-burger@],"limit":3}},{"id":"dinners","type":"recipes_list","heading":"Dinners","recipeFeed":{"mode":"specific","recipeIds":[@palak-paneer@,@misir-wot@,@vegetable-couscous@,@falafel@,@ratatouille@,@spanakopita@,@dum-aloo@],"limit":7}},{"id":"protein","type":"markdown","content":"## Protein per 100 g, as eaten\n\n| Food | Protein |\n| --- | --- |\n| Paneer or halloumi | 18–22 g |\n| Firm tofu | 12–15 g |\n| Eggs | 13 g |\n| Cooked lentils | 9 g |\n| Cooked chickpeas | 7–9 g |\n| Greek yoghurt | 9 g |\n\nA bowl of lentils with yoghurt and bread is easily 25 g.\n\n## Making vegetables taste of more\n\n* **Brown them.** A 220 °C oven and space on the tray do more than any spice mix.\n* **Add savoury depth** with soy sauce, tomato purée, miso or dried mushrooms.\n* **Finish with acid and fat:** lemon and olive oil, or vinegar and yoghurt."},{"id":"light","type":"scrollable_recipes","heading":"Soups, salads and dips","recipeFeed":{"mode":"specific","recipeIds":[@fattoush@,@hummus@,@baba-ganoush@,@muhammara@],"limit":4}},{"id":"note","type":"callout","variant":"note","title":"Check your cheese","text":"Parmesan, Gruyère and some other hard cheeses are made with animal rennet. If you avoid it, look for a vegetarian label."}]$t$, $t$[{"id":"intro","type":"markdown","content":"Vegetarian food is most satisfying when it was never meant to have meat in it. These dishes come from kitchens in India, the Levant, Ethiopia and the Mediterranean, where beans, eggs and vegetables have always been the main event."},{"id":"mains","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@chana-masala@,@shakshuka@,@black-bean-burger@],"limit":3}},{"id":"dinners","type":"recipes_list","heading":"Dinners","recipeFeed":{"mode":"specific","recipeIds":[@palak-paneer@,@misir-wot@,@vegetable-couscous@,@falafel@,@ratatouille@,@spanakopita@,@dum-aloo@,@tortilla-espanola@],"limit":8}},{"id":"protein","type":"markdown","content":"## Protein per 100 g, as eaten\n\n| Food | Protein |\n| --- | --- |\n| Paneer or halloumi | 18–22 g |\n| Firm tofu | 12–15 g |\n| Eggs | 13 g |\n| Cooked lentils | 9 g |\n| Cooked chickpeas | 7–9 g |\n| Greek yoghurt | 9 g |\n\nA bowl of lentils with yoghurt and bread is easily 25 g.\n\n## Making vegetables taste of more\n\n* **Brown them.** A 220 °C oven and space on the tray do more than any spice mix.\n* **Add savoury depth** with soy sauce, tomato purée, miso or dried mushrooms.\n* **Finish with acid and fat:** lemon and olive oil, or vinegar and yoghurt."},{"id":"light","type":"scrollable_recipes","heading":"Soups, salads and dips","recipeFeed":{"mode":"specific","recipeIds":[@mercimek-corbasi@,@butternut-squash-soup@,@gazpacho@,@tabbouleh@,@fattoush@,@hummus@,@baba-ganoush@,@muhammara@],"limit":8}},{"id":"note","type":"callout","variant":"note","title":"Check your cheese","text":"Parmesan, Gruyère and some other hard cheeses are made with animal rennet. If you avoid it, look for a vegetarian label."}]$t$),
    ('baking', $t$[{"id":"intro","type":"markdown","content":"Cooking forgives; baking measures. Get a set of digital scales, trust the grams, and most of the mystery disappears.\n\nIf you are new to it, begin with [banana bread](/recipe/banana-bread) or shortbread. For yeast, read [Bread for Beginners](/first-loaf-of-bread) first."},{"id":"bread","type":"recipes_group","taxonomy":"categories","slug":"bread"},{"id":"rules","type":"markdown","content":"## Before you start\n\n* **Butter and eggs at room temperature** for cakes, cold butter for pastry. It matters more than the brand.\n* **Heat the oven for 20 minutes.** The light goes off when the air is hot, not the walls.\n* **Our temperatures are for a conventional oven.** For a fan oven, go 20 °C lower.\n* **Use the middle shelf** unless a recipe says otherwise.\n* **Wait before cutting.** Cakes need an hour, bread an hour, custard tarts five minutes."},{"id":"biscuits","type":"recipes_group","taxonomy":"categories","slug":"biscuits-and-cookies"},{"id":"cakes","type":"recipes_group","taxonomy":"categories","slug":"cakes"}]$t$, $t$[{"id":"intro","type":"markdown","content":"Cooking forgives; baking measures. Get a set of digital scales, trust the grams, and most of the mystery disappears.\n\nIf you are new to it, begin with [banana bread](/recipe/banana-bread) or [shortbread](/recipe/shortbread). For yeast, read [Bread for Beginners](/first-loaf-of-bread) first."},{"id":"start","type":"recipe_grid","offset":0,"limit":3,"recipeFeed":{"mode":"specific","recipeIds":[@chocolate-chip-cookies@,@focaccia@,@apple-pie@],"limit":3}},{"id":"bread","type":"recipes_group","taxonomy":"categories","slug":"bread"},{"id":"rules","type":"markdown","content":"## Before you start\n\n* **Butter and eggs at room temperature** for cakes, cold butter for pastry. It matters more than the brand.\n* **Heat the oven for 20 minutes.** The light goes off when the air is hot, not the walls.\n* **Our temperatures are for a conventional oven.** For a fan oven, go 20 °C lower.\n* **Use the middle shelf** unless a recipe says otherwise.\n* **Wait before cutting.** Cakes need an hour, bread an hour, custard tarts five minutes."},{"id":"biscuits","type":"recipes_group","taxonomy":"categories","slug":"biscuits-and-cookies"},{"id":"cakes","type":"recipes_group","taxonomy":"categories","slug":"cakes"}]$t$),
    ('around-the-world', $t$[{"id":"intro","type":"markdown","content":"You do not need forty jars to cook food from another country. Most cuisines rest on a handful of ingredients that turn up again and again. Buy those, cook three dishes, and you will use them up."},{"id":"starters","type":"recipe_carousel","recipeFeed":{"mode":"specific","recipeIds":[@moqueca@,@kottbullar@],"limit":2}},{"id":"pantry","type":"markdown","content":"## What to buy first\n\n| Cuisine | Start with | Cook this |\n| --- | --- | --- |\n| Turkish | Pul biber, sumac, pomegranate molasses | Lahmacun |\n| Vietnamese | Fish sauce, rice paper, lemongrass | Fresh spring rolls |\n| Indonesian | Kecap manis, shrimp paste, sambal | Nasi goreng |\n| Indian | Cumin, coriander, turmeric, garam masala | [Chana masala](/recipe/chana-masala) |\n| Korean | Gochujang, gochugaru, sesame oil | [Bibimbap](/recipe/bibimbap) |\n| Ethiopian | Berbere, teff flour | [Misir wot](/recipe/misir-wot) |\n| Polish | Dried mushrooms, marjoram, soured cream | [Żurek](/recipe/zurek) |\n\nWhole spices keep for about two years, and ground ones for six months. Buy small bags."},{"id":"cuisines","type":"taxonomy_grid","heading":"Pick a cuisine","subheading":"Every one opens a list of its recipes","taxonomy":"cuisines","limit":24},{"id":"spanish","type":"recipes_group","taxonomy":"cuisines","slug":"spanish"}]$t$, $t$[{"id":"intro","type":"markdown","content":"You do not need forty jars to cook food from another country. Most cuisines rest on a handful of ingredients that turn up again and again. Buy those, cook three dishes, and you will use them up."},{"id":"starters","type":"recipe_carousel","recipeFeed":{"mode":"specific","recipeIds":[@lahmacun@,@moqueca@,@nasi-goreng@,@kottbullar@,@banh-mi@,@injera@],"limit":6}},{"id":"pantry","type":"markdown","content":"## What to buy first\n\n| Cuisine | Start with | Cook this |\n| --- | --- | --- |\n| Turkish | Pul biber, sumac, pomegranate molasses | [Lahmacun](/recipe/lahmacun) |\n| Vietnamese | Fish sauce, rice paper, lemongrass | [Fresh spring rolls](/recipe/fresh-spring-rolls) |\n| Indonesian | Kecap manis, shrimp paste, sambal | [Nasi goreng](/recipe/nasi-goreng) |\n| Indian | Cumin, coriander, turmeric, garam masala | [Chana masala](/recipe/chana-masala) |\n| Korean | Gochujang, gochugaru, sesame oil | [Bibimbap](/recipe/bibimbap) |\n| Ethiopian | Berbere, teff flour | [Misir wot](/recipe/misir-wot) |\n| Polish | Dried mushrooms, marjoram, soured cream | [Żurek](/recipe/zurek) |\n\nWhole spices keep for about two years, and ground ones for six months. Buy small bags."},{"id":"cuisines","type":"taxonomy_grid","heading":"Pick a cuisine","subheading":"Every one opens a list of its recipes","taxonomy":"cuisines","limit":24},{"id":"spanish","type":"recipes_group","taxonomy":"cuisines","slug":"spanish"}]$t$),
    ('start-here', $t$[{"id":"intro","type":"markdown","content":"You can cook most of this site with one good knife, two pans and a set of scales. Below are six dishes in order. Each one teaches something that the next one uses."},{"id":"kit","type":"markdown","content":"## What you need\n\n* A cook's knife with a blade of about 20 cm, and a chopping board that does not slide\n* A 28 cm frying pan and a 3-litre pan with a lid\n* Digital scales. All our recipes are in grams and millilitres\n* A baking tray, a wooden spoon, a colander and a set of measuring spoons\n\nA thermometer, a stick blender and a cast-iron pan are good second purchases."},{"id":"first","type":"recipes_list","heading":"Six recipes, in this order","subheading":"Emulsifying, seasoning, browning, roasting, simmering and baking","recipeFeed":{"mode":"specific","recipeIds":[@cacio-e-pepe@,@french-omelette@,@baked-salmon@,@chana-masala@,@banana-bread@],"limit":5}},{"id":"habits","type":"markdown","content":"## Five habits that help from day one\n\n1. Read the whole recipe before you turn anything on.\n2. Measure and chop everything first. It is slower, and much calmer.\n3. Taste as you go, and add salt a little at a time.\n4. Dry meat and vegetables before they hit the pan. Wet food steams.\n5. Clear up while things simmer."},{"id":"site","type":"faq","heading":"Using the recipes","items":[{"question":"Can I change the number of servings?","answer":"Yes. Use the plus and minus buttons above the ingredients and the quantities change with them. Cooking times do not scale, so check a bigger batch by eye."},{"question":"What does cook mode do?","answer":"It shows one step at a time in large text, keeps the screen on, and turns the times in each step into timers you can start with a tap."},{"question":"How big is a spoon?","answer":"A tablespoon is 15 ml and a teaspoon is 5 ml, always level. For anything where it matters, we also give the weight."}]},{"id":"next","type":"articles_list","heading":"Read next","articleFeed":{"mode":"most_recent","articleIds":[],"limit":3}}]$t$, $t$[{"id":"intro","type":"markdown","content":"You can cook most of this site with one good knife, two pans and a set of scales. Below are six dishes in order. Each one teaches something that the next one uses."},{"id":"kit","type":"markdown","content":"## What you need\n\n* A cook's knife with a blade of about 20 cm, and a chopping board that does not slide\n* A 28 cm frying pan and a 3-litre pan with a lid\n* Digital scales. All our recipes are in grams and millilitres\n* A baking tray, a wooden spoon, a colander and a set of measuring spoons\n\nA thermometer, a stick blender and a cast-iron pan are good second purchases."},{"id":"first","type":"recipes_list","heading":"Six recipes, in this order","subheading":"Emulsifying, seasoning, browning, roasting, simmering and baking","recipeFeed":{"mode":"specific","recipeIds":[@caesar-salad@,@cacio-e-pepe@,@french-omelette@,@baked-salmon@,@chana-masala@,@banana-bread@],"limit":6}},{"id":"habits","type":"markdown","content":"## Five habits that help from day one\n\n1. Read the whole recipe before you turn anything on.\n2. Measure and chop everything first. It is slower, and much calmer.\n3. Taste as you go, and add salt a little at a time.\n4. Dry meat and vegetables before they hit the pan. Wet food steams.\n5. Clear up while things simmer."},{"id":"site","type":"faq","heading":"Using the recipes","items":[{"question":"Can I change the number of servings?","answer":"Yes. Use the plus and minus buttons above the ingredients and the quantities change with them. Cooking times do not scale, so check a bigger batch by eye."},{"question":"What does cook mode do?","answer":"It shows one step at a time in large text, keeps the screen on, and turns the times in each step into timers you can start with a tap."},{"question":"How big is a spoon?","answer":"A tablespoon is 15 ml and a teaspoon is 5 ml, always level. For anything where it matters, we also give the weight."}]},{"id":"next","type":"articles_list","heading":"Read next","articleFeed":{"mode":"most_recent","articleIds":[],"limit":3}}]$t$)
  ) AS v(slug, before, after)
  LOOP
    FOR r IN SELECT "id", "slug" FROM "easy-and-tasty_recipe" LOOP
      a.before := replace(a.before, '@' || r.slug || '@', r.id::text);
      a.after := replace(a.after, '@' || r.slug || '@', r.id::text);
    END LOOP;
    IF a.after !~ '@[a-z0-9-]+@' THEN
      UPDATE "easy-and-tasty_article" SET "content" = a.after, "updatedAt" = now()
      WHERE "slug" = a.slug AND "content" = a.before;
    END IF;
  END LOOP;
END
$do$;
