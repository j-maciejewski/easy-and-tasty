import type { users } from "@/server/db/schema";

import { seedImage } from "./images";

export const USERS: (typeof users.$inferInsert & { password: string })[] = [
  {
    id: "1",
    name: "Allen Brown",
    email: "test1@mail.com",
    password: "Test1234.",
    role: "owner",
  },
  {
    id: "2",
    name: "Joann Osinski",
    email: "test2@mail.com",
    password: "Test1234.",
  },
  {
    id: "3",
    name: "Marcella Huels",
    email: "test3@mail.com",
    password: "Test1234.",
  },
  {
    id: "4",
    name: "Nora Whitfield",
    email: "test4@mail.com",
    password: "Test1234.",
    role: "editor",
  },
];

export const CUISINES = [
  {
    id: 1,
    name: "Italian",
    description:
      "Known for pasta, pizza, and rich sauces like marinara and pesto.",
    slug: "italian",
  },
  {
    id: 2,
    name: "Chinese",
    description:
      "Famous for stir-fries, dumplings, and a balance of sweet and savory flavors.",
    slug: "chinese",
  },
  {
    id: 3,
    name: "Mexican",
    description: "Spicy and flavorful dishes like tacos, burritos, and salsas.",
    slug: "mexican",
  },
  {
    id: 4,
    name: "Indian",
    description:
      "Rich, aromatic spices used in curries, biryanis, and tandoori dishes.",
    slug: "indian",
  },
  {
    id: 5,
    name: "Japanese",
    description:
      "Fresh ingredients in sushi, ramen, and tempura, with an emphasis on simplicity.",
    slug: "japanese",
  },
  {
    id: 6,
    name: "Thai",
    description:
      "Famous for its balance of sweet, sour, salty, and spicy flavors in dishes like pad Thai and curries.",
    slug: "thai",
  },
  {
    id: 7,
    name: "French",
    description:
      "Sophisticated cuisine known for techniques like sautéing and sauces like béchamel and hollandaise.",
    slug: "french",
  },
  {
    id: 8,
    name: "Spanish",
    description:
      "Known for tapas, paella, and the use of olive oil and fresh seafood.",
    slug: "spanish",
  },
  {
    id: 9,
    name: "Greek",
    description:
      "Mediterranean cuisine rich in olive oil, herbs, lamb, and dishes like moussaka and souvlaki.",
    slug: "greek",
  },
  {
    id: 10,
    name: "Korean",
    description:
      "Spicy, fermented flavors in dishes like kimchi, bibimbap, and Korean BBQ.",
    slug: "korean",
  },
  {
    id: 11,
    name: "Vietnamese",
    description:
      "Light, fresh flavors with an emphasis on herbs, in dishes like pho and spring rolls.",
    slug: "vietnamese",
  },
  {
    id: 12,
    name: "Lebanese",
    description:
      "Middle Eastern cuisine with dishes like hummus, falafel, and kebabs.",
    slug: "lebanese",
  },
  {
    id: 13,
    name: "Turkish",
    description:
      "Known for kebabs, mezes, and baklava, with a balance of sweet and savory.",
    slug: "turkish",
  },
  {
    id: 14,
    name: "American",
    description:
      "A melting pot of global influences, known for burgers, steaks, and BBQ.",
    slug: "american",
  },
  {
    id: 15,
    name: "Brazilian",
    description:
      "Famous for grilled meats, stews like feijoada, and tropical flavors.",
    slug: "brazilian",
  },
  {
    id: 16,
    name: "Russian",
    description:
      "Known for hearty dishes like borscht, beef stroganoff, and pelmeni.",
    slug: "russian",
  },
  {
    id: 17,
    name: "Venezuelan",
    description:
      "Famous for arepas, pabellón criollo, and rich flavors influenced by indigenous, African, and Spanish traditions.",
    slug: "venezuelan",
  },
  {
    id: 18,
    name: "West African",
    description:
      "Known for bold flavors, rich stews, and staple ingredients like yams, plantains, and peanuts.",
    slug: "west-african",
  },
  {
    id: 19,
    name: "Indonesian",
    description:
      "A diverse cuisine featuring bold spices, rich curries, satays, and staple ingredients like rice and coconut.",
    slug: "indonesian",
  },
  {
    id: 20,
    name: "British",
    description:
      "Comforting classics like fish and chips, pies, roasts, and afternoon tea bakes.",
    slug: "british",
  },
  {
    id: 21,
    name: "Hungarian",
    description:
      "Hearty dishes built on sweet and smoky paprika, like goulash and paprikash.",
    slug: "hungarian",
  },
  {
    id: 22,
    name: "German",
    description:
      "Robust fare featuring sausages, sauerkraut, noodles, and rich cakes.",
    slug: "german",
  },
  {
    id: 23,
    name: "Polish",
    description:
      "Hearty, home-style cooking known for pierogi, bigos, żurek, and sernik.",
    slug: "polish",
  },
  {
    id: 24,
    name: "Peruvian",
    description:
      "A fusion of Andean, Spanish, and Asian influences, famous for ceviche and ají peppers.",
    slug: "peruvian",
  },
  {
    id: 25,
    name: "Argentine",
    description:
      "Celebrated for grilled beef, chimichurri, empanadas, and dulce de leche.",
    slug: "argentine",
  },
  {
    id: 26,
    name: "Moroccan",
    description:
      "Fragrant tagines, couscous, and spice blends like ras el hanout.",
    slug: "moroccan",
  },
  {
    id: 27,
    name: "Ethiopian",
    description:
      "Richly spiced stews called wots, served with spongy injera flatbread.",
    slug: "ethiopian",
  },
  {
    id: 28,
    name: "Jamaican",
    description:
      "Bold Caribbean flavors with jerk spice, scotch bonnets, allspice, and coconut.",
    slug: "jamaican",
  },
  {
    id: 29,
    name: "Filipino",
    description:
      "A tangy, savory cuisine of adobo, pancit, and lumpia with Spanish and Chinese roots.",
    slug: "filipino",
  },
  {
    id: 30,
    name: "Portuguese",
    description:
      "Atlantic seafood, garlicky soups, smoky chouriço and custard tarts.",
    slug: "portuguese",
  },
  {
    id: 31,
    name: "Swedish",
    description:
      "Meatballs with lingonberries, cured fish and cardamom buns for coffee breaks.",
    slug: "swedish",
  },
  {
    id: 32,
    name: "Georgian",
    description:
      "Cheese breads, soup dumplings and stews with walnuts, herbs and garlic.",
    slug: "georgian",
  },
  {
    id: 33,
    name: "Persian",
    description:
      "Saffron rice with a crisp crust, herb stews and grilled kebabs.",
    slug: "persian",
  },
];

export const CATEGORIES = [
  {
    id: 1,
    name: "Breakfast",
    description:
      "Meals typically eaten in the morning, like eggs and pancakes.",
    slug: "breakfast",
  },
  {
    id: 2,
    name: "Lunch",
    description: "A midday meal, usually lighter than dinner.",
    slug: "lunch",
  },
  {
    id: 3,
    name: "Dinner",
    description: "The main meal of the day, often eaten in the evening.",
    slug: "dinner",
  },
  {
    id: 4,
    name: "Biscuits and Cookies",
    description: "Sweet, baked treats, often crunchy or soft.",
    slug: "biscuits-and-cookies",
  },
  {
    id: 5,
    name: "Pancakes",
    description: "Flat cakes made from batter, often served with syrup.",
    slug: "pancakes",
  },
  {
    id: 6,
    name: "Sandwiches, Wraps and Rolls",
    description:
      "Quick, handheld meals with fillings like meat, cheese, or veggies.",
    slug: "sandwiches-wraps-and-rolls",
  },
  {
    id: 7,
    name: "Appetisers",
    description:
      "Small dishes served before the main course to stimulate appetite.",
    slug: "appetisers",
  },
  {
    id: 8,
    name: "Soups",
    description:
      "Liquid-based dishes, often served hot and made from broth or vegetables.",
    slug: "soups",
  },
  {
    id: 9,
    name: "Salads",
    description:
      "Cold dishes made with raw or cooked vegetables, often with dressings.",
    slug: "salads",
  },
  {
    id: 10,
    name: "Sides",
    description: "Complementary dishes served alongside main courses.",
    slug: "sides",
  },
  {
    id: 11,
    name: "Snacks",
    description: "Small, light foods eaten between meals for quick energy.",
    slug: "snacks",
  },
  {
    id: 12,
    name: "Burgers",
    description:
      "Sandwiches with a patty, typically beef, served with various toppings.",
    slug: "burgers",
  },
  {
    id: 13,
    name: "Pizza",
    description:
      "Flatbreads topped with sauce, cheese, and various toppings, baked to perfection.",
    slug: "pizza",
  },
  {
    id: 14,
    name: "Pies",
    description:
      "Savory or sweet dishes baked with a pastry crust, filled with meat or fruit.",
    slug: "pies",
  },
  {
    id: 15,
    name: "Desserts",
    description: "Sweet dishes served after meals, like cakes or ice cream.",
    slug: "desserts",
  },
  {
    id: 16,
    name: "Mince",
    description: "Ground meat dishes, often used in a variety of recipes.",
    slug: "mince",
  },
  {
    id: 17,
    name: "Lamb",
    description: "Dishes made from lamb meat, often roasted or grilled.",
    slug: "lamb",
  },
  {
    id: 18,
    name: "Chicken",
    description:
      "Poultry-based dishes, versatile and used in many global cuisines.",
    slug: "chicken",
  },
  {
    id: 19,
    name: "Seafood",
    description: "Dishes made with fish, shrimp, or other oceanic ingredients.",
    slug: "seafood",
  },
  {
    id: 20,
    name: "Rice",
    description:
      "Dishes centered around cooked rice, a staple in many cultures.",
    slug: "rice",
  },
  {
    id: 21,
    name: "Pasta",
    description:
      "Italian-style dishes made with pasta and sauces, often tomato-based.",
    slug: "pasta",
  },
  {
    id: 22,
    name: "Pork",
    description: "Dishes made from pork, including roasts, ribs, and bacon.",
    slug: "pork",
  },
  {
    id: 23,
    name: "Sausages",
    description: "Ground meat encased in skin, often grilled or fried.",
    slug: "sausages",
  },
  {
    id: 24,
    name: "Beef",
    description:
      "Dishes made with cuts of beef, often roasted, grilled, or stewed.",
    slug: "beef",
  },
  {
    id: 25,
    name: "Bread",
    description: "Baked goods made from dough, a staple in many meals.",
    slug: "bread",
  },
  {
    id: 26,
    name: "Stews",
    description:
      "Slow-simmered dishes of meat, beans, or vegetables in a rich sauce.",
    slug: "stews",
  },
  {
    id: 27,
    name: "Noodles",
    description:
      "Noodle dishes from around the world, from soups to stir-fries.",
    slug: "noodles",
  },
  {
    id: 28,
    name: "Drinks",
    description: "Hot and cold drinks, from spiced teas to refreshing coolers.",
    slug: "drinks",
  },
  {
    id: 29,
    name: "Dips and Sauces",
    description:
      "Dips, spreads, and sauces to serve with bread, vegetables, or mains.",
    slug: "dips-and-sauces",
  },
  {
    id: 30,
    name: "Cakes",
    description:
      "Layer cakes, sponges, and cheesecakes for celebrations and teatime.",
    slug: "cakes",
  },
  {
    id: 31,
    name: "Vegetarian",
    description: "Dishes without meat or fish, from quick lunches to dinners.",
    slug: "vegetarian",
  },
  {
    id: 32,
    name: "Dumplings",
    description: "Filled and unfilled dumplings, boiled, steamed or fried.",
    slug: "dumplings",
  },
  {
    id: 33,
    name: "Grill and Barbecue",
    description: "Skewers, steaks and marinated meats for high heat and smoke.",
    slug: "grill-and-barbecue",
  },
  {
    id: 34,
    name: "Beans and Lentils",
    description: "Soups, stews and dips built on beans, lentils and chickpeas.",
    slug: "beans-and-lentils",
  },
];

export const RECIPES = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    description:
      "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/spaghetti-carbonara.webp"),
    content:
      "Carbonara is the Roman classic of pasta, cured pork, eggs and hard cheese, with no cream anywhere near it. The sauce is made off the heat from egg yolks, Pecorino and starchy pasta water, which turns glossy and clings to every strand instead of scrambling. Work quickly once the pasta is drained and the dish takes less time than the pasta needs to cook.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n* Large pot\n* Large frying pan or sauté pan\n* Medium mixing bowl\n* Tongs and a microplane or fine grater\n\n### Ingredients:\n**For the pasta:**\n* 200 g spaghetti\n* 1 tbsp (20 g) fine salt for the pasta water\n* 1 tsp black peppercorns, coarsely crushed\n\n**For the sauce:**\n* 120 g guanciale (or pancetta), cut into 1 cm strips\n* 2 whole large eggs, at room temperature\n* 2 large egg yolks, at room temperature\n* 50 g Pecorino Romano, finely grated, plus extra to serve\n* 20 g Parmesan, finely grated\n* Freshly ground black pepper\n\n### Instructions:\n1. Bring 2 litres of water to the boil in a large pot and add the salt. Set a mixing bowl and a ladle next to the hob. Take the eggs out of the fridge 20 minutes ahead so they do not cool the pasta.\n2. Whisk the whole eggs, yolks, Pecorino, Parmesan and plenty of black pepper in the bowl into a thick, pale paste. It should look like loose mustard.\n3. Put the guanciale in a cold frying pan and set it over medium-low heat. Cook for 8–10 minutes, stirring now and then, until the fat has rendered and the pieces are golden and crisp at the edges but still slightly chewy in the middle.\n4. Meanwhile, cook the spaghetti in the boiling water for 1 minute less than the packet time, usually 8–9 minutes, until very firm to the bite.\n5. Toast the crushed peppercorns in the guanciale pan for 30 seconds, then take the pan off the heat. Ladle about 100 ml of pasta water into the pan to stop the cooking and build the base of the sauce.\n6. Lift the spaghetti straight from the pot into the pan with tongs, letting a little water come with it. Toss over low heat for 30 seconds so the pasta absorbs the fat. Reserve another 150 ml of pasta water, then drain the rest.\n7. Take the pan fully off the heat and let it sit for 1 minute. The pasta should be hot but no longer sizzling; if the pan is too hot, the eggs will scramble.\n8. Add 2 tbsp of pasta water to the egg mixture to loosen it, then pour it over the spaghetti. Toss and stir constantly for 1 minute. The sauce will thicken to a silky cream that coats the pasta.\n9. If the sauce is thick or clumpy, add reserved pasta water 1 tbsp at a time until it flows loosely. Divide between two warm bowls and finish with more Pecorino and black pepper.\n\n### Tips:\n* Use the finest grater you have. Cheese in fine fluff melts into the sauce, while coarse shreds clump.\n* The pasta water must be well salted but not reduced: guanciale and Pecorino are already salty, so taste before adding any more salt.\n* If the sauce looks thin, keep tossing off the heat for another 30 seconds. The residual heat will thicken it.\n* A warm bowl keeps the sauce creamy for longer at the table.\n\n### Make ahead and storage:\n* Carbonara does not keep well. Eat it straight away.\n* Leftovers keep in the fridge for 1 day. Reheat gently in a pan with a splash of water over low heat, stirring constantly, though the texture will be less silky.\n\n### Variations:\n* Swap guanciale for pancetta or smoked streaky bacon; add 1 tbsp (15 ml) olive oil if the bacon renders little fat.\n* Use rigatoni in place of spaghetti, as is common in Rome.",
    servings: 2,
    slug: "spaghetti-carbonara",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [1], // Italian
    categories: [21], // Pasta
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    description:
      "A popular Indian curry made with grilled chicken in a creamy tomato sauce.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/chicken-tikka-masala.webp"),
    content:
      "Chicken tikka masala is a British-Indian favourite: chicken marinated in yoghurt and spices, charred until smoky, then simmered in a mild, creamy tomato sauce. A short yoghurt marinade, a very hot grill and a properly cooked-down onion and tomato base give it depth even on a weeknight. Serve with basmati rice or warm naan.\n\n**Prep:** 15 min · **Cook:** 25 min\n\n### Equipment:\n* Grill or oven tray with a wire rack\n* Large, deep frying pan or heavy saucepan\n* Mixing bowl\n* Hand blender (optional)\n\n### Ingredients:\n**For the chicken:**\n* 600 g boneless, skinless chicken thighs, cut into 3 cm pieces\n* 150 g full-fat Greek yoghurt\n* 1 tbsp (15 ml) lemon juice\n* 2 cloves garlic, grated\n* 1 tbsp (about 10 g) fresh ginger, grated\n* 2 tsp ground cumin\n* 2 tsp paprika\n* 1 tsp ground turmeric\n* 1 tsp garam masala\n* 1/2 tsp chilli powder\n* 1 tsp salt\n* 1 tbsp (15 ml) vegetable oil\n\n**For the sauce:**\n* 2 tbsp (30 g) butter or ghee\n* 1 large onion (about 200 g), finely chopped\n* 3 cloves garlic, grated\n* 1 tbsp (about 10 g) fresh ginger, grated\n* 2 tsp ground coriander\n* 1 tsp garam masala\n* 1 tsp paprika\n* 400 g can chopped tomatoes\n* 1 tbsp (15 g) tomato purée\n* 1 tsp sugar\n* 120 ml double cream\n* 1/2 tsp salt, or to taste\n* 2 tbsp roughly chopped fresh coriander, to finish\n\n### Instructions:\n1. Mix all the chicken ingredients in a bowl until every piece is coated. Marinate for 15 minutes while you prepare the sauce ingredients; longer is better if you have time.\n2. Heat the grill to its highest setting and place a rack over a foil-lined tray. Arrange the chicken in a single layer, shaking off excess marinade.\n3. Grill the chicken for 8–10 minutes, turning once, until the edges are charred and the thickest piece reaches 75°C inside. It does not need to be fully cooked through at this point, as it will finish in the sauce.\n4. While the chicken cooks, melt the butter in the pan over medium heat. Add the onion and a pinch of salt and cook for 6–8 minutes, stirring often, until soft and golden.\n5. Stir in the garlic and ginger and cook for 1 minute until fragrant. Add the coriander, garam masala and paprika and stir for 30 seconds so the spices toast without burning.\n6. Add the tomatoes, tomato purée and sugar. Simmer over medium heat for 8–10 minutes, stirring now and then, until the sauce thickens and the oil begins to separate at the edges.\n7. Blend the sauce smooth with a hand blender for a restaurant-style finish, or leave it rustic.\n8. Stir in the cream and the grilled chicken along with any juices on the tray. Simmer gently for 5 minutes until the chicken is tender and the sauce coats the back of a spoon.\n9. Taste and add salt or a squeeze of lemon if needed. Scatter with fresh coriander before serving.\n\n### Tips:\n* Use thighs, not breast: they stay juicy through grilling and simmering.\n* The char is where the smoky flavour comes from, so do not skip the grill. A very hot cast-iron pan also works.\n* If the sauce is too thick, loosen it with 50 ml of water.\n\n### Make ahead and storage:\n* The marinated chicken keeps in the fridge for up to 24 hours.\n* Leftovers keep in the fridge for 3 days or in the freezer for 3 months. Reheat gently on the hob with a splash of water until steaming hot.\n\n### To serve:\n* Serve with basmati rice, naan and a spoonful of cool cucumber raita.",
    servings: 4,
    slug: "chicken-tikka-masala",
    time: 40,
    prepTime: 15,
    cookTime: 25,
    cuisines: [4], // Indian
    categories: [18], // Chicken
  },
  {
    id: 3,
    title: "Pad Thai",
    description: "A flavorful stir-fried noodle dish from Thailand.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/pad-thai.webp"),
    content:
      "Pad thai is Thailand's best-known street noodle dish: flat rice noodles stir-fried in a sweet, sour and salty tamarind sauce with egg, tofu and prawns. The trick is soaking the noodles rather than boiling them, cooking in small batches and keeping the wok very hot. Have everything lined up before you start, because the stir-fry takes only a few minutes.\n\n**Prep:** 20 min · **Cook:** 10 min\n\n### Equipment:\n* Large wok or very wide frying pan\n* Mixing bowl for soaking the noodles\n* Wok spatula\n\n### Ingredients:\n**For the sauce:**\n* 3 tbsp (45 ml) tamarind paste\n* 2 tbsp (30 ml) fish sauce\n* 2 tbsp (25 g) palm sugar or light brown sugar\n* 1 tbsp (15 ml) rice vinegar\n* 1/2 tsp chilli flakes\n\n**For the stir-fry:**\n* 150 g flat rice noodles (about 5 mm wide)\n* 3 tbsp (45 ml) vegetable oil\n* 150 g raw king prawns, peeled\n* 100 g firm tofu, cut into 1 cm cubes\n* 2 cloves garlic, finely chopped\n* 1 shallot (about 40 g), thinly sliced\n* 2 large eggs, lightly beaten\n* 100 g bean sprouts\n* 3 spring onions (about 40 g), cut into 3 cm lengths\n* 3 tbsp (25 g) roasted unsalted peanuts, roughly chopped\n* 1 lime, cut into wedges\n* 2 tbsp roughly chopped fresh coriander\n\n### Instructions:\n1. Soak the noodles in a bowl of hot tap water for 20 minutes, until pliable but still firm with a white core. Drain well; they finish cooking in the wok.\n2. While they soak, stir the tamarind, fish sauce, sugar, vinegar and chilli flakes together until the sugar dissolves. Taste: it should be balanced between sweet, sour and salty.\n3. Pat the tofu and prawns dry with kitchen paper so they sear instead of steam. Set out all the ingredients beside the hob.\n4. Heat 1 tbsp of oil in the wok over high heat until it shimmers. Fry the tofu for 2–3 minutes, turning, until golden on most sides. Remove to a plate.\n5. Add another 1 tbsp of oil and stir-fry the prawns for 1–2 minutes until just pink and curled. Add them to the tofu plate.\n6. Add the remaining oil, then the garlic and shallot. Stir-fry for 30 seconds until fragrant but not browned.\n7. Add the noodles and the sauce. Toss constantly for 2–3 minutes, until the noodles have absorbed the sauce and are tender but chewy. If they are still hard, add a splash of water and keep tossing.\n8. Push the noodles aside, pour the egg into the cleared space and leave it for 15 seconds, then scramble and fold it through the noodles.\n9. Return the tofu and prawns. Add the bean sprouts and spring onions and toss for 30 seconds, just until they begin to wilt but stay crunchy.\n10. Serve at once, topped with peanuts, coriander and a lime wedge on the side.\n\n### Tips:\n* Cook one or two portions at a time. A crowded wok steams the noodles into a clump.\n* Tamarind paste varies in strength; add a little more sugar or water to adjust.\n* Dried shrimp or pickled radish, if you have them, add authentic depth.\n\n### Make ahead and storage:\n* The sauce keeps in the fridge for 1 week.\n* Pad thai is best eaten immediately. Leftovers keep in the fridge for 1 day; reheat in a hot pan with a splash of water.\n\n### Variations:\n* Replace the prawns with 150 g sliced chicken breast, fried for 3–4 minutes until cooked through.\n* For a vegetarian version, use soy sauce in place of fish sauce and double the tofu.",
    servings: 2,
    slug: "pad-thai",
    time: 30,
    prepTime: 20,
    cookTime: 10,
    cuisines: [6], // Thai
    categories: [3, 27], // Dinner, Noodles
  },
  {
    id: 4,
    title: "French Onion Soup",
    description:
      "A classic French soup made with caramelized onions and beef broth, topped with melted cheese.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/french-onion-soup.webp"),
    content:
      "French onion soup is the bistro classic of deeply caramelised onions in a rich beef broth, topped with a toasted baguette slice and a blanket of bubbling Gruyère. The flavour is all in the onions: slow, patient cooking turns them sweet, dark and jammy. A splash of white wine and a little sherry vinegar balance the sweetness at the end.\n\n**Prep:** 15 min · **Cook:** 55 min\n\n### Equipment:\n* Heavy-based pot or Dutch oven (about 3 litre)\n* 3 ovenproof soup bowls\n* Baking tray\n* Wooden spoon\n\n### Ingredients:\n**For the soup:**\n* 50 g unsalted butter\n* 1 tbsp (15 ml) olive oil\n* 1 kg yellow onions (about 5 medium), halved and thinly sliced\n* 1 tsp salt\n* 1 tsp sugar\n* 3 cloves garlic, finely chopped\n* 1 tbsp (10 g) plain flour\n* 125 ml dry white wine\n* 900 ml good beef stock\n* 4 sprigs fresh thyme\n* 2 bay leaves\n* 1 tsp sherry vinegar\n* Black pepper\n\n**For the croûtes:**\n* 6 slices baguette, 1.5 cm thick\n* 150 g Gruyère, coarsely grated\n\n### Instructions:\n1. Melt the butter with the oil in the pot over medium heat. Add the onions, salt and sugar and stir to coat. Cover and cook for 8 minutes so they release their moisture and soften.\n2. Remove the lid, turn the heat to medium-low and cook for 25–30 minutes, stirring every few minutes and scraping the base of the pot. The onions should shrink and turn from pale gold to deep mahogany. If they catch, add a splash of water.\n3. Stir in the garlic and cook for 1 minute. Sprinkle over the flour and stir for 1 minute so it coats the onions and loses its raw smell.\n4. Pour in the wine, scrape up the browned bits from the bottom and let it bubble for 2 minutes until almost fully reduced.\n5. Add the stock, thyme and bay leaves. Bring to a simmer, partly cover and cook gently for 10 minutes. Meanwhile, heat the oven to 220°C (200°C fan).\n6. Toast the baguette slices on a baking tray for 4–5 minutes until dry and lightly golden, then turn the grill to high or keep the oven hot.\n7. Remove the thyme stems and bay leaves. Stir in the sherry vinegar, then taste and season with pepper and more salt if needed.\n8. Set the bowls on the tray and ladle in the soup. Float two croûtes on each and pile on the Gruyère so it spills slightly over the rim.\n9. Grill or bake for 4–5 minutes until the cheese is melted, bubbling and flecked with brown. Cool for 2 minutes before eating, as the bowls are very hot.\n\n### Tips:\n* Slice the onions evenly and thinly so they cook at the same rate.\n* Do not rush the browning. Turning up the heat gives bitter, burnt onions rather than sweet ones.\n* A good stock matters: use homemade or a quality fresh one, and watch the salt if it is already seasoned.\n\n### Make ahead and storage:\n* The soup base keeps in the fridge for 4 days and in the freezer for 3 months. Reheat until steaming, then top and grill.\n* Do not freeze with the cheese croûtes on.\n\n### Variations:\n* Replace the wine with 100 ml of brandy or dry cider.\n* Use vegetable stock and a splash of soy sauce for a vegetarian version.\n\n### To serve:\n* Serve straight from the oven with a crisp green salad dressed with a sharp vinaigrette.",
    servings: 3,
    slug: "french-onion-soup",
    time: 70,
    prepTime: 15,
    cookTime: 55,
    cuisines: [7], // French
    categories: [8], // Soups
  },
  {
    id: 5,
    title: "Beef Tacos",
    description:
      "A Mexican staple made with seasoned beef and fresh toppings in a crispy shell.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/beef-tacos.webp"),
    content:
      "Beef tacos are a fast, flexible dinner: well-browned seasoned mince in warm tortillas with crisp, fresh toppings. Browning the meat properly and cooking the spices briefly in the fat gives much more flavour than a stirred-in packet mix. Set the toppings out in bowls and everyone builds their own.\n\n**Prep:** 10 min · **Cook:** 10 min\n\n### Equipment:\n* Large frying pan\n* Wooden spoon\n* Dry frying pan or oven for warming tortillas\n\n### Ingredients:\n**For the beef:**\n* 1 tbsp (15 ml) vegetable oil\n* 1 small onion (about 120 g), finely diced\n* 2 cloves garlic, finely chopped\n* 500 g beef mince (15–20% fat)\n* 2 tsp ground cumin\n* 2 tsp smoked paprika\n* 1 tsp dried oregano\n* 1/2 tsp chilli powder\n* 1 tsp salt\n* 2 tbsp (30 g) tomato purée\n* 100 ml water\n* 1 tbsp (15 ml) lime juice\n\n**To assemble:**\n* 8 small corn or flour tortillas (15 cm)\n* 2 ripe tomatoes (about 200 g), diced\n* 1/4 iceberg lettuce (about 100 g), finely shredded\n* 100 g mature Cheddar, grated\n* 120 ml soured cream\n* 1 ripe avocado (about 150 g), sliced\n* 2 tbsp roughly chopped fresh coriander\n* 1 lime, cut into wedges\n\n### Instructions:\n1. Prepare all the toppings first: dice the tomatoes, shred the lettuce, grate the cheese, and place each in its own bowl. Tacos come together fast once the beef is cooked.\n2. Heat the oil in the large pan over medium-high heat. Add the onion and cook for 3 minutes until softened, then add the garlic for 30 seconds.\n3. Add the mince and break it up with the spoon. Leave it undisturbed for 2 minutes to let it brown, then stir and cook for 4–5 minutes more until no pink remains and the edges are crisp.\n4. Spoon off any excess fat, leaving about 1 tbsp in the pan.\n5. Add the cumin, paprika, oregano, chilli and salt. Stir for 30 seconds until fragrant, then stir in the tomato purée.\n6. Pour in the water, scraping the base of the pan, and simmer for 2–3 minutes until it has reduced to a thick, glossy coating on the meat. Finish with the lime juice and taste for salt.\n7. Warm the tortillas one at a time in a dry pan over medium-high heat for 20–30 seconds per side until soft and lightly blistered. Stack them wrapped in a clean tea towel to keep warm.\n8. Fill each tortilla with beef, then top with tomato, lettuce, cheese, avocado and soured cream. Finish with coriander and serve with lime wedges.\n\n### Tips:\n* Use mince with some fat. Lean mince turns dry and crumbly.\n* Corn tortillas crack unless they are warmed; a few seconds over a gas flame gives the best char.\n* For extra crunch, serve in crisp taco shells, warmed in the oven at 180°C (160°C fan) for 4 minutes.\n\n### Make ahead and storage:\n* The cooked beef keeps in the fridge for 3 days or in the freezer for 3 months. Reheat in a pan with a splash of water.\n* Assemble tacos only when serving.\n\n### Variations:\n* Swap the beef for turkey mince or crumbled firm tofu.\n* Add 1 finely chopped jalapeño with the onion for more heat.\n* Mix 1 tbsp (15 ml) of lime juice into the soured cream for a tangy, drizzle-ready crema.",
    servings: 4,
    slug: "beef-tacos",
    time: 20,
    prepTime: 10,
    cookTime: 10,
    cuisines: [3], // Mexican
    categories: [24], // Beef
  },
  {
    id: 6,
    title: "Peking Duck",
    description:
      "A famous Chinese dish featuring crispy roasted duck with pancakes and hoisin sauce.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/peking-duck.webp"),
    content:
      "Peking duck is Beijing's imperial dish: lacquer-crisp, mahogany skin and juicy meat, carved and rolled into thin pancakes with hoisin, cucumber and spring onion. Restaurants dry the duck for days; this version scalds the skin, then air-dries and roasts it in two stages to render the fat and crisp the skin within two hours. The result is not quite a restaurant duck, but it is remarkably close.\n\n**Prep:** 25 min · **Cook:** 75 min · **Rest:** 40 min\n\n### Equipment:\n* Roasting tin with a wire rack\n* Large pot for scalding\n* Fan or hairdryer (cool setting)\n* Meat thermometer\n* Steamer or large pan with lid, for warming pancakes\n\n### Ingredients:\n**For the duck:**\n* 1 whole duck (about 2.2 kg), at room temperature\n* 2 tbsp (30 ml) honey\n* 2 tbsp (30 ml) Chinese black vinegar or rice vinegar\n* 1 tbsp (15 ml) light soy sauce\n* 2 tbsp (30 ml) boiling water\n* 1 tbsp salt\n* 1 tsp Chinese five-spice\n* 3 spring onions, whole\n* 4 slices fresh ginger (about 10 g)\n* 2 star anise\n\n**To serve:**\n* 18 Chinese-style thin pancakes (shop-bought, mandarin type)\n* 4 tbsp (60 ml) hoisin sauce\n* 1 cucumber (about 250 g), cut into 6 cm batons\n* 6 spring onions (about 80 g), cut into 6 cm lengths and shredded lengthways\n\n### Instructions:\n1. Remove any giblets from the duck and pat it dry. Trim excess fat from the cavity opening. Stir the honey, vinegar, soy sauce and boiling water into a glaze.\n2. Bring a large pot of water to the boil. Holding the duck by the neck with the breast facing up, ladle or pour boiling water over the whole skin for about 1 minute until it tightens and turns slightly paler.\n3. Pat the duck completely dry and brush all over with the glaze. Place it on a rack set in the roasting tin.\n4. Air-dry the duck for 20 minutes under a fan or with a hairdryer on cool, turning the duck once, until the skin feels dry and papery. Meanwhile, heat the oven to 180°C (160°C fan).\n5. Rub the cavity with the salt and five-spice, then stuff with the whole spring onions, ginger and star anise. Prick the skin all over, especially the fatty parts under the breast, without piercing the meat.\n6. Roast the duck breast-side up on the rack for 1 hour, pouring off the rendered fat into a heatproof jug every 20 minutes. The skin should be golden and drying out.\n7. Increase the oven to 220°C (200°C fan). Brush the duck once more with glaze and roast for 15 minutes until the skin is a deep mahogany colour and crisp. The thickest part of the thigh should read 75°C.\n8. Rest the duck on a board for 20 minutes, loosely uncovered so the skin stays crisp. During this time, warm the pancakes in a steamer for 5 minutes until soft and pliable.\n9. Carve off the whole crisp skin in thin slices, then slice the meat. Serve skin and meat on a warm platter.\n10. To eat, brush a pancake with hoisin, add duck, cucumber and spring onion, then roll up.\n\n### Tips:\n* Dry skin is everything. The more moisture you remove before roasting, the crisper the result.\n* Keep the rendered duck fat for roasting potatoes; it keeps in the fridge for 1 month.\n* Check the oven after 45 minutes, and if the skin colours too fast, cover the breast with foil.\n\n### Make ahead and storage:\n* Leftover meat keeps in the fridge for 3 days. Shred it for stir-fries or fried rice.\n* Reheat skin on a tray at 200°C (180°C fan) for 5 minutes to re-crisp.\n\n### Variations:\n* Serve the bones and carcass as a base for a duck broth with noodles.",
    servings: 6,
    slug: "peking-duck",
    time: 140,
    prepTime: 25,
    cookTime: 75,
    cuisines: [2], // Chinese
    categories: [3], // Dinner
  },
  {
    id: 7,
    title: "Pho",
    description:
      "A traditional Vietnamese noodle soup with a rich broth and beef.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/pho.webp"),
    content:
      "Pho is Vietnam's fragrant noodle soup: a clear, aromatic beef broth scented with charred onion and ginger, star anise and cinnamon, poured over rice noodles and thin raw beef. A truly traditional broth simmers for many hours; this version uses meaty oxtail and shin to build depth in 70 minutes. Charring the aromatics and skimming the pot are the two steps that matter most.\n\n**Prep:** 20 min · **Cook:** 70 min\n\n### Equipment:\n* Large stockpot (4 litre)\n* Fine sieve\n* Ladle and skimmer\n* Heatproof tray for charring, or gas flame\n\n### Ingredients:\n**For the broth:**\n* 600 g beef shin or oxtail, in chunks\n* 1 large onion (about 200 g), halved, unpeeled\n* 80 g fresh ginger, halved lengthways\n* 3 star anise\n* 1 cinnamon stick\n* 4 cloves\n* 1 tsp coriander seeds\n* 3 tbsp (45 ml) fish sauce\n* 1 tbsp (15 g) light brown sugar\n* 1.8 litres water\n* 1 tsp salt\n\n**For the bowls:**\n* 200 g dried flat rice noodles (banh pho)\n* 200 g beef sirloin or fillet, frozen for 20 minutes then sliced paper-thin\n* 100 g bean sprouts\n* 1 handful (about 20 g) Thai basil leaves\n* 1 handful (about 20 g) fresh coriander\n* 2 spring onions, thinly sliced\n* 1 red chilli, thinly sliced\n* 2 limes, cut into wedges\n* Hoisin sauce and sriracha, to serve\n\n### Instructions:\n1. Cover the beef bones with cold water in the pot, bring to the boil and boil hard for 5 minutes. Drain, rinse the meat under cold water and wash out the pot. This removes the scum that clouds a pho broth.\n2. Char the onion and ginger, cut-side down, under a hot grill or on a gas flame for 8–10 minutes until blackened in spots and fragrant. Peel off the onion's burnt skin.\n3. Toast the star anise, cinnamon, cloves and coriander seeds in a dry pan over medium heat for 1–2 minutes until they smell warm. Tie them in a muslin cloth if you have one.\n4. Return the beef to the clean pot with 1.8 litres of water, charred onion, ginger, spices, fish sauce, sugar and salt. Bring to a gentle boil, then reduce to a bare simmer.\n5. Simmer uncovered for 55 minutes, skimming off any foam, until the shin is tender and the broth is rich and amber. Soak the noodles in warm water for 20 minutes during this time.\n6. Lift out the beef and shred or slice it. Strain the broth through a fine sieve into a clean pan and keep it at a rolling simmer. Taste and adjust with fish sauce or salt: it should be savoury with a hint of sweetness.\n7. Cook the soaked noodles in boiling water for 1 minute until tender but springy, then drain and divide between bowls.\n8. Arrange the cooked beef and raw sliced sirloin over the noodles.\n9. Ladle the boiling broth over the top. The heat cooks the raw beef in about 30 seconds, leaving it pink and tender.\n10. Serve with bean sprouts, basil, coriander, spring onion, chilli and lime on the side, so each person finishes their own bowl.\n\n### Tips:\n* Keep the broth at a bare simmer, never a hard boil, to keep it clear.\n* The broth must be piping hot when poured, or the raw beef will not cook.\n* Taste the broth before serving and adjust; it should be well seasoned, as the noodles dilute it.\n\n### Make ahead and storage:\n* The strained broth keeps in the fridge for 4 days and in the freezer for 3 months. Bring to a full boil before serving.\n* Store noodles, meat and herbs separately.\n\n### Variations:\n* Use a whole chicken carcass and breast for pho ga, simmered for 40 minutes.",
    servings: 4,
    slug: "pho",
    time: 90,
    prepTime: 20,
    cookTime: 70,
    cuisines: [11], // Vietnamese
    categories: [8, 27], // Soups, Noodles
  },
  {
    id: 8,
    title: "Greek Salad",
    description:
      "A fresh salad with tomatoes, cucumbers, olives, and feta cheese.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/greek-salad.webp"),
    content:
      "Horiatiki, the true Greek village salad, is chunky tomatoes, cucumber, red onion, olives and feta with a simple dressing of good olive oil and oregano, with no lettuce. It depends entirely on ripe produce and quality ingredients, so make it in summer with tomatoes that smell like tomatoes. Leave the salad a few minutes before serving so that the juices mingle into a dressing of their own.\n\n**Prep:** 15 min\n\n### Equipment:\n* Large shallow bowl or platter\n* Sharp knife\n\n### Ingredients:\n**For the salad:**\n* 4 ripe medium tomatoes (about 500 g), cut into wedges\n* 1 cucumber (about 300 g), halved lengthways and sliced into 1 cm half-moons\n* 1/2 small red onion (about 60 g), thinly sliced\n* 1 green pepper (about 150 g), deseeded and sliced into thin rings\n* 100 g Kalamata olives\n* 200 g block of feta, in one slab or 4 thick slices\n* 1/2 tsp dried Greek oregano\n\n**For the dressing:**\n* 4 tbsp (60 ml) extra-virgin olive oil\n* 1 tbsp (15 ml) red wine vinegar\n* 1/2 tsp flaky sea salt\n* Freshly ground black pepper\n\n### Instructions:\n1. Slice the red onion thinly and soak in a small bowl of cold water for 5 minutes. This takes away its sharp bite. Drain and pat dry.\n2. Cut the tomatoes into thick wedges and place them in the large bowl. Season with the salt and leave for 5 minutes to draw out the juices.\n3. Add the cucumber, onion, green pepper and olives and toss gently so the tomatoes are not crushed.\n4. Whisk the olive oil and vinegar with a pinch of pepper. Pour over the vegetables and toss lightly.\n5. Taste a piece of tomato and cucumber, then adjust the salt: remember the feta and olives are salty.\n6. Lay the feta on top in one slab. Do not crumble it, as that is the traditional way.\n7. Sprinkle the oregano over the feta and a few drizzles of olive oil over the whole salad.\n8. Rest for 5 minutes, then serve with crusty bread to mop up the juices.\n\n### Tips:\n* Do not refrigerate the tomatoes before cutting, as cold dulls their flavour and texture.\n* Choose feta in brine rather than pre-crumbled; it is creamier and much more flavourful.\n* Dress the salad just before serving so the cucumber stays crisp.\n* Use the ripest tomatoes you can find; if they are pale and hard, the salad will taste flat whatever you add.\n* A pinch of sugar on out-of-season tomatoes helps, but it is no substitute for summer fruit.\n\n### Make ahead and storage:\n* Prepare the vegetables up to 2 hours ahead, keeping them covered and unseasoned in the fridge.\n* Leftover salad keeps in the fridge for 1 day, though it turns watery.\n\n### Variations:\n* Add a handful of capers or a few caper berries.\n* Serve with a drizzle of honey over the feta and a pinch of chilli flakes.\n\n### To serve:\n* Serve as a side with grilled lamb, souvlaki or fish, or as a light lunch with warm pitta and a little extra feta.\n* Spoon a little of the juice from the bowl over the bread; it is the best part.\n* Keep the salad at room temperature, as straight from the fridge it tastes flat.\n* A cold, dry white wine or a glass of ouzo with ice goes well alongside.",
    servings: 2,
    slug: "greek-salad",
    time: 15,
    prepTime: 15,
    cookTime: 0,
    cuisines: [9], // Greek
    categories: [9, 31, 2], // Salads, Vegetarian, Lunch
  },
  {
    id: 9,
    title: "Korean BBQ",
    description:
      "A popular Korean dish where meat is grilled at the table and served with various sides.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/korean-bbq.webp"),
    content:
      "Korean BBQ at home means sweet, garlicky marinated beef (bulgogi) and sesame-scented pork belly, seared hot and eaten wrapped in lettuce with rice and plenty of sauces and sides. A grated pear in the marinade tenderises the beef and adds subtle sweetness. The meat marinates while you make the quick pickles and ssamjang dipping sauce, so everything is ready at once.\n\n**Prep:** 20 min · **Cook:** 15 min · **Rest:** 25 min\n\n### Equipment:\n* Cast-iron grill pan or heavy frying pan\n* Mixing bowls\n* Kitchen scissors\n* Rice cooker or pan with lid\n\n### Ingredients:\n**For the beef marinade:**\n* 500 g beef sirloin or ribeye, sliced 3 mm thick against the grain\n* 1/2 Asian pear (about 100 g), grated\n* 4 tbsp (60 ml) soy sauce\n* 2 tbsp (30 ml) sesame oil\n* 2 tbsp (25 g) light brown sugar\n* 4 cloves garlic, minced\n* 2 spring onions, finely chopped\n* 1 tbsp (15 ml) rice wine\n* 1 tsp toasted sesame seeds\n* 1/2 tsp black pepper\n\n**For the pork:**\n* 300 g pork belly, sliced 5 mm thick\n* 1 tsp salt\n* 1 tbsp (15 ml) sesame oil\n\n**For the ssamjang sauce:**\n* 2 tbsp (30 g) doenjang (fermented soybean paste)\n* 1 tbsp (15 g) gochujang\n* 1 tsp sesame oil\n* 1 clove garlic, grated\n* 1 tsp honey\n\n**To serve:**\n* 240 g short-grain rice, cooked\n* 1 small head butterhead lettuce (about 200 g), leaves separated\n* 1 handful (about 15 g) perilla or mint leaves\n* 4 cloves garlic, thinly sliced\n* 1 cucumber (about 200 g), thinly sliced\n* 100 g kimchi\n\n### Instructions:\n1. Combine the pear, soy sauce, sesame oil, sugar, garlic, spring onions, rice wine, sesame seeds and pepper in a large bowl. Add the beef, massage the marinade in and leave for 25 minutes at room temperature.\n2. While the beef marinates, season the pork with the salt and sesame oil. Mix the ssamjang ingredients in a small dish and set aside.\n3. Cook the rice according to the packet instructions, so it is hot when the meat is ready. Wash and dry the lettuce leaves and arrange everything for serving on a large board.\n4. Heat the grill pan over high heat for 3 minutes until smoking hot. Open a window or switch on the extractor.\n5. Cook the pork belly slices in a single layer for 2–3 minutes per side until deep golden and crisp at the edges. Transfer to a plate and cut into bite-sized pieces with scissors.\n6. Add the garlic slices to the pan and cook for 1 minute until golden. Remove.\n7. Cook the beef in two or three batches, with the pan very hot, for 1–2 minutes per side until caramelised and just cooked through. Do not crowd the pan or the meat will stew.\n8. Serve straight from the pan. To eat, place a lettuce leaf in your hand, add rice, meat, a dab of ssamjang, garlic and kimchi, then fold into a parcel and eat in one bite.\n\n### Tips:\n* Partly freeze the beef for 30 minutes before slicing; it is far easier to cut thinly.\n* Cook the pork before the marinated beef, because the beef's sugars burn if the pan is dirty.\n* Grated pear can be replaced with grated kiwi (use only 2 tbsp) or apple.\n\n### Make ahead and storage:\n* The beef can marinate in the fridge for up to 12 hours.\n* Cooked leftovers keep for 2 days in the fridge; reheat in a very hot pan for 1 minute.\n\n### Variations:\n* Replace the pork belly with chicken thigh strips marinated in 2 tbsp (30 g) gochujang.",
    servings: 4,
    slug: "korean-bbq",
    time: 60,
    prepTime: 20,
    cookTime: 15,
    cuisines: [10], // Korean
    categories: [22, 33], // Pork, Grill and Barbecue
  },
  {
    id: 10,
    title: "Baklava",
    description:
      "A sweet Turkish pastry made with layers of filo dough, nuts, and honey.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/baklava.webp"),
    content:
      "Baklava is the Eastern Mediterranean pastry of buttered filo layers, spiced chopped nuts and a fragrant syrup. The key to a crisp result is the temperature contrast: pour cold syrup over hot-from-the-oven pastry (or the reverse), so the filo soaks it up without turning soggy. This tray makes 12 generous diamonds, best after resting for a few hours.\n\n**Prep:** 30 min · **Cook:** 45 min · **Rest:** 15 min\n\n### Equipment:\n* 23 x 33 cm baking dish (about 5 cm deep)\n* Pastry brush\n* Sharp, thin-bladed knife\n* Small saucepan\n* Food processor (optional)\n\n### Ingredients:\n**For the pastry:**\n* 275 g filo pastry (about 16 sheets), thawed\n* 200 g unsalted butter, melted and cooled slightly\n* 200 g walnuts\n* 100 g pistachios, unsalted\n* 60 g caster sugar\n* 1 1/2 tsp ground cinnamon\n* 1/4 tsp ground cloves\n* Pinch of salt\n\n**For the syrup:**\n* 250 g caster sugar\n* 200 ml water\n* 3 tbsp (45 ml) honey\n* 1 tbsp (15 ml) lemon juice\n* 1 strip lemon zest\n* 1 tsp rose water or orange blossom water (optional)\n\n### Instructions:\n1. Make the syrup first so it can cool. Put the sugar, water, honey, lemon juice and zest in a small pan. Stir until the sugar dissolves, then simmer for 8–10 minutes until it lightly coats a spoon. Stir in the rose water and leave to cool completely.\n2. Heat the oven to 180°C (160°C fan). Brush the base and sides of the dish with butter.\n3. Pulse the walnuts and pistachios in a food processor, or chop by hand, until coarse and crumbly with some texture. Mix with the 60 g sugar, cinnamon, cloves and salt.\n4. Keep the filo covered with a slightly damp tea towel as you work. Layer 8 sheets into the dish, one at a time, brushing each with butter. Trim overhanging edges.\n5. Scatter half the nut mixture evenly over the filo, then add 3 more buttered sheets, followed by the remaining nuts. Finish with the last 5 buttered sheets, brushing the top generously.\n6. Cut the baklava into 12 diamonds or squares with a sharp knife, slicing right down to the base before it goes in the oven. This stops the layers shattering after baking.\n7. Bake for 40–45 minutes until the top is deep golden and crisp. Rotate the dish after 25 minutes if your oven has hot spots.\n8. Slowly pour the cooled syrup over the hot baklava, taking care as it will sizzle. Let it soak for at least 15 minutes. The pastry should absorb the syrup and crackle.\n9. For best results, rest at room temperature for a few more hours before serving, uncovered, so the top stays crisp.\n\n### Tips:\n* Use clarified or fully melted butter. It crisps the filo more than butter with milk solids.\n* Do not skimp on butter between layers, or the pastry turns dry.\n* Cooled syrup over hot pastry is the golden rule. If you need to hurry, chill the syrup in the freezer for 10 minutes.\n\n### Make ahead and storage:\n* Baklava keeps in an airtight tin at room temperature for 5 days; refrigerating dulls the crunch.\n* It freezes well for 2 months. Thaw at room temperature.\n\n### Variations:\n* Use all pistachios for a more Turkish version, or almonds and hazelnuts.\n* Replace cinnamon and cloves with 1/2 tsp ground cardamom.",
    servings: 12,
    slug: "baklava",
    time: 90,
    prepTime: 30,
    cookTime: 45,
    cuisines: [13], // Turkish
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 11,
    title: "Margherita Pizza",
    description:
      "A simple yet delicious pizza topped with tomatoes, mozzarella, and basil.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/margherita-pizza.webp"),
    content:
      "Margherita pizza is Naples' classic of tomato, mozzarella and basil, simple enough that every element has to be right. This is a quick, thin-crust version: a fast dough with plenty of yeast, rolled out almost straight away and baked on a preheated tray in the hottest oven you have. The crust will be thinner and crisper than a long-fermented Neapolitan base, which suits a weeknight.\n\n**Prep:** 15 min · **Cook:** 10 min · **Rest:** 5 min\n\n### Equipment:\n* 2 heavy baking trays or a baking steel and a tray\n* Large mixing bowl\n* Rolling pin\n* Baking paper\n\n### Ingredients:\n**For the dough (two 30 cm pizzas):**\n* 300 g strong white bread flour (or 00 flour), plus extra for dusting\n* 7 g (1 sachet) fast-action dried yeast\n* 1 tsp (5 g) salt\n* 1 tsp sugar\n* 190 ml warm water (about 38°C)\n* 1 tbsp (15 ml) olive oil\n\n**For the topping:**\n* 200 g canned whole peeled tomatoes\n* 1 clove garlic, grated\n* 1/2 tsp salt\n* 1 tbsp (15 ml) extra-virgin olive oil, plus extra to finish\n* 250 g fresh mozzarella, torn into pieces\n* 1 handful (about 15 g) fresh basil leaves\n\n### Instructions:\n1. Put two baking trays on separate shelves and heat the oven to its maximum, usually 250°C (230°C fan), while you make the dough.\n2. Stir the flour, yeast, salt and sugar in a large bowl. Add the warm water and oil and mix to a shaggy dough.\n3. Knead on a lightly floured surface for 5 minutes until smooth and elastic and the dough springs back when poked.\n4. Cover and rest for 5 minutes. Meanwhile, crush the tomatoes with a fork and stir in the garlic, salt and olive oil. Do not cook the sauce.\n5. Tear the mozzarella and drain it on kitchen paper for 5 minutes. Excess moisture makes the base soggy.\n6. Halve the dough. Roll each piece on a floured surface to a thin 30 cm round, about 3 mm thick, then transfer each onto a sheet of baking paper.\n7. Spread half the sauce over each base, leaving a 1.5 cm border, and scatter with half the mozzarella.\n8. Using the paper, slide each pizza onto a hot tray. Bake for 8–10 minutes, swapping the trays over halfway, until the crust is puffed and charred in spots and the cheese is bubbling.\n9. Scatter with basil, drizzle with olive oil and slice. Serve straight away.\n\n### Tips:\n* A very hot tray is what makes a crisp base, so do not shorten the preheat.\n* Use low-moisture mozzarella for the easiest bake, or fresh mozzarella drained well.\n* Do not overload; less topping gives a crisper pizza.\n* Stretch the dough gently with your fingertips if it springs back, resting it for 2 minutes between attempts.\n* A thin layer of sauce is enough; too much makes the centre soggy.\n* Slide the pizza onto the tray quickly; every second the oven door is open costs you heat.\n* If the crust puffs unevenly, prick the centre once with a fork before topping.\n\n### Make ahead and storage:\n* For better flavour, make the dough up to 2 days ahead and keep it covered in the fridge, bringing it to room temperature for 30 minutes before rolling.\n* Leftover pizza keeps in the fridge for 2 days. Reheat in a hot frying pan, covered, for 3 minutes.\n\n### Variations:\n* Add a few slices of salami or a spoonful of nduja.",
    servings: 4,
    slug: "margherita-pizza",
    time: 30,
    prepTime: 15,
    cookTime: 10,
    cuisines: [1], // Italian
    categories: [13, 25, 31], // Pizza, Bread, Vegetarian
  },
  {
    id: 12,
    title: "Fish and Chips",
    description: "A British classic featuring fried fish and crispy chips.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/fish-and-chips.webp"),
    content:
      "Fish and chips is Britain's national takeaway: crisp, light batter around flaking white fish, with golden chips on the side. This version uses thinner chips, par-boiled and fried twice, and a cold sparkling-water batter that stays light and crunchy. Serve with salt, malt vinegar and mushy peas or tartare sauce.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n* Deep, heavy pan or deep-fat fryer\n* Cooking thermometer\n* Wire rack and kitchen paper\n* Slotted spoon\n\n### Ingredients:\n**For the chips:**\n* 500 g floury potatoes (Maris Piper or King Edward), peeled and cut into 1 cm chips\n* 1.5 litres vegetable oil or rapeseed oil, for frying\n* Flaky sea salt\n\n**For the fish:**\n* 2 skinless cod or haddock fillets (about 180 g each), at room temperature\n* 120 g plain flour, plus 3 tbsp for dusting\n* 1/2 tsp baking powder\n* 1 tsp salt\n* 160 ml ice-cold sparkling water\n\n**To serve:**\n* Malt vinegar\n* 1 lemon, cut into wedges\n* Tartare sauce or mushy peas\n\n### Instructions:\n1. Put the chips in a pan of cold salted water, bring to the boil and simmer for 3 minutes until the edges look fluffy but the chips still hold their shape. Meanwhile, start heating the oil in the deep pan to 140°C.\n2. Drain the chips and dry them very thoroughly on a tea towel. Wet chips splatter and will not crisp.\n3. Fry the chips for 3 minutes at 140°C until pale and cooked through but not coloured. Lift out onto a rack. Raise the oil to 180°C.\n4. Pat the fish dry with kitchen paper and season with salt. Whisk the batter just before frying: mix the flour, baking powder and salt, then add the sparkling water and stir until only just combined. A few lumps are fine.\n5. Dust each fillet in the 3 tbsp flour to help the batter stick, then dip into the batter and let the excess drip off.\n6. Lower each fillet gently into the 180°C oil, holding it for a few seconds before letting go. Fry for 5 minutes, turning once, until the batter is deep gold and the fish flakes easily. Drain on a rack, not paper, to keep the batter crisp.\n7. Check that the oil is back at 180°C, then fry the chips again for 2 minutes until deep golden and crisp. Drain and salt immediately.\n8. Serve at once with lemon, vinegar and tartare sauce or mushy peas.\n\n### Tips:\n* Keep the batter cold; the contrast with hot oil puffs it up.\n* Do not overcrowd the pan, or the oil temperature drops and the food turns greasy.\n* Oil should never come more than halfway up the pan. Never leave hot oil unattended.\n* For thicker chips, boil for 5 minutes and add 2 minutes to each fry.\n* Choose thick, even fillets so the fish cooks through in the time the batter takes to turn golden.\n* Floury potatoes give a fluffy inside; waxy ones stay dense and pale.\n\n### Make ahead and storage:\n* The par-boiled chips can be dried and refrigerated for up to 1 day before frying.\n* Fried fish is best eaten immediately. Re-crisp leftovers in an oven at 200°C (180°C fan) for 8 minutes.\n\n### Variations:\n* Replace the sparkling water with 160 ml of lager for a pub-style batter.",
    servings: 2,
    slug: "fish-and-chips",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [20], // British
    categories: [19, 3], // Seafood, Dinner
  },
  {
    id: 13,
    title: "Baked Ziti",
    description:
      "A baked pasta dish with ziti, tomato sauce, and melted cheese.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/baked-ziti.webp"),
    content:
      "Baked ziti is an Italian-American family favourite: tube pasta tossed in a simple tomato sauce with ricotta, layered with mozzarella and baked until bubbling and golden. It is the easy cousin of lasagne, with no layering of sheets. Undercooking the pasta slightly means it finishes in the oven without going soft.\n\n**Prep:** 10 min · **Cook:** 30 min · **Rest:** 5 min\n\n### Equipment:\n* Large pot\n* Large saucepan\n* 23 x 33 cm baking dish\n* Colander\n\n### Ingredients:\n**For the sauce:**\n* 2 tbsp (30 ml) olive oil\n* 1 medium onion (about 150 g), finely chopped\n* 4 cloves garlic, finely chopped\n* 250 g Italian sausage or beef mince\n* 2 x 400 g cans chopped tomatoes\n* 1 tbsp (15 g) tomato purée\n* 1 tsp dried oregano\n* 1/2 tsp chilli flakes\n* 1 tsp sugar\n* 1 tsp salt\n* Black pepper\n* 1 handful (about 10 g) fresh basil, torn\n\n**For the pasta and cheese layers:**\n* 500 g ziti or penne\n* 250 g ricotta\n* 1 large egg\n* 50 g Parmesan, finely grated\n* 250 g mozzarella, coarsely grated\n\n### Instructions:\n1. Heat the oven to 200°C (180°C fan) and bring a large pot of well-salted water to the boil. Lightly oil the baking dish.\n2. Heat the oil in the saucepan over medium heat. Cook the onion for 4 minutes until soft, then add the garlic for 30 seconds.\n3. Add the sausage meat, squeezed from its skins, or the mince. Cook for 5 minutes, breaking it up, until browned.\n4. Stir in the tomatoes, purée, oregano, chilli, sugar and salt. Simmer for 12–15 minutes over medium-low heat until thickened. Add the basil.\n5. While the sauce simmers, cook the pasta for 3 minutes less than the packet time, usually 7–8 minutes, until still very firm. Drain well.\n6. Mix the ricotta, egg and half the Parmesan in a small bowl with a pinch of salt and pepper.\n7. Combine the pasta with two-thirds of the sauce, and half the mozzarella, then tip half into the baking dish. Dot with all the ricotta mixture and cover with the remaining pasta.\n8. Spoon over the last of the sauce and scatter with the remaining mozzarella and Parmesan.\n9. Bake uncovered for 20 minutes until the cheese is melted and golden at the edges and the sauce is bubbling around the sides. If the top browns too fast, cover loosely with foil.\n10. Rest for 5 minutes before serving, so it holds together when scooped.\n\n### Tips:\n* Drain the pasta very well. Excess water makes the bake watery.\n* Pre-grated mozzarella melts less well than a block you grate yourself.\n* Make the sauce thick, as the pasta will absorb some liquid in the oven.\n* Taste the sauce before assembling and add salt, as pasta and cheese dilute the seasoning.\n* Leave a little sauce on top so the pasta at the surface does not dry out.\n* Rest the baked ziti, as the sauce settles and the cheese firms enough to cut into clean portions.\n* Serve with garlic bread and a sharp green salad.\n\n### Make ahead and storage:\n* Assemble up to 24 hours ahead, cover and refrigerate; add 10 minutes to the baking time.\n* Leftovers keep in the fridge for 3 days and in the freezer for 2 months. Reheat covered at 180°C (160°C fan) for 20 minutes.\n\n### Variations:\n* Leave out the meat and add 300 g roasted aubergine or spinach.",
    servings: 6,
    slug: "baked-ziti",
    time: 45,
    prepTime: 10,
    cookTime: 30,
    cuisines: [1], // Italian
    categories: [3, 21], // Dinner, Pasta
  },
  {
    id: 14,
    title: "BBQ Pulled Pork Sandwich",
    description:
      "Slow-cooked pork shredded and mixed with BBQ sauce, served on a bun.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/bbq-pulled-pork-sandwich.webp"),
    content:
      "Pulled pork is American barbecue's slow-cooked showpiece: pork shoulder rubbed with sweet and smoky spices, cooked low until it collapses, shredded and piled into a soft bun with tangy slaw. This oven method needs no smoker; a long, covered braise followed by a short blast uncovered gives tender meat and a dark, flavourful bark. The cooking is mostly hands-off.\n\n**Prep:** 15 min · **Cook:** 3 h 25 min · **Rest:** 20 min\n\n### Equipment:\n* Heavy casserole or deep roasting tin with lid or foil\n* Meat thermometer\n* Two forks\n* Mixing bowl for the slaw\n\n### Ingredients:\n**For the pork:**\n* 1.5 kg boneless pork shoulder, in one piece\n* 2 tbsp (25 g) dark brown sugar\n* 1 tbsp (15 g) smoked paprika\n* 2 tsp salt\n* 2 tsp garlic powder\n* 2 tsp onion powder\n* 1 tsp black pepper\n* 1 tsp ground cumin\n* 1/2 tsp cayenne pepper\n* 100 ml apple cider vinegar\n* 100 ml water\n\n**For the sauce:**\n* 200 ml barbecue sauce, plus extra to serve\n* 1 tbsp (15 ml) apple cider vinegar\n* 1 tbsp (15 ml) honey\n\n**For the slaw:**\n* 1/4 small white cabbage (about 200 g), finely shredded\n* 1 carrot (about 100 g), coarsely grated\n* 3 tbsp (45 g) mayonnaise\n* 1 tbsp (15 ml) apple cider vinegar\n* 1/2 tsp salt\n\n**To serve:**\n* 4 soft brioche buns, split and toasted\n* Pickled gherkins\n\n### Instructions:\n1. Heat the oven to 150°C (130°C fan). Mix all the dry rub ingredients in a small bowl.\n2. Pat the pork dry and massage the rub generously over every surface, working it into any creases.\n3. Place the pork fat-side up in the casserole. Pour the vinegar and water around the meat, not over it, to avoid washing off the rub.\n4. Cover tightly and cook for 3 hours. The meat is ready when a fork twists easily in the thickest part and the internal temperature has reached at least 93°C.\n5. Remove the lid and spoon the pan juices over the pork. Raise the oven to 220°C (200°C fan) and roast for 25 minutes uncovered until the surface darkens and forms a crust.\n6. Rest the pork on a board for 20 minutes, loosely tented with foil. Meanwhile, make the slaw: toss the cabbage, carrot, mayonnaise, vinegar and salt. Chill until needed.\n7. Skim the fat from the pan juices. Mix 100 ml of juices with the barbecue sauce, vinegar and honey in a small pan and simmer for 5 minutes until glossy.\n8. Pull the pork apart with two forks, discarding any large pieces of fat. Toss with the sauce until moist.\n9. Pile into the toasted buns, topped with slaw and extra sauce.\n\n### Tips:\n* A bone-in shoulder gives more flavour but needs 30 minutes longer.\n* Do not skip the rest, as it lets the meat reabsorb its juices.\n* If the pan dries during cooking, add a splash of water.\n* Check with a thermometer; the meat is ready when it feels soft like butter when probed.\n\n### Make ahead and storage:\n* The pork can be cooked a day ahead and shredded. Reheat covered at 160°C (140°C fan) for 20 minutes with some juices.\n* Leftovers keep in the fridge for 4 days and in the freezer for 3 months.\n\n### Variations:\n* Use the pulled pork in tacos, nachos or on baked potatoes.",
    servings: 4,
    slug: "bbq-pulled-pork-sandwich",
    time: 240,
    prepTime: 15,
    cookTime: 205,
    cuisines: [14], // American
    categories: [6, 22, 2], // Sandwiches, Wraps and Rolls, Pork, Lunch
  },
  {
    id: 15,
    title: "Eggs Benedict",
    description:
      "Poached eggs served on English muffins with ham and hollandaise sauce.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/eggs-benedict.webp"),
    content:
      "Eggs Benedict is the brunch classic of a toasted English muffin, ham, a perfectly poached egg and a warm, buttery hollandaise. Two techniques decide whether it works: a hollandaise that does not split, and eggs poached in barely trembling water. Prepare the sauce first, keep it warm, then poach the eggs and assemble at the last moment.\n\n**Prep:** 15 min · **Cook:** 20 min\n\n### Equipment:\n* Heatproof bowl and saucepan for a bain-marie\n* Balloon whisk\n* Wide, deep saucepan for poaching\n* Slotted spoon\n* Small saucepan\n\n### Ingredients:\n**For the hollandaise:**\n* 150 g unsalted butter\n* 3 large egg yolks\n* 1 tbsp (15 ml) lemon juice\n* 1 tbsp (15 ml) water\n* 1/4 tsp salt\n* Pinch of cayenne pepper\n\n**For the eggs:**\n* 4 very fresh large eggs\n* 1 tbsp (15 ml) white wine vinegar\n\n**To assemble:**\n* 2 English muffins, split\n* 1 tbsp (15 g) soft butter\n* 4 thick slices of cooked ham (about 120 g)\n* 1 tsp finely chopped chives, to finish\n\n### Instructions:\n1. Melt the butter in a small pan over low heat, then keep it warm. Skim the foam from the surface; keep the clear butter and milky solids.\n2. Set the heatproof bowl over a pan of barely simmering water (the bowl should not touch the water). Add the yolks, lemon juice and water and whisk continuously for 3–4 minutes until pale, thick and doubled in volume. It should leave ribbons when the whisk is lifted.\n3. Remove the bowl from the heat and slowly whisk in the warm butter, a few drops at a time at first, then in a thin stream. Whisk until thick and glossy. Season with salt and cayenne.\n4. If the sauce is too thick, add a teaspoon of warm water. Keep it warm over the off-heat pan, covered. If it splits, whisk in 1 tsp hot water or a fresh yolk to bring it back.\n5. Fill the wide pan with 8 cm of water, add the vinegar and bring to a gentle simmer, with just small bubbles on the base. Crack each egg into a small cup.\n6. Stir the water to make a gentle whirlpool and slide in 2 eggs. Poach for 3 minutes until the whites are set and the yolks still wobble. Lift out with a slotted spoon onto kitchen paper. Repeat with the other eggs.\n7. Meanwhile, toast the muffins until golden and spread with the butter. Warm the ham in a dry pan for 1 minute.\n8. Top each muffin half with ham, an egg and a generous spoonful of hollandaise.\n9. Finish with chives and a pinch of cayenne. Serve immediately.\n\n### Tips:\n* Fresh eggs hold together better; the whites of old eggs spread into wisps.\n* If hollandaise gets too hot, it scrambles; if it cools, it thickens. Keep it just warm.\n* Poached eggs can be done in advance and kept in cold water for up to 2 hours; reheat in hot water for 1 minute.\n* Warm the plates in a low oven so the muffins and eggs stay hot while you finish the sauce.\n* A splash of the poaching water can rescue a hollandaise that has thickened too much.\n\n### Make ahead and storage:\n* Hollandaise does not store well; use within 1 hour.\n* Poached eggs can be refrigerated in water for 1 day.\n\n### Variations:\n* Swap ham for smoked salmon (Eggs Royale) or wilted spinach (Eggs Florentine).",
    servings: 2,
    slug: "eggs-benedict",
    time: 35,
    prepTime: 15,
    cookTime: 20,
    cuisines: [14], // American
    categories: [1], // Breakfast
  },
  {
    id: 16,
    title: "Vegetable Stir-Fry",
    description: "A quick stir-fry with fresh vegetables and soy sauce.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/vegetable-stir-fry.webp"),
    content:
      "A good vegetable stir-fry is quick, colourful and crunchy, with a glossy sauce that clings to the vegetables rather than pooling in the pan. The secrets are very high heat, vegetables cut to even sizes and added in order of how long they take to cook, and a sauce that is mixed ahead. Eat it immediately, with steamed rice or noodles.\n\n**Prep:** 10 min · **Cook:** 5 min\n\n### Equipment:\n* Large wok or large frying pan\n* Wok spatula or wooden spoon\n* Small bowl for the sauce\n\n### Ingredients:\n**For the sauce:**\n* 2 tbsp (30 ml) soy sauce\n* 1 tbsp (15 ml) oyster sauce (or mushroom sauce)\n* 1 tsp (5 ml) sesame oil\n* 1 tsp cornflour\n* 1 tsp sugar\n* 3 tbsp (45 ml) water\n\n**For the stir-fry:**\n* 2 tbsp (30 ml) vegetable oil\n* 3 cloves garlic, finely chopped\n* 1 tbsp (about 10 g) fresh ginger, finely grated\n* 1 red pepper (about 150 g), sliced\n* 1 carrot (about 100 g), thinly sliced on the diagonal\n* 150 g broccoli, cut into small florets\n* 100 g mangetout\n* 100 g button mushrooms, quartered\n* 1 small head pak choi (about 150 g), leaves separated\n* 2 spring onions, sliced\n* 1 tbsp toasted sesame seeds\n\n### Instructions:\n1. Whisk the sauce ingredients together in a small bowl until the cornflour dissolves. Set next to the hob with all the cut vegetables, because the cooking goes fast.\n2. Heat the wok over high heat for 1 minute until it just starts to smoke. Add 1 tbsp of the oil and swirl.\n3. Add the carrot and broccoli and stir-fry for 2 minutes until the edges are bright and slightly charred.\n4. Add the pepper, mushrooms and mangetout and stir-fry for another 1–2 minutes. The vegetables should be crisp-tender, with a bite.\n5. Push the vegetables to one side, add the remaining oil to the cleared space and fry the garlic and ginger for 15 seconds until fragrant.\n6. Add the pak choi and toss for 30 seconds until the leaves just begin to wilt.\n7. Stir the sauce, pour it over and toss constantly for 30 seconds until it bubbles and coats the vegetables in a glossy glaze.\n8. Scatter over the spring onions and sesame seeds, and serve immediately.\n\n### Tips:\n* Dry vegetables well after washing, as water cools the pan and steams the food.\n* Do not crowd the wok. Cook in two batches if your pan is small.\n* Cut the hard vegetables smaller than soft ones so everything cooks evenly.\n* Any crisp vegetables work: baby corn, courgette, sugar snaps or green beans fit the same method.\n* Finish with a squeeze of lime for brightness.\n* Keep the heat high throughout; if the pan cools, the vegetables release water and stew.\n* Cut everything before turning on the hob, since there is no time to chop once cooking starts.\n* Taste the sauce first and add a pinch of sugar or splash of rice vinegar to balance it.\n\n### Make ahead and storage:\n* The sauce keeps in the fridge for 1 week.\n* Leftovers keep for 1 day in the fridge, though they soften; reheat in a hot pan for 2 minutes.\n\n### Variations:\n* Add cubes of firm tofu, fried first until golden, or a handful of cashews.\n* Use chilli oil for a spicy finish.\n\n### To serve:\n* Serve with steamed jasmine rice or egg noodles tossed in a little sesame oil.\n* For extra protein, add cooked prawns, sliced chicken or fried tofu at step 7.",
    servings: 2,
    slug: "vegetable-stir-fry",
    time: 15,
    prepTime: 10,
    cookTime: 5,
    cuisines: [2], // Chinese
    categories: [3, 10, 31], // Dinner, Sides, Vegetarian
  },
  {
    id: 17,
    title: "Cheeseburger",
    description:
      "A grilled beef patty topped with melted cheese, lettuce, and tomato in a bun.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/cheeseburger.webp"),
    content:
      "A great cheeseburger is a simple thing done well: a thick, juicy beef patty with a crisp crust, melted cheese and a toasted bun. Use mince with enough fat, handle it as little as possible, and season only the outside. This recipe makes one burger and is easily doubled.\n\n**Prep:** 5 min · **Cook:** 10 min\n\n### Equipment:\n* Cast-iron pan or heavy frying pan\n* Fish slice\n* Mixing bowl\n\n### Ingredients:\n**For the patty:**\n* 150 g beef mince (20% fat)\n* 1/2 tsp salt\n* Black pepper\n* 1 tsp vegetable oil\n\n**To assemble:**\n* 1 slice of Cheddar or American cheese\n* 1 soft brioche bun, split\n* 1 tsp (5 g) butter, softened\n* 1 tbsp (15 g) mayonnaise\n* 1 tsp (5 g) ketchup\n* 1 tsp (5 g) mustard\n* 2 slices dill pickle\n* 1 thin slice of tomato\n* 1 leaf crisp lettuce\n* 2 thin rings red onion\n\n### Instructions:\n1. Shape the mince gently into a loose ball, then flatten to a patty about 2 cm thick and 10 cm wide. Press a shallow dimple into the centre with your thumb to prevent it puffing up.\n2. Chill the patty for 5 minutes while you prepare the toppings. Slice the tomato and onion, wash the lettuce and mix the mayonnaise, ketchup and mustard in a bowl.\n3. Spread the butter over the cut sides of the bun. Toast in a dry pan over medium heat for 1 minute until golden, then set aside.\n4. Heat the pan over high heat for 2 minutes until it is very hot, then add the oil. Season the patty on both sides with the salt and pepper just before cooking.\n5. Cook the patty for 3 minutes without moving it, until a deep brown crust forms and the juices begin to rise. Press nothing down.\n6. Flip once and top with the cheese. Cook for another 2–3 minutes, covering the pan with a lid for the last minute to melt the cheese. The patty should reach 70°C inside for medium.\n7. Rest the burger on the bun for 1 minute. Spread the sauce over the top bun and build: bottom bun, lettuce, patty with cheese, tomato, onion, pickles and top bun.\n8. Serve straight away.\n\n### Tips:\n* Cold meat and fat keep the patty juicy; handle the mince as little as you can.\n* Never press the patty with the spatula, which squeezes out the juices.\n* Salt too early draws out water and makes the texture dense.\n* Toast the bun even if you are short of time; it stops the juices soaking the bread.\n* Use a pan that holds heat well, such as cast iron, to build a proper crust.\n* Leave the patty alone while it sears, and flip it only once for the best crust.\n* If cooking several burgers, use two pans or work in batches and keep the cooked ones warm in a low oven at 100°C (80°C fan).\n* For food safety, cook minced beef until at least 70°C in the centre.\n\n### Make ahead and storage:\n* Shaped, uncooked patties keep in the fridge for 1 day, wrapped, or in the freezer for 2 months, separated with baking paper.\n* Cook frozen patties from frozen, adding 2 minutes per side.\n\n### Variations:\n* Add crisp bacon, or top with caramelised onions.\n* Make a double with two 100 g patties and two cheese slices.\n\n### To serve:\n* Serve with chips or a crisp salad and a cold drink.\n* For a pub-style burger, swap the sauce for a spoonful of relish and add a fried onion ring.",
    servings: 1,
    slug: "cheeseburger",
    time: 15,
    prepTime: 5,
    cookTime: 10,
    cuisines: [14], // American
    categories: [12, 24], // Burgers, Beef
  },
  {
    id: 18,
    title: "Lamb Curry",
    description:
      "A slow-cooked lamb curry made with aromatic spices and a rich gravy.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/lamb-curry.webp"),
    content:
      "A slow-simmered lamb curry should have meat that yields to a spoon and a deep, glossy gravy built on well-browned onions and freshly toasted spices. This North Indian-style version uses lamb shoulder, which has enough fat and connective tissue to stay succulent through long cooking. Patience at the onion stage is what gives the sauce its colour and depth.\n\n**Prep:** 20 min · **Cook:** 1 h 40 min\n\n### Equipment:\n* Heavy-based casserole or Dutch oven with lid\n* Wooden spoon\n* Mixing bowl\n\n### Ingredients:\n**For the marinade:**\n* 800 g boneless lamb shoulder, cut into 4 cm cubes\n* 150 g full-fat plain yoghurt\n* 1 tbsp (about 10 g) fresh ginger, grated\n* 3 cloves garlic, grated\n* 1 tsp ground turmeric\n* 1 tsp salt\n\n**For the curry:**\n* 3 tbsp (45 ml) vegetable oil or ghee\n* 4 green cardamom pods, lightly crushed\n* 1 cinnamon stick\n* 4 cloves\n* 2 bay leaves\n* 2 large onions (about 400 g), finely sliced\n* 1 tbsp (15 g) tomato purée\n* 2 tsp ground coriander\n* 2 tsp ground cumin\n* 1 tsp Kashmiri chilli powder\n* 1 tsp garam masala\n* 2 large tomatoes (about 300 g), chopped\n* 350 ml hot water\n* 1 tsp salt, or to taste\n* 2 tbsp roughly chopped fresh coriander\n\n### Instructions:\n1. Mix the lamb with the yoghurt, ginger, garlic, turmeric and salt in a bowl. Leave for 20 minutes at room temperature while you slice the onions and measure out the spices.\n2. Heat the oil in the casserole over medium heat. Add the cardamom, cinnamon, cloves and bay leaves and fry for 30 seconds until the spices crackle and smell fragrant.\n3. Add the onions and fry for 12–15 minutes, stirring often, until deep golden brown. Add a splash of water if they stick. This is the base for the sauce, so do not rush it.\n4. Stir in the tomato purée, coriander, cumin and chilli and cook for 1 minute.\n5. Add the lamb with its marinade. Turn the heat to medium-high and cook for 8 minutes, stirring, until the meat has lost its raw colour and the oil starts to separate at the edges.\n6. Add the chopped tomatoes and cook for 5 minutes until they break down into the sauce.\n7. Pour in the hot water, scraping the bottom of the pot. Bring to a simmer, cover and cook over low heat for 1 hour 10 minutes, stirring every 20 minutes, until the lamb is fork-tender.\n8. If the sauce is thin, remove the lid for the last 10 minutes to thicken. It should coat the meat. Skim off any excess oil if you like.\n9. Stir in the garam masala and a squeeze of lemon if you wish, taste for salt and scatter with fresh coriander.\n\n### Tips:\n* Trim excess hard fat but leave some, as it adds richness.\n* Yoghurt may curdle if the heat is too high; keep it at a gentle simmer once the water is added.\n* The curry improves overnight as the flavours meld.\n\n### Make ahead and storage:\n* Keeps in the fridge for 4 days and in the freezer for 3 months. Reheat gently with a splash of water.\n\n### To serve:\n* Serve with basmati rice, warm naan and cucumber raita.\n\n### Variations:\n* Add 2 peeled, diced potatoes for the last 25 minutes of cooking for a more filling curry.",
    servings: 4,
    slug: "lamb-curry",
    time: 120,
    prepTime: 20,
    cookTime: 100,
    cuisines: [4], // Indian
    categories: [17, 3], // Lamb, Dinner
  },
  {
    id: 19,
    title: "Shrimp Scampi",
    description:
      "A pasta dish with shrimp, garlic, and butter in a white wine sauce.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/shrimp-scampi.webp"),
    content:
      "Shrimp scampi is a quick Italian-American dish of prawns in garlic, white wine, lemon and butter, tossed through linguine. The sauce is emulsified with cold butter and a little pasta water so it turns glossy and clings to the noodles. The whole dish is made in the time the pasta takes to cook, so have everything prepared before you start.\n\n**Prep:** 15 min · **Cook:** 15 min\n\n### Equipment:\n* Large pot\n* Large, deep frying pan\n* Tongs\n\n### Ingredients:\n**For the pasta:**\n* 350 g linguine\n* 1 tbsp (20 g) salt, for the pasta water\n\n**For the scampi:**\n* 500 g raw king prawns, peeled and deveined\n* 1/2 tsp salt\n* 1/4 tsp black pepper\n* 2 tbsp (30 ml) olive oil\n* 4 cloves garlic, thinly sliced\n* 1/2 tsp chilli flakes\n* 120 ml dry white wine\n* 60 g cold unsalted butter, cubed\n* Zest and juice of 1 lemon\n* 3 tbsp finely chopped fresh flat-leaf parsley\n\n### Instructions:\n1. Bring 3 litres of water to the boil in a large pot and add the salt. Pat the prawns dry and season with the salt and pepper. Zest and juice the lemon and chop the parsley.\n2. Cook the linguine for 1 minute less than the packet time, usually 8–9 minutes, until al dente. Reserve 150 ml of pasta water, then drain.\n3. While the pasta cooks, heat 1 tbsp oil in the frying pan over medium-high heat. Add the prawns in a single layer and cook for 1–2 minutes per side until pink and just curled. Transfer to a plate. Do not overcook, as they will finish in the sauce.\n4. Lower the heat to medium. Add the remaining oil, garlic and chilli flakes and cook for 30–60 seconds, stirring, until the garlic is fragrant and pale gold. Do not let it brown or it will turn bitter.\n5. Pour in the wine and simmer for 3–4 minutes until reduced by half.\n6. Turn the heat to low and whisk in the cold butter a few cubes at a time until the sauce turns glossy and slightly thick. Add the lemon juice and 60 ml of the pasta water.\n7. Add the drained linguine and toss for 1 minute, adding more pasta water if the sauce looks tight.\n8. Return the prawns and any juices to the pan with the lemon zest and parsley. Toss for 30 seconds to warm through.\n9. Taste and adjust with salt and lemon. Serve immediately.\n\n### Tips:\n* Buy raw prawns, not pre-cooked, which turn rubbery when reheated.\n* Keep the butter cold and the heat low so the sauce emulsifies instead of splitting.\n* Frozen prawns work: thaw overnight in the fridge and dry thoroughly.\n* Taste the sauce before adding the prawns back: it should be bright with lemon and gently salty.\n* Do not let the pasta wait; scampi sauce is thinnest and best the moment it is tossed.\n\n### Make ahead and storage:\n* The prawns and sauce are best eaten immediately. Leftovers keep in the fridge for 1 day; reheat gently on low heat.\n\n### Variations:\n* Replace the wine with chicken stock and a tablespoon of extra lemon juice.\n* Swap linguine for crusty bread to mop up the sauce.\n\n### To serve:\n* Serve with a green salad and crusty bread for mopping up the sauce.\n* A small handful of chopped tomatoes added with the wine gives a fresher, lighter sauce.",
    servings: 4,
    slug: "shrimp-scampi",
    time: 30,
    prepTime: 15,
    cookTime: 15,
    cuisines: [1], // Italian
    categories: [19, 21], // Seafood, Pasta
  },
  {
    id: 20,
    title: "Pancakes",
    description:
      "Fluffy pancakes served with syrup, butter, or fruit toppings.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/pancakes.webp"),
    content:
      "Fluffy American-style pancakes are thick, tender and golden, ready for butter and maple syrup. Their lift comes from baking powder, a rested batter and a light touch: stir only until the flour disappears. Cook them on medium heat in a lightly greased pan, and flip when bubbles form and burst on the surface. This recipe makes about 16 pancakes to feed 8.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n* Large non-stick frying pan or griddle\n* Large mixing bowl and whisk\n* Fish slice\n* Ladle (about 60 ml)\n\n### Ingredients:\n**For the batter:**\n* 300 g plain flour\n* 3 tbsp (40 g) caster sugar\n* 1 tbsp (12 g) baking powder\n* 1/2 tsp salt\n* 500 ml whole milk\n* 2 large eggs\n* 60 g unsalted butter, melted and cooled, plus extra for the pan\n* 1 tsp vanilla extract\n\n**To serve:**\n* Maple syrup\n* Butter\n* Fresh berries\n\n### Instructions:\n1. Whisk the flour, sugar, baking powder and salt in a large bowl. Make a well in the middle.\n2. In a jug, whisk the milk, eggs, melted butter and vanilla together until smooth.\n3. Pour the wet ingredients into the dry and stir with a spatula until just combined. The batter should be thick, with a few small lumps. Do not overmix, or the pancakes will be tough.\n4. Let the batter rest for 5 minutes. It will thicken and begin to bubble slightly as the baking powder works. Meanwhile, heat the oven to 100°C (80°C fan) to keep pancakes warm.\n5. Heat the pan over medium heat for 2 minutes and rub with a little butter. Test the heat with a drop of batter; it should sizzle gently.\n6. Ladle about 60 ml of batter per pancake into the pan, leaving space between them. Cook for 2 minutes until bubbles form on the surface, the edges look set and the underside is golden.\n7. Flip once and cook for 1 minute more until golden and cooked through. Press gently; they should spring back.\n8. Move the finished pancakes to a plate in the warm oven, uncovered, and repeat, buttering the pan between batches.\n9. Serve stacked, with butter, syrup and berries.\n\n### Tips:\n* If the first pancake is too dark, lower the heat. The first one is a test.\n* Adding a little extra milk loosens the batter if it thickens too much.\n* Do not press down on pancakes while cooking, which squeezes out the air.\n* Check the baking powder is in date; old powder gives flat, dense pancakes.\n* A little melted butter in the batter helps browning and stops sticking.\n* Let the pan heat for the full 2 minutes; a too-cool pan gives pale, flat pancakes.\n* Wipe out the pan with kitchen paper between batches if burnt butter builds up.\n* Mix wet and dry separately and combine only at the end, so the baking powder keeps its lift.\n\n### Make ahead and storage:\n* The batter keeps in the fridge for 12 hours, though it will lose some lift.\n* Cooked pancakes keep in the fridge for 2 days or in the freezer for 2 months. Reheat in a toaster or a 180°C (160°C fan) oven for 5 minutes.\n\n### Variations:\n* Fold 100 g blueberries or chocolate chips into the batter.\n* Swap half the milk for buttermilk and use 1/2 tsp bicarbonate of soda in place of 1 tsp of the baking powder.\n\n### To serve:\n* Serve with crisp bacon and maple syrup for a sweet-and-salty brunch.\n* Stack them with whipped cream and sliced banana for a dessert version.",
    servings: 8,
    slug: "pancakes",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [14], // American
    categories: [1, 5, 31], // Breakfast, Pancakes, Vegetarian
  },
  {
    id: 21,
    title: "Steak Frites",
    description: "A classic French dish of steak served with crispy fries.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/steak-frites.webp"),
    content:
      "Steak frites is the French bistro staple of a well-seared steak with a pat of herb butter and a heap of crisp fries. The steak is cooked in a smoking-hot pan, basted with butter and rested, while the fries are fried twice for a fluffy inside and a crackling crust. Make the butter first and have everything ready, as the steak and second fry finish together.\n\n**Prep:** 15 min · **Cook:** 20 min\n\n### Equipment:\n* Heavy cast-iron pan\n* Deep pan or fryer and thermometer\n* Wire rack and kitchen paper\n* Meat thermometer\n\n### Ingredients:\n**For the herb butter:**\n* 60 g unsalted butter, softened\n* 1 clove garlic, grated\n* 1 tbsp finely chopped fresh parsley\n* 1 tsp finely chopped fresh thyme leaves\n* 1/4 tsp salt\n\n**For the frites:**\n* 500 g floury potatoes, cut into 1 cm sticks\n* 1 litre vegetable oil, for frying\n* Flaky sea salt\n\n**For the steak:**\n* 2 sirloin or ribeye steaks (about 250 g each, 2.5 cm thick), at room temperature\n* 1 tsp salt\n* 1/2 tsp black pepper\n* 1 tbsp (15 ml) vegetable oil\n* 1 tbsp (15 g) butter\n* 2 sprigs fresh thyme\n* 2 cloves garlic, lightly crushed\n\n### Instructions:\n1. Mash the herb butter ingredients together, roll into a log in baking paper and chill in the freezer while you cook.\n2. Rinse the potato sticks in cold water, then dry thoroughly in a tea towel. Take the steaks out of the fridge and season them with salt and pepper on both sides.\n3. Heat the oil in the deep pan to 150°C. Fry the potatoes in two batches for 5–6 minutes until soft and pale, not coloured. Drain on kitchen paper.\n4. Heat the heavy pan over high heat for 3 minutes until smoking. Add the vegetable oil and lay the steaks away from you.\n5. Sear for 3 minutes without moving, until a dark brown crust forms. Flip, and cook for 2 minutes more.\n6. Add the butter, thyme and garlic. Tilt the pan and spoon the foaming butter over the steaks for 1 minute. Medium-rare is 52–54°C at the centre; add a minute for medium (58°C).\n7. Move the steaks to a warm plate and rest, uncovered, for 5 minutes. Meanwhile, increase the oil temperature to 190°C.\n8. Fry the potatoes again for 2–3 minutes until deep golden and crisp, then drain and toss with flaky salt.\n9. Slice the steak against the grain if you like. Top each portion with a slice of herb butter and serve with the frites.\n\n### Tips:\n* Pat the steaks dry before seasoning; a wet surface will not sear.\n* Resting matters: it lets the juices redistribute through the meat.\n* Use a thermometer rather than guessing, as steak thickness varies.\n* Use a heavy pan large enough that the steaks do not touch, so they sear rather than steam.\n* Salt the frites the moment they leave the oil, while they are still glistening.\n* Slice the steak against the grain and spoon over any resting juices.\n* Open a window or switch on the extractor, as searing creates smoke.\n* For a thicker steak, finish in an oven at 180°C (160°C fan) for 3–5 minutes after searing.\n\n### Make ahead and storage:\n* The herb butter keeps for 1 week in the fridge or 3 months in the freezer.\n* Steak is best eaten immediately; slice any leftovers cold into salads.\n\n### Variations:\n* Serve with a peppercorn sauce made from the pan juices, 50 ml brandy and 100 ml cream.",
    servings: 2,
    slug: "steak-frites",
    time: 35,
    prepTime: 15,
    cookTime: 20,
    cuisines: [7], // French
    categories: [24, 3], // Beef, Dinner
  },
  {
    id: 22,
    title: "Caprese Salad",
    description:
      "A light Italian salad made with fresh tomatoes, mozzarella, and basil.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/caprese-salad.webp"),
    content:
      "Caprese is the simplest of Italian salads, from the island of Capri: ripe tomatoes, fresh mozzarella and basil, dressed with olive oil and salt. With only a few ingredients, quality is everything. Use tomatoes ripened on the vine, creamy mozzarella and your best olive oil, and serve at room temperature so the flavours open up.\n\n**Prep:** 10 min\n\n### Equipment:\n* Serrated knife\n* Serving platter\n\n### Ingredients:\n* 3 large ripe tomatoes (about 450 g), at room temperature\n* 250 g fresh mozzarella (buffalo or cow's milk), drained\n* 1 handful (about 15 g) fresh basil leaves\n* 3 tbsp (45 ml) extra-virgin olive oil\n* 1/2 tsp flaky sea salt\n* Freshly ground black pepper\n* 1 tsp balsamic glaze (optional)\n\n### Instructions:\n1. Take the tomatoes out of the fridge, if they were stored there, at least 30 minutes ahead. Cold dulls both flavour and sweetness.\n2. Drain the mozzarella and pat it dry with kitchen paper; extra liquid would dilute the dressing. Leave it to stand for 5 minutes.\n3. Slice the tomatoes into 1 cm rounds using a serrated knife. Slice the mozzarella the same thickness.\n4. Arrange the tomatoes and mozzarella in alternating, overlapping slices on a platter.\n5. Tuck whole basil leaves between the slices. Tear any large leaves rather than chopping, which bruises them.\n6. Season with flaky salt and pepper, then drizzle with the olive oil. Add the balsamic glaze, if using, in a thin zigzag.\n7. Leave to stand for 5 minutes so the salt draws out a little tomato juice, which mixes with the oil into a light dressing. Serve straight away.\n\n### Tips:\n* Salt the tomatoes lightly on the plate rather than ahead of time, so they do not turn watery.\n* Skip the fridge entirely for the finished dish; it should be served at room temperature.\n* Choose heirloom or vine tomatoes in season. In winter, cherry tomatoes are the best option.\n* Cut the tomatoes at the last moment, as sliced tomatoes lose their juice quickly.\n* Taste a slice of tomato on its own first; if it is bland, a pinch more salt and a splash of vinegar can help.\n* Serve on a plate large enough to avoid stacking the slices.\n* A few drops of aged balsamic are enough; too much overpowers the delicate cheese.\n\n### Make ahead and storage:\n* Slice the components up to 1 hour ahead and keep them covered at room temperature; dress at the last minute.\n* Leftovers keep for 1 day in the fridge but lose their texture.\n\n### Variations:\n* Replace the balsamic with a few drops of lemon juice and a pinch of dried oregano.\n* Serve on grilled sourdough as bruschetta.\n\n### To serve:\n* Serve with focaccia or crusty bread to soak up the oil and tomato juice.\n* Serve as a starter with prosciutto or alongside grilled chicken and fish.\n* On a hot day, chill the plate (not the ingredients) for 10 minutes beforehand.\n\n### Notes on ingredients:\n* Mozzarella di bufala has the creamiest texture and a gentle tang; fior di latte is milder and holds its shape better when sliced.\n* Use basil picked just before serving. Basil blackens quickly once cut and refrigerated.\n* Good olive oil is a seasoning here, so choose a fruity, peppery bottle rather than a neutral one. A little goes a long way.",
    servings: 2,
    slug: "caprese-salad",
    time: 10,
    prepTime: 10,
    cookTime: 0,
    cuisines: [1], // Italian
    categories: [9, 2], // Salads, Lunch
  },
  {
    id: 23,
    title: "Tiramisu",
    description:
      "A traditional Italian dessert made with layers of coffee-soaked ladyfingers and mascarpone cream.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/tiramisu.webp"),
    content:
      "Tiramisu is the Italian no-bake classic of espresso-soaked sponge fingers layered with a light mascarpone and egg cream and dusted with cocoa. A brief dip in the coffee is key, as the biscuits soften as they chill and turn soggy if soaked too long. It must chill for at least 2 hours, ideally overnight, to set and develop its flavour.\n\n**Prep:** 20 min · **Cook:** 10 min · **Rest:** 2 h 30 min\n\n### Equipment:\n* 20 x 20 cm dish or 1.5 litre serving dish\n* Electric hand whisk\n* 2 large bowls and a heatproof bowl\n* Small saucepan\n* Fine sieve\n\n### Ingredients:\n**For the cream:**\n* 4 large egg yolks (very fresh)\n* 80 g caster sugar\n* 2 tbsp (30 ml) Marsala wine\n* 500 g mascarpone, at room temperature\n* 200 ml double cream, well chilled\n\n**For the layers:**\n* 250 ml strong espresso or very strong coffee, cooled\n* 3 tbsp (45 ml) Marsala, rum or coffee liqueur\n* 200 g savoiardi (sponge finger biscuits)\n* 3 tbsp (about 20 g) unsweetened cocoa powder\n* 30 g dark chocolate, finely grated\n\n### Instructions:\n1. Combine the cooled coffee and 3 tbsp Marsala in a shallow dish.\n2. Set the yolks, sugar and 2 tbsp Marsala in a heatproof bowl over a pan of barely simmering water, with the bowl not touching the water. Whisk constantly for 5–7 minutes until pale, thick and doubled in volume; it should reach about 70°C. Cool for 5 minutes.\n3. Beat the mascarpone in a separate bowl until smooth and loose, then fold in the cooled egg mixture until no streaks remain.\n4. In another bowl, whip the cold double cream to soft peaks. Gently fold it into the mascarpone mixture until smooth and airy. Do not overmix.\n5. Dip each biscuit into the coffee for 1–2 seconds per side. They should be moistened but still firm. Arrange half in a single layer in the dish.\n6. Spread half the cream over the biscuits and smooth it out. Repeat with another layer of dipped biscuits and the remaining cream.\n7. Level the top, cover loosely with cling film and chill for at least 2 hours until the cream is firm and the layers have merged. Overnight is better.\n8. Just before serving, dust generously with cocoa through a sieve and scatter over the grated chocolate.\n9. Cut into squares with a hot, wiped knife and serve cold.\n\n### Tips:\n* Use fresh eggs, as the yolks are only lightly cooked.\n* Cool the coffee fully; warm coffee will dissolve the biscuits.\n* Do not dip longer than 2 seconds, or the base turns mushy.\n* Chill the cream bowl and whisk for 10 minutes before whipping the cream so it stiffens quickly.\n* Ladyfingers vary in dryness; if yours are very soft, dip them for only 1 second.\n\n### Make ahead and storage:\n* Tiramisu is best made the day before. It keeps in the fridge, covered, for 3 days.\n* Dust with cocoa just before serving, as it absorbs moisture.\n* It can be frozen for 1 month before the cocoa is added.\n\n### Variations:\n* For an alcohol-free version, omit the Marsala and flavour the coffee with 1 tsp vanilla extract.\n\n### To serve:\n* Serve in small squares, as it is very rich, with a short espresso on the side.\n* For individual portions, assemble in small glasses and chill for 2 hours.",
    servings: 6,
    slug: "tiramisu",
    time: 180,
    prepTime: 20,
    cookTime: 10,
    cuisines: [1], // Italian
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 24,
    title: "Roast Chicken",
    description: "A simple roast chicken seasoned with herbs and garlic.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/roast-chicken.webp"),
    content:
      "A good roast chicken has crisp, golden skin, juicy meat and a pan of savoury juices for gravy. Salting the bird ahead and starting it in a very hot oven gives the skin its crackle, and a long rest lets the breast stay moist. Roasting it on a bed of vegetables flavours the juices and keeps the base of the bird from stewing.\n\n**Prep:** 10 min · **Cook:** 1 h 5 min · **Rest:** 15 min\n\n### Equipment:\n* Roasting tin\n* Meat thermometer\n* Kitchen string\n* Carving board and knife\n\n### Ingredients:\n**For the chicken:**\n* 1 whole chicken (about 1.6 kg), at room temperature\n* 1 tbsp (15 g) flaky sea salt\n* 1/2 tsp black pepper\n* 50 g soft unsalted butter\n* 1 lemon, halved\n* 1 head of garlic, halved horizontally\n* 4 sprigs fresh thyme\n\n**For the vegetables:**\n* 2 onions (about 300 g), cut into thick wedges\n* 3 carrots (about 300 g), cut into 4 cm chunks\n* 1 tbsp (15 ml) olive oil\n\n**For the gravy:**\n* 1 tbsp (10 g) plain flour\n* 250 ml chicken stock\n* Salt and pepper\n\n### Instructions:\n1. Heat the oven to 220°C (200°C fan). Pat the chicken completely dry with kitchen paper, inside and out.\n2. Mix the butter with the thyme leaves from 2 sprigs, salt and pepper. Loosen the skin over the breast gently and push the butter beneath it. Rub the remaining salt over the skin.\n3. Put the lemon, half the garlic and the remaining thyme in the cavity, and tie the legs together with string.\n4. Toss the onions and carrots with the oil in the tin and add the remaining garlic. Set the chicken, breast-up, on top.\n5. Roast for 15 minutes at 220°C (200°C fan) until the skin begins to brown. Reduce the oven to 190°C (170°C fan).\n6. Continue roasting for another 50 minutes, basting once with the pan juices, until the skin is deep golden and the juices run clear when you pierce the thigh. The thickest part of the thigh should reach 75°C.\n7. Transfer the chicken to a board, tent loosely with foil and rest for 15 minutes. Keep the vegetables warm in the switched-off oven.\n8. For the gravy, pour off all but 1 tbsp of fat from the tin. Stir in the flour over medium heat for 1 minute, then whisk in the stock and simmer for 5 minutes until slightly thickened. Strain and season.\n9. Carve the chicken into legs, thighs and breast slices. Serve with the vegetables and gravy.\n\n### Tips:\n* For the crispiest skin, leave the salted chicken uncovered in the fridge overnight, then bring to room temperature for 1 hour.\n* If the breast browns too much, cover it loosely with foil.\n* Do not baste too often, as opening the oven lowers its temperature.\n* Dry skin crisps; wet skin steams. Pat the bird well and avoid covering it in the oven.\n* Carve the breast across the grain for the most tender slices.\n\n### Make ahead and storage:\n* Leftover chicken keeps for 3 days in the fridge. Use it in sandwiches or soups.\n* Freeze the carcass to make stock.\n\n### Variations:\n* Add 600 g baby potatoes to the tin for the last 45 minutes.\n\n### To serve:\n* Serve with roast potatoes, seasonal greens and the gravy.\n* Use the leftover carcass to make stock: simmer with an onion and carrot for 2 hours.",
    servings: 4,
    slug: "roast-chicken",
    time: 90,
    prepTime: 10,
    cookTime: 65,
    cuisines: [14], // American
    categories: [18], // Chicken
  },
  {
    id: 25,
    title: "Goulash",
    description: "A Hungarian stew made with beef, onions, and paprika.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/goulash.webp"),
    content:
      "Goulash is Hungary's national stew: tender beef and onions simmered in a deep red paprika broth until it is rich and spoonable. Good paprika is the core flavour, and it must never burn, so it is stirred in off the heat. Slow cooking transforms inexpensive beef into meltingly soft chunks.\n\n**Prep:** 20 min · **Cook:** 1 h 40 min\n\n### Equipment:\n* Heavy casserole or Dutch oven with lid\n* Wooden spoon\n* Chopping board\n\n### Ingredients:\n**For the stew:**\n* 800 g beef chuck, cut into 3 cm cubes\n* 2 tbsp (30 ml) vegetable oil or lard\n* 2 large onions (about 400 g), finely chopped\n* 3 cloves garlic, crushed\n* 2 tbsp (about 15 g) sweet Hungarian paprika\n* 1 tsp smoked paprika\n* 1 tsp caraway seeds, lightly crushed\n* 2 tbsp (30 g) tomato purée\n* 1 red pepper (about 150 g), diced\n* 2 medium tomatoes (about 250 g), chopped\n* 2 bay leaves\n* 700 ml beef stock\n* 2 carrots (about 200 g), sliced\n* 2 medium potatoes (about 300 g), peeled and cut into 2.5 cm cubes\n* 1 1/2 tsp salt\n* Black pepper\n\n**To serve:**\n* 4 tbsp (60 g) soured cream\n* Fresh parsley, chopped\n\n### Instructions:\n1. Pat the beef dry and season with 1/2 tsp of the salt. Heat 1 tbsp oil in the casserole over high heat and brown the meat in two batches for 3–4 minutes each, until well coloured on all sides. Remove to a plate.\n2. Add the remaining oil, reduce the heat to medium and cook the onions for 8–10 minutes until soft and golden, scraping up the browned bits.\n3. Add the garlic and caraway and cook for 1 minute. Take the pot off the heat, then stir in both paprikas and tomato purée. Off the heat the paprika will not turn bitter. Stir for 30 seconds, then return to the heat.\n4. Return the beef to the pot with the pepper, tomatoes, bay leaves, stock, remaining salt and black pepper. Bring to a simmer, cover and cook on low heat for 50 minutes.\n5. Add the carrots and potatoes. Re-cover and simmer for a further 25 minutes, until the beef is fork-tender and the potatoes are soft.\n6. If the stew is too thin, uncover and simmer for 10 minutes. It should be thick enough to coat a spoon, but still brothy.\n7. Remove the bay leaves and taste for salt and paprika. Ladle into bowls and top with soured cream and parsley.\n\n### Tips:\n* Use good paprika, as old, stale paprika is dull and gritty.\n* Do not let the stew boil hard, which toughens the meat.\n* Goulash is even better the next day.\n* Cut the beef into even cubes so it cooks at the same pace.\n* Stir the soured cream at the table so each person controls how much they add.\n\n### Make ahead and storage:\n* Keeps in the fridge for 4 days and in the freezer for 3 months; leave the potatoes out for freezing.\n* Reheat gently, adding a splash of water.\n\n### To serve:\n* Serve with crusty bread, buttered egg noodles or small dumplings (csipetke).\n* Add a spoonful of finely chopped fresh dill to the bowls for a fresh finish.\n* Offer pickled cucumbers on the side for a sharp contrast to the rich stew.\n\n### Variations:\n* Replace half the beef with pork shoulder, or add a spoonful of pickled chillies.",
    servings: 4,
    slug: "goulash",
    time: 120,
    prepTime: 20,
    cookTime: 100,
    cuisines: [21], // Hungarian
    categories: [24, 3, 26], // Beef, Dinner, Stews
  },
  {
    id: 26,
    title: "Ramen",
    description:
      "A Japanese noodle soup with pork, soft-boiled eggs, and miso broth.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/ramen.webp"),
    content:
      "Ramen is the Japanese noodle soup built from three parts: a rich broth, a concentrated seasoning (tare) and chewy noodles with toppings. This home version makes a savoury chicken and pork broth in about an hour, seasoned with a soy tare, and finishes with a jammy marinated egg. It will not match a 12-hour tonkotsu, but is a satisfying, deeply flavoured bowl.\n\n**Prep:** 25 min · **Cook:** 55 min · **Rest:** 10 min\n\n### Equipment:\n* Large stockpot\n* Medium saucepan for the eggs\n* Fine sieve\n* Small pot for noodles\n* Zip-lock bag or small container\n\n### Ingredients:\n**For the broth:**\n* 600 g chicken wings\n* 300 g pork ribs, or pork neck bones\n* 1 onion (about 150 g), halved\n* 5 cloves garlic, smashed\n* 40 g fresh ginger, sliced\n* 3 spring onions, whites only\n* 10 g dried shiitake mushrooms\n* 1.5 litres water\n\n**For the tare (per two bowls):**\n* 4 tbsp (60 ml) soy sauce\n* 2 tbsp (30 ml) mirin\n* 1 tbsp (15 ml) sake\n* 1 tsp sugar\n* 1 tsp (5 ml) sesame oil\n\n**For the eggs:**\n* 2 large eggs\n* 4 tbsp (60 ml) soy sauce\n* 2 tbsp (30 ml) mirin\n* 4 tbsp (60 ml) water\n\n**For the bowls:**\n* 2 portions (about 200 g) fresh or dried ramen noodles\n* 100 g bean sprouts\n* 2 spring onions (green parts), thinly sliced\n* 4 slices cooked chashu pork or sliced roast pork\n* 1 sheet nori, halved\n* 1 tsp toasted sesame seeds\n* Chilli oil, to taste\n\n### Instructions:\n1. Put the chicken wings and pork ribs in the stockpot and cover with cold water. Bring to the boil, simmer for 5 minutes, then drain and rinse the bones to remove the scum. Clean the pot.\n2. Return the bones to the clean pot. Add the onion, garlic, ginger, spring onion whites, mushrooms and 1.5 litres of water. Bring to a gentle boil, then simmer uncovered for 45 minutes, skimming occasionally. It should reduce slightly and turn opaque.\n3. Meanwhile, boil the eggs: lower them into boiling water and cook for exactly 6 minutes 30 seconds for a jammy yolk. Transfer straight to iced water for 5 minutes, then peel.\n4. Mix the egg marinade (soy sauce, mirin and water) in a zip-lock bag, add the peeled eggs and marinate for 30 minutes, turning once.\n5. For the tare, heat the soy sauce, mirin, sake and sugar in a small saucepan for 3 minutes until the sugar dissolves, then add the sesame oil. Divide into the bottom of two deep bowls.\n6. Strain the broth through a fine sieve and return it to a clean pan. Reheat until it is steaming hot. Taste: it should be rich and savoury.\n7. Boil the noodles in a large pan of unsalted water according to the packet, usually 2–3 minutes, until springy. Drain well; wet noodles dilute the broth.\n8. Quickly blanch the bean sprouts in the noodle water for 15 seconds, then drain.\n9. Pour about 350 ml of hot broth into each bowl over the tare and stir. Add the noodles, folding them in with chopsticks.\n10. Top with pork, a halved egg, bean sprouts, spring onion, nori and sesame seeds, and add chilli oil if you like. Serve immediately.\n\n### Tips:\n* Season the broth with tare in the bowl, not the pot, so you control the strength.\n* Do not salt the noodle water, as ramen noodles already contain salt.\n* Slices of chashu can be warmed in the hot broth for 30 seconds.\n\n### Make ahead and storage:\n* The broth and tare keep for 4 days in the fridge and 3 months in the freezer.\n* Marinated eggs keep for 2 days, getting saltier.\n\n### Variations:\n* Add 1 tbsp (15 g) white miso to the tare for a miso ramen.\n* Add sweetcorn and a knob of butter for a Sapporo-style bowl.",
    servings: 2,
    slug: "ramen",
    time: 90,
    prepTime: 25,
    cookTime: 55,
    cuisines: [5], // Japanese
    categories: [8, 27], // Soups, Noodles
  },
  {
    id: 27,
    title: "Falafel",
    description:
      "Middle Eastern chickpea fritters, often served with pita bread and tahini.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/falafel.webp"),
    content:
      "Falafel are crisp, green-centred fritters of ground chickpeas and herbs, popular across the Middle East in pitta with salad and tahini sauce. They must be made with soaked, uncooked dried chickpeas: tinned ones turn the mixture into paste and make the falafel fall apart in the oil. Soak the chickpeas the night before, as the 40 minutes here covers only the making and frying.\n\n**Prep:** 25 min · **Cook:** 15 min\n\n### Equipment:\n* Food processor\n* Deep, heavy pan and thermometer\n* Slotted spoon\n* Small ice-cream scoop or 2 spoons\n\n### Ingredients:\n**For the falafel:**\n* 250 g dried chickpeas, soaked in cold water for 12–24 hours, then drained\n* 1 small onion (about 100 g), roughly chopped\n* 4 cloves garlic\n* 1 large handful (about 30 g) fresh parsley\n* 1 large handful (about 30 g) fresh coriander\n* 2 tsp ground cumin\n* 2 tsp ground coriander\n* 1 tsp salt\n* 1/2 tsp black pepper\n* 1/4 tsp cayenne pepper\n* 1 tsp baking powder\n* 2 tbsp (15 g) plain flour\n* 750 ml vegetable oil, for frying\n\n**For the tahini sauce:**\n* 3 tbsp (45 g) tahini\n* 3 tbsp (45 ml) cold water\n* 1 tbsp (15 ml) lemon juice\n* 1 small clove garlic, grated\n* 1/4 tsp salt\n\n**To serve:**\n* 4 pitta breads\n* 2 tomatoes, sliced\n* 1/2 cucumber, sliced\n* Pickled chillies or pickled turnip\n\n### Instructions:\n1. Drain and rinse the soaked chickpeas well. Pat them dry with a tea towel; excess water makes the mixture wet.\n2. Whisk the tahini, water, lemon juice, garlic and salt together until smooth and pourable. Set aside.\n3. Put the chickpeas, onion, garlic, parsley and coriander into a food processor. Pulse in short bursts for 1–2 minutes, scraping down the sides, until the mixture is finely chopped and holds together when pinched, with a texture like coarse couscous. Do not purée.\n4. Transfer to a bowl and mix in the cumin, ground coriander, salt, pepper, cayenne, baking powder and flour. Chill in the fridge for 10 minutes while the oil heats.\n5. Pour the oil into the deep pan and heat to 180°C. Test with a pinch of the mixture, which should sizzle at once.\n6. Shape the mixture into 16 small balls or patties, about 4 cm wide, pressing firmly so they hold together.\n7. Fry in batches of 5–6 for 3–4 minutes, turning occasionally, until deep golden brown. Drain on kitchen paper. Break one open to check: the inside should be bright green and fluffy, not pasty.\n8. Stuff warm pittas with falafel, tomato, cucumber and pickles and drizzle with the tahini sauce.\n\n### Tips:\n* Never use tinned chickpeas.\n* If a test falafel falls apart, add 1 tbsp flour or chill the mixture for longer.\n* Keep the oil steady at 180°C. Cold oil makes greasy falafel; too hot burns the outside before the middle cooks.\n\n### Make ahead and storage:\n* The raw mixture keeps in the fridge for 2 days. The shaped balls freeze well for 2 months and can be fried from frozen, adding 1 minute.\n* Cooked falafel can be reheated in a 200°C (180°C fan) oven for 8 minutes.\n\n### Variations:\n* Bake instead: brush with oil and bake at 220°C (200°C fan) for 25 minutes, turning once.",
    servings: 4,
    slug: "falafel",
    time: 40,
    prepTime: 25,
    cookTime: 15,
    cuisines: [12], // Middle Eastern
    categories: [6, 7, 31, 34, 2], // Sandwiches, Wraps and Rolls, Appetisers, Vegetarian, Beans and Lentils, Lunch
  },
  {
    id: 28,
    title: "Clam Chowder",
    description: "A creamy soup made with clams, potatoes, and celery.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/clam-chowder.webp"),
    content:
      "New England clam chowder is a thick, creamy soup of clams, potatoes, bacon and onion, traditionally served with oyster crackers. The base is built on rendered bacon fat and a light roux, and the clam juice gives it a briny backbone. Add the clams at the very end so they stay tender rather than rubbery.\n\n**Prep:** 15 min · **Cook:** 35 min\n\n### Equipment:\n* Heavy-based pot or Dutch oven (3 litre)\n* Wooden spoon\n* Colander (for draining clams)\n\n### Ingredients:\n**For the chowder:**\n* 150 g smoked streaky bacon, cut into 1 cm pieces\n* 1 tbsp (15 g) unsalted butter\n* 1 large onion (about 200 g), finely diced\n* 2 celery sticks (about 100 g), finely diced\n* 3 cloves garlic, minced\n* 3 tbsp (25 g) plain flour\n* 400 ml bottled clam juice\n* 200 ml whole milk\n* 300 ml double cream\n* 500 g waxy potatoes, peeled and cut into 1.5 cm cubes\n* 2 bay leaves\n* 4 sprigs fresh thyme\n* 2 x 200 g cans chopped clams, drained, with juice reserved\n* 1/2 tsp salt, or to taste\n* 1/2 tsp black pepper\n* Dash of Worcestershire sauce\n* 2 tbsp finely chopped chives\n\n**To serve:**\n* Oyster crackers or crusty bread\n\n### Instructions:\n1. Cook the bacon in the pot over medium heat for 6–8 minutes until the fat renders and the bacon is crisp. Lift out with a slotted spoon onto kitchen paper, leaving the fat in the pot.\n2. Add the butter, onion and celery to the pot and cook for 6 minutes, stirring, until soft and translucent but not brown. Add the garlic for 30 seconds.\n3. Sprinkle the flour over the vegetables and stir for 2 minutes to cook out the raw taste, until it forms a pale paste.\n4. Gradually pour in the clam juice (including the juice from the cans), stirring constantly to avoid lumps, then add the milk. Bring to a gentle simmer.\n5. Add the potatoes, bay leaves and thyme. Simmer for 12–15 minutes over medium-low heat until the potatoes are tender and the soup has thickened.\n6. For a thicker chowder, mash a few potato pieces against the side of the pot.\n7. Stir in the cream, drained clams, Worcestershire and half the bacon. Heat for 3–4 minutes, just until hot. Do not boil, as the clams will toughen and the cream may split.\n8. Remove the bay leaves and thyme stems, then taste for salt and pepper. Ladle into bowls and top with the remaining bacon and chives.\n\n### Tips:\n* Bacon and clam juice are both salty, so season at the end.\n* If the chowder is too thick, loosen with a splash of milk.\n* Fresh clams can be used: steam 1 kg in 100 ml water until open, then chop the meat and use the strained liquor in place of bottled juice.\n* Use waxy potatoes, as floury ones fall apart and make the chowder pasty.\n* Let the chowder sit for 5 minutes off the heat before serving to thicken slightly.\n\n### Make ahead and storage:\n* Chowder keeps for 3 days in the fridge. Reheat gently without boiling.\n* Not suitable for freezing, as the potatoes and cream turn grainy.\n\n### Variations:\n* Add 100 g sweetcorn kernels with the potatoes.\n\n### To serve:\n* Serve in warm bowls or hollowed-out sourdough bread bowls with a sprinkle of smoked paprika.\n* A squeeze of lemon at the end lifts the richness.",
    servings: 4,
    slug: "clam-chowder",
    time: 50,
    prepTime: 15,
    cookTime: 35,
    cuisines: [14], // American
    categories: [19, 8], // Seafood, Soups
  },
  {
    id: 29,
    title: "Beef Stroganoff",
    description:
      "A Russian dish made with beef and mushrooms in a creamy sauce, served over noodles.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/beef-stroganoff.webp"),
    content:
      "Beef stroganoff is a Russian dish of tender beef strips and mushrooms in a tangy, creamy sauce. It is quick when you use a tender cut, sear the beef in small batches over very high heat and add the soured cream at the end, off the boil. Serve over egg noodles or rice.\n\n**Prep:** 15 min · **Cook:** 25 min\n\n### Equipment:\n* Large, heavy frying pan or sauté pan\n* Wooden spoon\n* Medium pot for noodles\n\n### Ingredients:\n**For the stroganoff:**\n* 600 g beef fillet or sirloin, sliced into 1 cm strips against the grain\n* 1 1/4 tsp salt\n* 1/2 tsp black pepper\n* 3 tbsp (45 ml) vegetable oil\n* 30 g unsalted butter\n* 1 large onion (about 200 g), thinly sliced\n* 300 g chestnut mushrooms, sliced\n* 3 cloves garlic, minced\n* 1 tbsp (10 g) plain flour\n* 2 tsp tomato purée\n* 100 ml dry white wine or brandy\n* 250 ml beef stock\n* 1 tsp Dijon mustard\n* 1 tsp paprika\n* 150 g soured cream\n* 2 tbsp chopped fresh parsley\n* 1 tsp lemon juice\n\n**To serve:**\n* 300 g egg noodles or tagliatelle\n\n### Instructions:\n1. Pat the beef strips dry and season with 1 tsp salt and the pepper. Bring a pot of salted water to the boil for the noodles.\n2. Heat 1 tbsp of the oil in the large pan over high heat until smoking. Sear half the beef for 1–2 minutes per side until browned but still pink inside. Transfer to a plate; repeat with a second batch and another 1 tbsp of oil.\n3. Reduce the heat to medium and add the butter and remaining oil. Cook the onion for 5 minutes until soft and lightly golden.\n4. Add the mushrooms and fry for 6–8 minutes until all their liquid has evaporated and they are golden brown. Stir in the garlic for 30 seconds.\n5. Sprinkle in the flour and stir for 1 minute, then add the tomato purée and paprika.\n6. Pour in the wine and let it bubble for 2 minutes until reduced by about half, scraping the pan. Add the stock and mustard and simmer for 5 minutes until the sauce thickens enough to coat a spoon.\n7. Cook the noodles according to the packet, usually 6–8 minutes, until al dente, then drain.\n8. Turn the heat to low. Stir in the soured cream, a spoonful at a time, until the sauce is smooth. Do not let it boil.\n9. Return the beef and its juices to the pan and warm for 1 minute only, so it stays tender. Finish with lemon juice and parsley and check the seasoning.\n10. Serve over the noodles.\n\n### Tips:\n* Never boil after adding soured cream, as it will curdle.\n* Searing in batches prevents the meat from stewing in its own juices.\n* Cheaper cuts such as rump can be used, but slice them thinly and simmer for 20 minutes longer.\n* Slice the beef while partly frozen for neat, even strips.\n* Do not wash mushrooms in water; wipe them clean so they brown rather than steam.\n\n### Make ahead and storage:\n* The sauce, without the soured cream and beef, can be made 1 day ahead.\n* Leftovers keep in the fridge for 2 days; reheat on low heat.\n\n### Variations:\n* Add 2 chopped gherkins for a traditional tang.\n\n### To serve:\n* Serve with a simple green salad or steamed green beans, and extra parsley on top.\n* A teaspoon of smoked paprika scattered on top adds colour and warmth.",
    servings: 4,
    slug: "beef-stroganoff",
    time: 40,
    prepTime: 15,
    cookTime: 25,
    cuisines: [16], // Russian
    categories: [24, 3], // Beef, Dinner
  },
  {
    id: 30,
    title: "Avocado Toast",
    description:
      "Toasted bread topped with mashed avocado, olive oil, and seasoning.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/avocado-toast.webp"),
    content:
      "Avocado toast is a simple breakfast that is easy to get right: thick, crisp toast, a ripe avocado mashed with lemon and salt, and a good topping. The toast needs to be properly crunchy to support the creamy avocado, so use sturdy sourdough. This recipe makes one portion.\n\n**Prep:** 5 min · **Cook:** 5 min\n\n### Equipment:\n* Toaster or grill\n* Small non-stick pan\n* Fork\n\n### Ingredients:\n* 1 thick slice sourdough bread (about 60 g)\n* 1/2 large ripe avocado (about 100 g)\n* 1 tsp (5 ml) lemon juice\n* 1 tsp (5 ml) extra-virgin olive oil, plus extra to drizzle\n* 1/4 tsp flaky sea salt\n* 1 large egg\n* 1 tsp (5 ml) white wine vinegar\n* 1/4 tsp chilli flakes\n* 1 tsp toasted sesame seeds or pumpkin seeds\n* 1 small radish, thinly sliced (optional)\n* Black pepper\n\n### Instructions:\n1. Halve and stone the avocado and scoop half into a small bowl. Choose one that gives slightly when pressed at the stalk end.\n2. Mash the avocado coarsely with a fork, leaving some chunks. Stir in the lemon juice, olive oil and a pinch of salt. Taste and add more salt or lemon if needed.\n3. Toast the bread for 2–3 minutes until deep golden and crisp all the way through.\n4. For the egg, bring a small pan of water to a gentle simmer, with small bubbles on the base, and add the vinegar. Crack the egg into a cup and slide it into the water.\n5. Poach for 3 minutes until the white is set and the yolk still soft. Lift out with a slotted spoon onto kitchen paper.\n6. Spread the avocado generously over the toast, right to the edges.\n7. Top with the egg, a pinch of salt, chilli flakes, seeds and radish. Finish with black pepper and a drizzle of oil.\n8. Eat immediately, while the toast is still crisp.\n\n### Tips:\n* Mash the avocado only just before serving, as it browns after about 10 minutes.\n* To ripen a hard avocado quickly, put it in a paper bag with a banana overnight.\n* Rub the toast with a cut garlic clove for a savoury edge.\n* Season generously: avocado needs more salt and acid than most people expect.\n* Choose bread with an open, sturdy crumb. Soft sandwich bread collapses under the avocado.\n* If you prefer, cook the egg fried in butter with crisp edges, which takes about 3 minutes.\n* Flaky sea salt scattered on top at the end gives a pleasant crunch.\n* When cutting an avocado, twist the halves apart and tap the stone with the heel of the knife to remove it.\n\n### Make ahead and storage:\n* This is best eaten at once. If you must prepare ahead, keep the stone in unused avocado and cover it tightly with cling film pressed to the surface.\n\n### Variations:\n* Top with smoked salmon and capers, or with cherry tomatoes and feta.\n* Use a fried egg in place of a poached one.\n\n### To serve:\n* Serve with a squeeze of lime, a mug of strong coffee and a small bowl of fruit for a fuller breakfast.\n* Cut the toast into two or three pieces if you are sharing it as a snack.\n* For a vegan version, replace the egg with sliced tomatoes or a spoonful of hummus.\n* Try a drizzle of hot honey, or everything bagel seasoning, as a topping.",
    servings: 1,
    slug: "avocado-toast",
    time: 10,
    prepTime: 5,
    cookTime: 5,
    cuisines: [14], // American
    categories: [1, 11, 31, 2], // Breakfast, Snacks, Vegetarian, Lunch
  },
  {
    id: 31,
    title: "Paneer Tikka",
    description:
      "Grilled cubes of paneer marinated in spices and yogurt, served with mint chutney.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/paneer-tikka.webp"),
    content:
      "Paneer tikka is a North Indian starter of firm cheese marinated in spiced yoghurt, threaded onto skewers with peppers and onions, and cooked until charred at the edges. A thick, well-drained yoghurt marinade clings to the paneer and bakes into a flavourful crust. Cook it under a very hot grill or in a hot oven to get the characteristic smoky edge.\n\n**Prep:** 15 min · **Cook:** 12 min · **Rest:** 18 min\n\n### Equipment:\n* 8 metal skewers (or wooden ones soaked in water for 30 minutes)\n* Baking tray with a wire rack\n* Mixing bowl\n\n### Ingredients:\n**For the marinade:**\n* 150 g thick Greek yoghurt\n* 1 tbsp (15 ml) vegetable oil\n* 1 tbsp (about 10 g) fresh ginger, grated\n* 3 cloves garlic, grated\n* 1 tbsp (8 g) gram flour (besan)\n* 2 tsp Kashmiri chilli powder\n* 1 tsp ground cumin\n* 1 tsp garam masala\n* 1/2 tsp ground turmeric\n* 1 tsp dried fenugreek leaves (kasuri methi)\n* 1 tbsp (15 ml) lemon juice\n* 1 tsp salt\n\n**For the skewers:**\n* 400 g paneer, cut into 3 cm cubes\n* 1 green pepper (about 150 g), cut into 3 cm squares\n* 1 red onion (about 150 g), cut into 3 cm chunks, layers separated\n* 1 tbsp (15 ml) vegetable oil, for brushing\n\n**To serve:**\n* 1 lemon, cut into wedges\n* Mint chutney\n* Sliced red onion and fresh coriander\n\n### Instructions:\n1. In a mixing bowl, stir the marinade ingredients together until smooth. The marinade should be very thick; if it is runny, the paneer will not hold it.\n2. Add the paneer, pepper and onion and gently fold to coat everything. Marinate for 15 minutes at room temperature, or longer in the fridge.\n3. Heat the grill to its highest setting, with the rack positioned 10 cm from the element, or heat the oven to 240°C (220°C fan). Line the tray with foil and set a rack on top.\n4. Thread the paneer, pepper and onion alternately onto skewers, leaving small gaps so the heat circulates. Brush lightly with oil.\n5. Grill for 6 minutes, then turn the skewers and cook for another 4–6 minutes until the edges of the paneer are charred and golden and the vegetables are tender with dark spots.\n6. If the marinade begins to burn before the paneer is browned, lower the tray a shelf.\n7. Rest for 3 minutes, then squeeze with lemon and serve hot with chutney and onion rings.\n\n### Tips:\n* Do not marinate with the lemon juice for more than a few hours, as the acid makes paneer crumbly.\n* Pat paneer dry before marinating, so the coating sticks.\n* Cook on a hot barbecue for the best smoky flavour.\n* Soak wooden skewers for at least 30 minutes so they do not burn under the grill.\n* Turn the skewers carefully, as charred paneer is fragile.\n\n### Make ahead and storage:\n* The marinated, skewered paneer can be refrigerated for up to 12 hours before cooking.\n* Leftovers keep for 2 days in the fridge; reheat in a hot oven for 5 minutes.\n\n### Variations:\n* Replace the paneer with chicken thigh, cooked until it reaches 75°C.\n* Add pineapple chunks to the skewers for a sweet contrast.\n\n### To serve:\n* Sprinkle with chaat masala just before serving for a tangy finish.\n* To cook on a barbecue, oil the grill and cook over medium-high heat for 8–10 minutes, turning often.",
    servings: 4,
    slug: "paneer-tikka",
    time: 45,
    prepTime: 15,
    cookTime: 12,
    cuisines: [4], // Indian
    categories: [7, 31, 33], // Appetisers, Vegetarian, Grill and Barbecue
  },
  {
    id: 32,
    title: "Chicken Alfredo",
    description:
      "Pasta served with a creamy Alfredo sauce and grilled chicken.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/chicken-alfredo.webp"),
    content:
      "Chicken Alfredo is an Italian-American dish of fettuccine in a rich sauce of cream, butter and Parmesan, topped with sliced seared chicken. The sauce needs nothing else: no flour, no cheese powder. Freshly grated Parmesan melted into hot cream and pasta water gives a smooth, silky coat. Serve it immediately, because it thickens as it cools.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n* Large pot\n* Large, deep frying pan\n* Tongs\n\n### Ingredients:\n**For the chicken:**\n* 2 boneless, skinless chicken breasts (about 300 g in total), butterflied to 2 cm thick\n* 3/4 tsp salt\n* 1/2 tsp black pepper\n* 1/2 tsp garlic powder\n* 1 tbsp (15 ml) olive oil\n\n**For the pasta and sauce:**\n* 200 g fettuccine\n* 1 tbsp (20 g) salt, for the pasta water\n* 30 g unsalted butter\n* 3 cloves garlic, finely minced\n* 200 ml double cream\n* 70 g Parmesan, finely grated, plus extra to serve\n* Pinch of freshly grated nutmeg\n* 2 tbsp chopped fresh parsley\n\n### Instructions:\n1. Bring 2.5 litres of water to the boil and add the salt. Pat the chicken dry and season both sides with the salt, pepper and garlic powder.\n2. Heat the oil in the frying pan over medium-high heat. Cook the chicken for 5–6 minutes per side until deep golden and cooked through, with an internal temperature of 75°C.\n3. Transfer the chicken to a board to rest for 5 minutes, then slice it across the grain.\n4. Meanwhile, cook the fettuccine for 1 minute less than the packet time, usually 9–10 minutes, until al dente. Reserve 150 ml of pasta water, then drain.\n5. In the same pan (do not wipe it), reduce the heat to medium-low. Melt the butter and cook the garlic for 30 seconds until fragrant but not brown.\n6. Pour in the cream and bring to a gentle simmer. Cook for 3 minutes until it thickens slightly and coats the back of a spoon.\n7. Take the pan off the heat and stir in the Parmesan, a handful at a time, until smooth. Season with the nutmeg and pepper.\n8. Add the drained pasta to the sauce and toss with tongs for 1 minute, adding pasta water a splash at a time until the sauce is glossy and clings to the noodles.\n9. Divide between warm bowls, fan the chicken on top and sprinkle with parsley and extra Parmesan.\n\n### Tips:\n* Grate the Parmesan yourself from a block; pre-grated cheese has anti-caking agents that make the sauce grainy.\n* Keep the heat low once the cheese goes in, as high heat makes it clump and split.\n* Pound chicken to an even thickness so it cooks evenly.\n* Warm the bowls first; a creamy sauce cools and thickens fast.\n* Add pasta water gradually, as the sauce tightens quickly once off the heat.\n\n### Make ahead and storage:\n* Alfredo sauce thickens and separates as it cools. Leftovers keep in the fridge for 1 day; reheat in a pan over low heat with a splash of milk.\n\n### Variations:\n* Add 150 g steamed broccoli florets to the pasta.\n* Swap the chicken for seared prawns.\n\n### To serve:\n* Serve with a peppery rocket salad dressed in lemon juice to cut the richness.\n* For a lighter sauce, replace half the cream with whole milk, but simmer a little longer.",
    servings: 2,
    slug: "chicken-alfredo",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [1], // Italian
    categories: [3, 21], // Dinner, Pasta
  },
  {
    id: 33,
    title: "Baba Ganoush",
    description:
      "A smoky eggplant dip blended with tahini, garlic, and lemon juice.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/baba-ganoush.webp"),
    content:
      "Baba ganoush is a Levantine dip of smoky roasted aubergine blended with tahini, lemon and garlic. The smoke is the point, so the aubergines must be cooked until blackened and collapsed under a very hot grill or over a flame. Drain the pulp well before mixing, or the dip will be watery and bitter. It is traditionally eaten with warm flatbread.\n\n**Prep:** 5 min · **Cook:** 15 min · **Rest:** 5 min\n\n### Equipment:\n* Baking tray lined with foil\n* Colander or sieve\n* Mixing bowl and fork\n* Spoon\n\n### Ingredients:\n**For the dip:**\n* 3 medium aubergines (about 250 g each)\n* 3 tbsp (45 g) tahini\n* 2 tbsp (30 ml) lemon juice\n* 1 clove garlic, grated\n* 1/2 tsp ground cumin\n* 3/4 tsp salt\n* 2 tbsp (30 ml) extra-virgin olive oil, plus extra to serve\n\n**To finish:**\n* 2 tbsp roughly chopped fresh parsley\n* 1 tbsp pomegranate seeds (optional)\n* 1/2 tsp smoked paprika\n\n### Instructions:\n1. Heat the grill to its highest setting, with the shelf 8 cm below the element. Halve the aubergines lengthways and score the cut sides in a crisscross pattern about 1 cm deep.\n2. Place the aubergines cut-side down on the foil-lined tray, then pierce the skins a few times with a fork.\n3. Grill for 12–15 minutes until the skins are blackened and blistered and the flesh is completely soft and collapsed. For extra smoke, char the skins directly over a gas flame for a few minutes first.\n4. Let the aubergines cool for 5 minutes, then scoop the flesh into a colander, discarding the skins. Press gently with a spoon and drain for 5 minutes, so the bitter liquid drains out.\n5. Chop the flesh roughly with a knife or mash with a fork. For a smoother dip, use a food processor, but a rougher texture is more authentic.\n6. In a bowl, stir the tahini, lemon juice, garlic, cumin and salt until thick. Fold in the aubergine and the olive oil.\n7. Taste and adjust: add more lemon for brightness, salt or tahini for richness.\n8. Spoon into a shallow bowl, make a swirl with the back of a spoon and top with a drizzle of oil, parsley, paprika and pomegranate seeds.\n\n### Tips:\n* Use a very hot grill or flame, as the smoky flavour comes from the charred skin.\n* Draining the flesh is essential. If it is wet, the dip is bland and watery.\n* Add the garlic last, grated finely, as it can taste harsh if raw in large amounts.\n* Choose firm, glossy aubergines with few seeds for the least bitterness.\n* Let the dip rest for 15 minutes before serving so the flavours settle.\n* A pinch of salt on the drained flesh helps draw out any remaining moisture.\n* Use the dip as a spread in sandwiches or a topping for grilled lamb.\n* Taste with a piece of warm bread, as the dip should be balanced against bland flatbread.\n\n### Make ahead and storage:\n* Keeps in the fridge, covered, for 4 days. Stir and add a squeeze of lemon before serving.\n* Not suitable for freezing.\n\n### To serve:\n* Serve with warm pitta, crudités and olives as part of a mezze spread.\n* Try drizzling with pomegranate molasses for a sweet-sour note.\n* For extra smokiness, add a pinch of smoked paprika or a drop of liquid smoke.\n\n### Variations:\n* Stir in 2 tbsp (30 g) Greek yoghurt for a lighter, creamier dip.\n* Add a pinch of chilli flakes or a spoonful of harissa for heat.",
    servings: 4,
    slug: "baba-ganoush",
    time: 25,
    prepTime: 5,
    cookTime: 15,
    cuisines: [12], // Lebanese
    categories: [7, 29, 31], // Appetisers, Dips and Sauces, Vegetarian
  },
  {
    id: 34,
    title: "Chili Con Carne",
    description: "A spicy stew with ground beef, beans, and tomatoes.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/chili-con-carne.webp"),
    content:
      "Chilli con carne is a hearty Tex-Mex stew of beef mince, beans and tomatoes with warm, smoky spice. The flavour is built by browning the beef properly, toasting the spices in the fat and simmering until thick and glossy. A square of dark chocolate and a splash of vinegar at the end add depth and balance. Like most stews, it improves overnight.\n\n**Prep:** 15 min · **Cook:** 45 min\n\n### Equipment:\n* Large heavy-based pot or casserole\n* Wooden spoon\n\n### Ingredients:\n**For the chilli:**\n* 2 tbsp (30 ml) vegetable oil\n* 1 large onion (about 200 g), finely chopped\n* 1 red pepper (about 150 g), diced\n* 4 cloves garlic, finely chopped\n* 500 g beef mince (15% fat)\n* 2 tbsp (15 g) mild chilli powder\n* 2 tsp ground cumin\n* 2 tsp smoked paprika\n* 1 tsp dried oregano\n* 1/2 tsp ground cinnamon\n* 2 tbsp (30 g) tomato purée\n* 400 g can chopped tomatoes\n* 250 ml beef stock\n* 400 g can red kidney beans, drained and rinsed\n* 1 tsp salt\n* 1 square (10 g) dark chocolate, 70%\n* 1 tbsp (15 ml) red wine vinegar\n\n**To serve:**\n* 240 g long-grain rice\n* 100 g soured cream\n* 50 g grated Cheddar\n* 2 tbsp chopped fresh coriander\n\n### Instructions:\n1. Heat 1 tbsp of the oil in the pot over medium heat. Cook the onion and pepper for 6–8 minutes until soft and lightly golden. Add the garlic and cook for 1 minute.\n2. Push the vegetables to one side. Turn up the heat to high, add the remaining oil and brown the mince in the cleared space for 5–6 minutes, breaking it up and letting it catch and caramelise before stirring.\n3. Stir in the chilli powder, cumin, paprika, oregano and cinnamon and cook for 1 minute until fragrant. Add the tomato purée and cook for 1 minute longer.\n4. Pour in the tomatoes and stock and add the salt. Bring to a simmer, then reduce the heat to low.\n5. Simmer uncovered for 25 minutes, stirring occasionally, until the sauce is thick and the meat is tender. If it catches, add a splash of water.\n6. Meanwhile, cook the rice in a pan of salted water for 12 minutes until tender, then drain.\n7. Add the beans and simmer for a further 8 minutes. Stir in the chocolate until it melts, then the vinegar.\n8. Taste and adjust the salt, chilli and vinegar. It should be rich, smoky and slightly sharp.\n9. Serve over rice with soured cream, cheese and coriander.\n\n### Tips:\n* Do not stir the mince constantly; let it brown for the best flavour.\n* Add chipotle paste or fresh chillies for more heat.\n* Leave the beans until the end so they do not break up.\n* Toast whole cumin seeds and grind them for the freshest flavour.\n* Simmer with the lid slightly ajar so the sauce thickens without catching.\n\n### Make ahead and storage:\n* Keeps for 4 days in the fridge and 3 months in the freezer. Reheat until steaming, adding a splash of water.\n\n### Variations:\n* Use half beef mince and half diced chorizo.\n* Swap the beef for 2 extra cans of beans and a diced sweet potato for a vegetarian version.\n\n### To serve:\n* Serve with warm tortillas, nachos or baked potatoes instead of rice.\n* Top with sliced pickled jalapeños and a squeeze of lime for brightness.",
    servings: 4,
    slug: "chili-con-carne",
    time: 60,
    prepTime: 15,
    cookTime: 45,
    cuisines: [3], // Mexican
    categories: [3, 34], // Dinner, Beans and Lentils
  },
  {
    id: 35,
    title: "Sushi Rolls",
    description:
      "Japanese rice rolls filled with fish, vegetables, and seaweed.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/sushi-rolls.webp"),
    content:
      "Maki sushi rolls are nori sheets wrapped around seasoned sushi rice and fillings, rolled with a bamboo mat and sliced into neat rounds. Success depends on the rice: short-grain, rinsed until the water runs clear, and seasoned with a sweet-sour vinegar mixture while still warm. This recipe makes two classic rolls (cucumber and avocado, and salmon), about 16 pieces, for two people.\n\n**Prep:** 20 min · **Cook:** 15 min · **Rest:** 10 min\n\n### Equipment:\n* Bamboo rolling mat, wrapped in cling film\n* Medium saucepan with a tight lid\n* Very sharp knife\n* Wide, shallow bowl (non-metal)\n* Small bowl of water with a splash of rice vinegar\n\n### Ingredients:\n**For the sushi rice:**\n* 200 g sushi rice\n* 250 ml water\n* 3 tbsp (45 ml) rice vinegar\n* 1 tbsp (12 g) sugar\n* 1/2 tsp salt\n\n**For the rolls:**\n* 4 sheets nori\n* 100 g sushi-grade salmon, cut into 1 cm strips\n* 1/2 cucumber (about 100 g), cut into thin batons\n* 1 ripe avocado (about 150 g), sliced into 1 cm strips\n* 1 tsp toasted sesame seeds\n\n**To serve:**\n* Soy sauce\n* Pickled ginger\n* Wasabi\n\n### Instructions:\n1. Rinse the rice in a bowl under cold water, swirling with your hand, 4–5 times until the water runs almost clear. Drain well and leave for 5 minutes.\n2. Put the rice and 250 ml of water in the pan, bring to the boil, then cover tightly and reduce to the lowest heat. Cook for 12 minutes without lifting the lid. Remove from the heat and rest, still covered, for 10 minutes.\n3. Meanwhile, warm the vinegar, sugar and salt in a small pan or microwave for 30 seconds until the sugar dissolves. Prepare the salmon, cucumber and avocado in strips of even thickness, and cool the vinegar mixture.\n4. Turn the rice out into the wide bowl. Drizzle over the vinegar mixture and fold with a flat paddle using cutting motions, fanning it as you work, for 3–4 minutes until it is glossy and has cooled to room temperature. Cover with a damp cloth.\n5. Place a sheet of nori, shiny side down, on the mat, with the lines running across. Wet your hands in the vinegared water and spread about a quarter of the rice (130 g) in an even, thin layer over the nori, leaving a 2 cm border at the top edge.\n6. Lay the fillings in a line across the centre, about 3 cm from the bottom edge. Make one roll with cucumber and avocado, and another with salmon and cucumber.\n7. Lift the mat edge closest to you and roll it over the filling, tucking it in tightly. Continue rolling, pressing gently, and seal the edge with a dab of water. Press the mat around the roll to firm it.\n8. Wet the knife blade and slice each roll into 8 pieces with one smooth pull, wiping the blade between cuts.\n9. Sprinkle with sesame seeds and serve with soy sauce, pickled ginger and wasabi.\n\n### Tips:\n* Use fish labelled sushi-grade or sashimi-grade, kept very cold until used.\n* Do not overfill the rolls, or they will burst.\n* Do not refrigerate the rice before using it, as it turns hard.\n\n### Make ahead and storage:\n* Sushi is best eaten within 2 hours. Rolls with raw fish should not be stored.\n* Vegetable rolls keep in the fridge for 1 day, wrapped tightly.\n\n### Variations:\n* Make an inside-out roll by flipping the nori and rice, and rolling in sesame seeds.",
    servings: 2,
    slug: "sushi-rolls",
    time: 45,
    prepTime: 20,
    cookTime: 15,
    cuisines: [5], // Japanese
    categories: [3], // Dinner
  },
  {
    id: 36,
    title: "Caprese Skewers",
    description:
      "A fresh appetizer with mozzarella, tomatoes, and basil on skewers.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/caprese-skewers.webp"),
    content:
      "Caprese skewers turn the classic Italian salad into a bite-sized party snack: cherry tomatoes, mini mozzarella and basil threaded onto cocktail sticks, drizzled with a balsamic glaze. They look elegant, need no cooking and take minutes. Make sure the tomatoes and mozzarella are dry so the skewers stay neat and do not weep onto the platter.\n\n**Prep:** 5 min · **Cook:** 10 min\n\n### Equipment:\n* 18 cocktail sticks or small wooden skewers\n* Small saucepan (for the glaze)\n* Serving platter\n\n### Ingredients:\n**For the skewers:**\n* 18 cherry tomatoes (about 250 g)\n* 18 mini mozzarella balls (bocconcini, about 200 g), drained\n* 18 small fresh basil leaves (about 10 g)\n\n**For the glaze:**\n* 120 ml balsamic vinegar\n* 1 tsp (5 g) honey\n\n**To finish:**\n* 2 tbsp (30 ml) extra-virgin olive oil\n* 1/4 tsp flaky sea salt\n* Freshly ground black pepper\n\n### Instructions:\n1. For the glaze, simmer the balsamic vinegar and honey in a small pan over medium heat for 8–10 minutes until reduced by half and syrupy enough to coat the back of a spoon. It thickens more as it cools. Leave to cool for 5 minutes.\n2. While the glaze reduces, wash the tomatoes and pat dry. Drain the mozzarella balls and pat them dry with kitchen paper.\n3. Rinse the basil leaves gently and dry them thoroughly. Choose small, whole leaves.\n4. Thread one tomato, then a folded basil leaf, then a mozzarella ball onto each cocktail stick.\n5. Arrange the skewers on the platter in a single layer, spaced slightly apart.\n6. Drizzle the skewers with the olive oil, then season with salt and pepper.\n7. Drizzle over the cooled glaze just before serving. Serve at room temperature.\n\n### Tips:\n* Take the tomatoes out of the fridge 30 minutes ahead, if stored there, for best flavour.\n* Use a shop-bought balsamic glaze to save time.\n* Cut large mozzarella balls into 2 cm pieces if you cannot find bocconcini.\n* Cut a thin slice off the base of each tomato if you want the skewers to stand upright on the platter.\n* Use the freshest possible mozzarella, packed in brine, for the best milky flavour.\n* Chilling the mozzarella briefly makes it firmer and easier to thread.\n* The skewers can be arranged in rows on a tray for easy transport to a party.\n* Be careful when threading: hold the tomato steady so that it does not split and squirt.\n\n### Make ahead and storage:\n* Assemble up to 3 hours ahead and keep covered in the fridge, but add the oil and glaze at the last minute so the basil does not blacken.\n* The glaze keeps for 2 weeks in a jar in the fridge.\n\n### Variations:\n* Replace the basil with a small spoonful of pesto between the tomato and cheese.\n* Add a folded slice of prosciutto or a pitted olive.\n\n### To serve:\n* Serve on a platter lined with extra basil leaves, with chilled prosecco or sparkling water.\n* Offer a small bowl of the glaze for dipping.\n* Place a bowl beside the platter for used cocktail sticks.\n* For a quick party platter, double the quantities; each skewer is one bite.\n* Baby plum tomatoes in mixed colours make the platter look more vibrant.",
    servings: 6,
    slug: "caprese-skewers",
    time: 15,
    prepTime: 5,
    cookTime: 10,
    cuisines: [1], // Italian
    categories: [7, 31], // Appetisers, Vegetarian
  },
  {
    id: 37,
    title: "Menemen",
    description:
      "A Turkish-style scrambled eggs dish cooked with tomatoes and peppers.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/menemen.webp"),
    content:
      "Menemen is a Turkish breakfast classic of soft-scrambled eggs cooked in a sauce of tomatoes and sweet peppers. It is loose and creamy rather than firm, served bubbling in the pan with crusty bread for scooping. Cook the peppers and tomatoes until their juices reduce and sweeten before the eggs go in, and take it off the heat while the eggs are still glossy.\n\n**Prep:** 5 min · **Cook:** 15 min\n\n### Equipment:\n* Medium frying pan or small skillet, about 24 cm\n* Wooden spoon\n\n### Ingredients:\n* 2 tbsp (30 ml) olive oil\n* 1 tbsp (15 g) butter\n* 2 long green peppers (such as Turkish sivri, or 1 green pepper, about 150 g), finely diced\n* 1 small onion (about 100 g), finely diced (optional)\n* 3 ripe tomatoes (about 400 g), grated or finely chopped, skins discarded\n* 1 tsp tomato paste\n* 1/2 tsp salt\n* 1/2 tsp Aleppo pepper or mild chilli flakes\n* 1/4 tsp dried oregano\n* 4 large eggs\n* 2 tbsp (30 g) white cheese or feta, crumbled\n* 1 tbsp chopped fresh parsley\n* Black pepper\n* Crusty bread, to serve\n\n### Instructions:\n1. Heat the oil and butter in the pan over medium heat. Add the onion, if using, and the peppers and cook for 4–5 minutes until soft and lightly golden.\n2. Stir in the tomato paste and cook for 1 minute.\n3. Add the tomatoes, salt, chilli and oregano. Cook for 6–8 minutes, stirring often, until the tomatoes have broken down and most of the liquid has evaporated, leaving a thick, jammy sauce.\n4. Lower the heat. Make 4 wells in the sauce and crack an egg into each, or beat the eggs lightly in a cup and pour over.\n5. Cook for 1–2 minutes, then stir gently with a wooden spoon, folding the egg through the sauce.\n6. Continue to cook for 1–2 minutes, stirring slowly, until the eggs are barely set and still soft and creamy. Take the pan off the heat while they still look slightly wet, as they continue cooking in the hot pan.\n7. Crumble over the cheese and parsley and finish with black pepper.\n8. Serve at once, straight from the pan, with plenty of bread.\n\n### Tips:\n* Use ripe tomatoes; in winter, a 400 g can of chopped tomatoes works well. Cook them a little longer.\n* Do not overcook the eggs. They should be creamy, not firm.\n* The debate over onions is endless, so use them or leave them out.\n* Grating the tomatoes on a box grater and discarding the skins gives a smooth, even sauce.\n* Serve immediately; menemen continues to set from its own heat.\n* Ripe summer tomatoes are sweet enough to need no sugar; with out-of-season ones, add a pinch.\n* A wide pan speeds up the evaporation of the tomato juices and gives a jammier sauce.\n* Serve with warm simit, pide or any crusty bread for scooping.\n\n### Make ahead and storage:\n* The tomato and pepper base keeps for 2 days in the fridge, so you can cook the eggs fresh.\n* Menemen is best eaten straight away.\n\n### Variations:\n* Add a few slices of spicy sucuk fried until crisp, before the vegetables.\n\n### To serve:\n* Serve in the pan on a heatproof mat, with a plate of cucumber, olives and white cheese, and strong black tea.\n* For a hotter version, add a finely chopped green chilli with the peppers.\n* Stir in a tablespoon of butter at the end for a richer, glossier finish.",
    servings: 2,
    slug: "menemen",
    time: 20,
    prepTime: 5,
    cookTime: 15,
    cuisines: [13], // Turkish
    categories: [1, 31], // Breakfast, Vegetarian
  },
  {
    id: 38,
    title: "Shrimp Fried Rice",
    description:
      "Fried rice stir-fried with shrimp, vegetables, and soy sauce.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/shrimp-fried-rice.webp"),
    content:
      "Shrimp fried rice is a fast, satisfying way to turn leftover rice into dinner. The rice must be cold and dry so that the grains separate and fry rather than steam into a paste. A very hot wok, small batches and a splash of soy sauce and sesame oil give the smoky flavour of a good takeaway. Cook the rice the day before for best results.\n\n**Prep:** 10 min · **Cook:** 10 min\n\n### Equipment:\n* Large wok or large non-stick frying pan\n* Wok spatula\n* Small bowl\n\n### Ingredients:\n**For the rice:**\n* 600 g cooked, cold long-grain or jasmine rice (from about 250 g raw rice)\n* 3 tbsp (45 ml) vegetable oil\n* 3 large eggs, lightly beaten with a pinch of salt\n* 3 cloves garlic, finely chopped\n* 1 tbsp (about 10 g) fresh ginger, finely chopped\n* 300 g raw king prawns, peeled and patted dry\n* 100 g frozen peas, thawed\n* 1 carrot (about 100 g), finely diced\n* 4 spring onions, sliced, whites and greens separated\n\n**For the sauce:**\n* 2 tbsp (30 ml) light soy sauce\n* 1 tbsp (15 ml) oyster sauce\n* 1 tsp (5 ml) sesame oil\n* 1/2 tsp white pepper\n* 1/2 tsp sugar\n\n### Instructions:\n1. Break up the cold rice with your fingers so no clumps remain. Mix the sauce ingredients in a small bowl.\n2. Heat the wok over high heat for 1 minute until it smokes. Add 1 tbsp of oil, then the eggs. Stir for 30 seconds until just set, then scoop onto a plate.\n3. Add another 1 tbsp of oil and the prawns in a single layer. Cook for 1–2 minutes, turning, until pink and just curled. Transfer to the plate with the egg.\n4. Add the remaining oil, then the carrot and spring onion whites. Stir-fry for 1 minute until crisp-tender.\n5. Add the garlic and ginger and stir for 15 seconds until fragrant.\n6. Add the rice and press it into the hot wok with the spatula. Stir-fry for 3–4 minutes, tossing, until the grains are hot, dry and starting to jump in the pan.\n7. Pour the sauce around the edge of the wok, so it sizzles, and toss to coat for 1 minute.\n8. Return the egg and prawns with the peas and toss for 1 minute until everything is hot and the prawns are cooked through.\n9. Stir through the spring onion greens. Taste and adjust with soy sauce.\n\n### Tips:\n* Do not use freshly cooked rice. If you must, spread it on a tray and chill for 30 minutes first.\n* Do not crowd the wok. Fry in two batches for a better result with a small pan.\n* Rice should be refrigerated quickly after cooking and used within 1 day to avoid food poisoning.\n* Have all ingredients within reach before the wok goes on, as the cooking takes minutes.\n* Use a little less soy sauce if your oyster sauce is salty.\n\n### Make ahead and storage:\n* Leftover fried rice keeps in the fridge for 1 day. Reheat until steaming hot throughout.\n\n### Variations:\n* Replace the prawns with diced chicken, ham or tofu.\n* Add 1 tbsp (15 g) kimchi for a spicy, tangy twist.\n\n### To serve:\n* Serve straight from the wok with chilli oil or a few slices of fresh red chilli on the side.\n* Add a splash of Shaoxing wine with the soy sauce for a more restaurant-style flavour.\n* Swap the peas for edamame beans or sweetcorn if you prefer.",
    servings: 4,
    slug: "shrimp-fried-rice",
    time: 20,
    prepTime: 10,
    cookTime: 10,
    cuisines: [2], // Chinese
    categories: [3, 20, 19], // Dinner, Rice, Seafood
  },
  {
    id: 39,
    title: "Quiche Lorraine",
    description: "A savory pie filled with eggs, cream, cheese, and bacon.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/quiche-lorraine.webp"),
    content:
      "Quiche Lorraine is the French classic of smoky bacon in a creamy egg custard, baked in a crisp pastry case. The filling should be just set and tender, with a slight wobble, and the pastry cooked through, which means blind baking first. This version uses ready-rolled shortcrust to fit in an hour, with Gruyère for a nutty flavour.\n\n**Prep:** 10 min · **Cook:** 45 min · **Rest:** 5 min\n\n### Equipment:\n* 23 cm loose-bottomed tart tin, 4 cm deep\n* Baking paper and baking beans (or rice)\n* Baking tray\n* Frying pan\n* Whisk and jug\n\n### Ingredients:\n**For the case:**\n* 320 g ready-rolled shortcrust pastry, at room temperature\n* 1 egg yolk, for sealing\n\n**For the filling:**\n* 200 g smoked lardons or thick-cut smoked bacon, cut into 1 cm pieces\n* 3 large eggs\n* 1 large egg yolk\n* 200 ml double cream\n* 150 ml whole milk\n* 100 g Gruyère, coarsely grated\n* 1/4 tsp freshly grated nutmeg\n* 1/4 tsp salt\n* 1/2 tsp black pepper\n\n### Instructions:\n1. Put a baking tray on the middle shelf and heat the oven to 200°C (180°C fan). The hot tray crisps the base of the tart.\n2. Unroll the pastry and press it into the tin, pushing it gently into the corners. Leave a little overhang, prick the base with a fork and trim after baking.\n3. Line the case with baking paper and fill with baking beans. Blind bake on the hot tray for 15 minutes until the edges are pale golden.\n4. Remove the paper and beans, brush the base with the egg yolk and bake for 5 minutes more until the base is dry and light golden. Lower the oven to 180°C (160°C fan).\n5. While the pastry bakes, fry the lardons in a dry pan over medium heat for 6–8 minutes until the fat renders and they are lightly crisp. Drain on kitchen paper.\n6. Whisk the eggs, extra yolk, cream, milk, nutmeg, salt and pepper in a jug until smooth. Go easy on the salt, as the bacon and cheese add plenty.\n7. Scatter the lardons and two-thirds of the cheese over the pastry case. Slide the tin onto the oven shelf, then carefully pour in the custard until it reaches just below the rim. Sprinkle with the remaining cheese.\n8. Bake for 25 minutes until the filling is golden on top and set, with a slight wobble in the centre; the custard will finish setting as it cools.\n9. Rest the quiche in its tin for 5 minutes, trim the pastry edge with a sharp knife and remove from the tin. Serve warm or at room temperature.\n\n### Tips:\n* Do not skip the blind baking, or the base will be soggy.\n* Fill the case while it is on the oven shelf to avoid spills.\n* A slightly wobbly centre is correct; overbaking makes the custard curdle and weep.\n* Brush a little egg yolk over the hot blind-baked case to seal it and keep the base crisp.\n* Use a tin with a removable base for neat slices.\n* Let the pastry come to room temperature for 10 minutes before unrolling to prevent cracking.\n* Cool the baking beans completely before storing; they can be reused many times.\n* Serve with a lightly dressed green salad.\n\n### Make ahead and storage:\n* Keeps for 3 days in the fridge. Serve cold, or reheat at 160°C (140°C fan) for 15 minutes.\n* The baked quiche freezes for 2 months. Thaw overnight in the fridge.\n\n### Variations:\n* Add 100 g sautéed leeks or spinach for a vegetable-rich filling.",
    servings: 6,
    slug: "quiche-lorraine",
    time: 60,
    prepTime: 10,
    cookTime: 45,
    cuisines: [7], // French
    categories: [1, 3, 2], // Breakfast, Dinner, Lunch
  },
  {
    id: 40,
    title: "Chocolate Mousse",
    description:
      "A rich and creamy dessert made with chocolate and whipped cream.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/chocolate-mousse.webp"),
    content:
      "Classic French chocolate mousse is airy, rich and deeply chocolatey, made from only melted dark chocolate, eggs and a little sugar. Whisked egg whites give it lift, so it is folded gently to keep the air. It must chill for at least an hour to set. This version uses raw eggs, so choose very fresh, good-quality ones.\n\n**Prep:** 15 min · **Cook:** 5 min · **Rest:** 1 h 10 min\n\n### Equipment:\n* Heatproof bowl and saucepan\n* Electric hand whisk\n* Large spatula\n* 4 glasses or ramekins\n* 2 clean, dry mixing bowls\n\n### Ingredients:\n**For the mousse:**\n* 200 g dark chocolate (70% cocoa), finely chopped\n* 30 g unsalted butter\n* 4 large eggs, separated, at room temperature\n* 2 tbsp (30 g) caster sugar\n* Pinch of salt\n* 1 tsp vanilla extract\n* 150 ml double cream, cold\n\n**To serve:**\n* 1 tbsp (about 10 g) dark chocolate shavings\n* 4 fresh raspberries (optional)\n\n### Instructions:\n1. Melt the chocolate and butter in a heatproof bowl over a pan of barely simmering water, with the base of the bowl not touching the water. Stir until smooth, then set aside to cool for 5 minutes. It should be warm, not hot.\n2. Whisk the egg yolks into the chocolate one at a time until glossy, then stir in the vanilla. The mixture will thicken and stiffen.\n3. In a clean bowl, whip the cream to soft peaks, so it holds a loose shape, and set aside.\n4. In another spotlessly clean bowl, whisk the egg whites with the pinch of salt until foamy, then gradually add the sugar. Continue until the whites hold stiff, glossy peaks, about 3–4 minutes.\n5. Fold a large spoonful of whites into the chocolate to loosen it, using a figure-of-eight motion. Add the whipped cream and fold gently.\n6. Add the remaining whites in two batches, folding just until no white streaks remain. Do not overmix; keeping the air is the point.\n7. Divide the mousse between the glasses and smooth the tops with the back of a spoon.\n8. Chill, covered, for at least 1 hour, ideally 4 hours, until set and the texture is light and fluffy.\n9. Top with chocolate shavings and a raspberry just before serving.\n\n### Tips:\n* No grease or yolk in the whites: even a trace stops them whipping.\n* Let the chocolate cool before adding the yolks, or they will scramble.\n* A good chocolate is the whole flavour, so choose one you would enjoy eating.\n* Pregnant people, older adults and anyone with a weakened immune system should avoid raw eggs.\n* Use room-temperature eggs, which whip to a greater volume than cold ones.\n* Serve the mousse straight from the fridge, as warmth makes it lose its shape.\n\n### Make ahead and storage:\n* Keeps in the fridge, covered, for 2 days; it is best on day one.\n* Not suitable for freezing.\n\n### Variations:\n* Add 1 tbsp (15 ml) of brandy, orange liqueur or strong coffee with the vanilla.\n* Use milk chocolate (200 g) with 1 less tbsp sugar for a sweeter, softer set.\n\n### To serve:\n* Serve with a spoonful of lightly whipped cream, fresh berries or a crisp biscuit.\n* For a deeper flavour, add a pinch of sea salt or a teaspoon of instant coffee to the chocolate.",
    servings: 4,
    slug: "chocolate-mousse",
    time: 90,
    prepTime: 15,
    cookTime: 5,
    cuisines: [7], // French
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 41,
    title: "Crepes",
    description:
      "Thin French-style pancakes, often served with sweet or savory fillings.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/crepes.webp"),
    content:
      "Crêpes are thin, lacy French pancakes made from a loose batter of flour, eggs, milk and butter. They are eaten sweet with lemon and sugar or filled with ham and Gruyère. A short rest lets the flour hydrate, and browned butter in the pan gives the lacy edges.\n\n**Prep:** 5 min · **Cook:** 15 min · **Rest:** 5 min\n\n### Equipment:\n\n* 24 cm non-stick frying pan or crêpe pan\n* Large mixing bowl and balloon whisk\n* Ladle or 60 ml measuring cup\n* Thin flexible spatula\n* Large plate and clean tea towel\n\n### Ingredients:\n\n**For the batter (makes about 12 crêpes):**\n\n* 250 g plain flour\n* 1 tbsp (15 ml) caster sugar (omit for savoury crêpes)\n* 1/4 tsp fine salt\n* 3 large eggs, at room temperature\n* 500 ml whole milk, at room temperature\n* 30 g unsalted butter, melted and cooled slightly\n* 15 g unsalted butter, for greasing the pan\n\n**To fill (choose one):**\n\n* 2 lemons, cut into wedges, with 80 g caster sugar\n* 100 g chocolate-hazelnut spread and 2 ripe bananas, sliced\n* 150 g Gruyère, grated, and 8 slices of ham (for savoury crêpes)\n\n### Instructions:\n\n1. Whisk the flour, sugar and salt together in a large bowl and make a well in the centre. Melt the 30 g butter in a small pan or in the microwave and leave it to cool a little.\n2. Crack the eggs into the well and pour in about 100 ml of the milk. Whisk from the centre outwards, drawing in the flour gradually, until you have a thick, smooth paste with no lumps.\n3. Whisk in the remaining milk in two or three additions until the batter is the consistency of single cream. Whisk in the melted butter.\n4. Rest the batter for 5 minutes while you heat the pan. If you have time, a longer rest makes more tender crêpes.\n5. Heat the pan over medium-high heat for 2 minutes. Wipe it with a little of the 15 g butter on folded kitchen paper. The pan is ready when a drop of batter sizzles gently on contact.\n6. Stir the batter, then pour about 60 ml into the pan while lifting and tilting it so the batter coats the base in a thin even layer. Pour any excess back into the bowl.\n7. Cook for 45–60 seconds, until the edges are lacy and curling and the underside is golden with brown speckles. Loosen with the spatula, flip and cook the second side for 20–30 seconds.\n8. Slide onto a plate and cover with a tea towel. Repeat with the remaining batter, re-buttering the pan after every 2–3 crêpes. Turn the heat down slightly if they colour too quickly. The first crêpe is the tester.\n9. Fill each crêpe while warm. For sweet, sprinkle with sugar and squeeze over lemon, or spread with chocolate-hazelnut spread and add banana. For savoury, add ham and Gruyère, fold in four and warm in the pan for 1 minute until the cheese melts.\n10. Fold into quarters or roll up and serve straight away.\n\n### Tips:\n\n* If the batter will not spread thinly, it is too thick (add a splash of milk) or the pan is too cool.\n* If the crêpes tear on flipping, the pan is not hot enough or the underside is not yet set. Wait another 10 seconds.\n* Lumps vanish if you strain the batter through a sieve.\n\n### Make ahead and storage:\n\n* The batter keeps for up to 24 hours in the fridge. Whisk again and thin with milk if it has thickened.\n* Cooked crêpes keep stacked between squares of baking paper for 2 days in the fridge or 2 months in the freezer. Reheat in a lightly buttered pan for 20 seconds per side.\n\n### Variations:\n\n* Replace 50 g of the flour with buckwheat flour and use for savoury galettes.\n* Add the zest of 1 orange and 1 tbsp (15 ml) of orange liqueur to the batter.",
    servings: 4,
    slug: "crepes",
    time: 25,
    prepTime: 5,
    cookTime: 15,
    cuisines: [7], // French
    categories: [5], // Pancakes
  },
  {
    id: 42,
    title: "Dragon Roll",
    description:
      "A sushi roll with eel, avocado, and cucumber, topped with a sweet sauce.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/dragon-roll.webp"),
    content:
      'The dragon roll is an American-Japanese inside-out roll: rice outside, grilled eel and cucumber within, and a "scale" layer of sliced avocado on top. Glossy eel sauce ties it together. The work is in the rice, which has to be seasoned and cooled to body temperature, and in a sharp wet knife for clean cuts.\n\n**Prep:** 15 min · **Cook:** 15 min · **Rest:** 10 min\n\n### Equipment:\n\n* Bamboo sushi mat (makisu) and plastic wrap\n* Rice cooker or medium pan with tight lid\n* Very sharp long knife\n* Wide wooden or glass bowl and rice paddle\n* Small bowl of water with a splash of rice vinegar for your hands\n\n### Ingredients:\n\n**For the sushi rice:**\n\n* 150 g sushi rice\n* 190 ml water, plus water for rinsing\n* 2 tbsp (30 ml) rice vinegar\n* 2 tsp caster sugar\n* 1/2 tsp fine salt\n\n**For the rolls:**\n\n* 1 sheet nori, halved (makes 2 rolls)\n* 150 g pre-cooked unagi (grilled eel), warmed\n* 1/2 cucumber (about 100 g), deseeded and cut into thin batons\n* 2 tsp toasted sesame seeds\n* 2 ripe avocados (about 300 g total), halved, stoned and peeled\n\n**For the eel sauce:**\n\n* 2 tbsp (30 ml) soy sauce\n* 2 tbsp (30 ml) mirin\n* 1 tbsp (15 ml) caster sugar\n\n**To serve:**\n\n* 2 tbsp (30 ml) soy sauce\n* 1 tbsp pickled ginger\n* 1 tsp wasabi paste\n\n### Instructions:\n\n1. Rinse the rice in a bowl under cold running water, swirling with your hand, for 2 minutes until the water runs almost clear. Drain well and tip into a pan with 190 ml water.\n2. Bring the rice to the boil over high heat, then cover, reduce to the lowest heat and cook for 12 minutes without lifting the lid. Remove from the heat and steam, covered, for 10 minutes. Meanwhile prepare the other ingredients.\n3. Make the eel sauce: simmer the soy sauce, mirin and sugar in a small pan for 3–4 minutes until syrupy and lightly coating a spoon. Set aside to cool.\n4. Warm the vinegar, sugar and salt together until dissolved. Tip the steamed rice into a wide bowl and fold in the vinegar mixture with a cutting motion, fanning the rice, for 3–4 minutes until glossy and body temperature.\n5. Slice the avocado very thinly lengthways. Cut the eel into strips about 1 cm wide.\n6. Cover the mat with plastic wrap. Place a half sheet of nori, shiny side down, on top. Wet your hands and spread about 150 g rice over the nori in an even layer, leaving a 1 cm border. Sprinkle with sesame seeds.\n7. Flip so the rice faces down. Lay the eel and cucumber across the nori in a line a third from the edge. Roll up tightly, using the mat to press, and seal at the nori edge.\n8. Lay the avocado slices over the roll in overlapping scales, cover with plastic wrap and press gently with the mat to shape.\n9. Wet the knife and cut each roll into 8 pieces, wiping the blade between cuts. Brush with eel sauce. Serve with soy, pickled ginger and wasabi.\n\n### Tips:\n\n* Rice at the right temperature is the key. If it is hot, the nori turns chewy and the avocado sweats.\n* Wet the knife between cuts, as starchy rice sticks to a dry blade.\n* Buy unagi that is already glazed and vacuum-packed. Warm it for 2 minutes in a dry pan or the oven.\n\n### Make ahead and storage:\n\n* Make the sauce up to 1 week ahead and keep it in the fridge.\n* Assembled rolls are best eaten within 1 hour. Never refrigerate cooked sushi rice, as it hardens.\n\n### Variations:\n\n* Use cooked prawn tempura instead of eel.\n* Scatter tobiko or masago on top for crunch.',
    servings: 2,
    slug: "dragon-roll",
    time: 40,
    prepTime: 15,
    cookTime: 15,
    cuisines: [5], // Japanese
    categories: [3], // Dinner
  },
  {
    id: 43,
    title: "Banana Bread",
    description: "Moist and sweet bread made with ripe bananas and nuts.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/banana-bread.webp"),
    content:
      "Banana bread is the American answer to overripe fruit: a moist, tender quick bread that needs only a bowl and a spoon. The bananas should be properly spotted or black, as they give both sweetness and moisture. Melted butter and a light hand with the mixing keep the crumb soft, and walnuts add crunch.\n\n**Prep:** 10 min · **Cook:** 45 min · **Rest:** 5 min\n\n### Equipment:\n\n* 900 g loaf tin (about 23 x 13 cm)\n* Baking paper\n* Large mixing bowl and wooden spoon or spatula\n* Wire rack\n* Skewer or cocktail stick\n\n### Ingredients:\n\n* 3 very ripe bananas (about 350 g peeled weight)\n* 80 g unsalted butter, melted and cooled slightly, plus extra for greasing\n* 120 g light brown sugar\n* 1 large egg, at room temperature\n* 1 tsp vanilla extract\n* 190 g plain flour\n* 1 tsp baking powder\n* 1/2 tsp bicarbonate of soda\n* 1/2 tsp ground cinnamon\n* 1/2 tsp fine salt\n* 60 g walnuts, roughly chopped (optional)\n* 1 tbsp (15 ml) demerara sugar, for the top\n\n### Instructions:\n\n1. Heat the oven to 180°C (160°C fan). Grease the loaf tin and line it with a strip of baking paper that overhangs the two long sides, so you can lift the loaf out later.\n2. Peel the bananas into a large bowl and mash with a fork until mostly smooth, leaving a few small lumps. You should have about 350 g of pulp.\n3. Stir the melted butter into the banana, then whisk in the brown sugar, egg and vanilla until combined and glossy.\n4. In a separate bowl, whisk together the flour, baking powder, bicarbonate of soda, cinnamon and salt.\n5. Tip the dry ingredients into the banana mixture and fold with a spatula for about 15 strokes, until just a few streaks of flour remain. Fold in the walnuts. The batter will be thick and slightly lumpy. Overmixing makes the bread tough.\n6. Scrape into the tin, level the top and sprinkle with demerara sugar.\n7. Bake on the middle shelf for 45 minutes. The loaf is done when it is deep golden brown, the top springs back when pressed and a skewer in the centre comes out clean or with a few dry crumbs. If the top is browning too quickly after 30 minutes, cover loosely with foil.\n8. Cool in the tin for 5 minutes, then lift out by the paper onto a wire rack. Let it cool for at least 30 minutes before slicing, as it will crumble if cut while hot.\n\n### Tips:\n\n* No ripe enough bananas? Bake unpeeled bananas on a tray at 180°C (160°C fan) for 15 minutes until the skins are black, then cool before mashing. Add this time before the recipe begins.\n* Weigh the flour or spoon it into the measure and level it. Packed flour gives a dry loaf.\n* For a more tender crumb, replace 2 tbsp (30 ml) of the butter with plain yoghurt.\n\n### Make ahead and storage:\n\n* Keeps well wrapped at room temperature for 3 days, or in the fridge for 5 days.\n* Freeze whole or in slices for up to 3 months. Defrost slices at room temperature or toast them from frozen.\n\n### Variations:\n\n* Replace the walnuts with 80 g dark chocolate chips.\n* Swirl 2 tbsp (30 ml) peanut butter through the batter before baking.",
    servings: 8,
    slug: "banana-bread",
    time: 60,
    prepTime: 10,
    cookTime: 45,
    cuisines: [14], // American
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 44,
    title: "Tacos Al Pastor",
    description: "Mexican tacos with marinated pork, pineapple, and onions.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/tacos-al-pastor.webp"),
    content:
      "Tacos al pastor were born in Mexico City from the shawarma brought by Lebanese immigrants, with pork instead of lamb and a chilli-achiote marinade. Traditionally the meat is stacked on a vertical spit with a pineapple on top. This home version slices pork shoulder thinly, marinates it briefly in a punchy adobo and sears it hard in a hot pan or under the grill to get the charred edges.\n\n**Prep:** 15 min · **Cook:** 20 min · **Rest:** 10 min\n\n### Equipment:\n\n* Blender\n* Large cast-iron or heavy frying pan (or a grill pan)\n* Sharp knife\n* Tongs\n* Dry pan or tortilla warmer\n\n### Ingredients:\n\n**For the marinade:**\n\n* 3 dried guajillo chillies (about 15 g), stalks and seeds removed\n* 1 dried ancho chilli (about 10 g), stalk and seeds removed\n* 2 tbsp (30 ml) achiote paste\n* 100 ml pineapple juice\n* 3 tbsp (45 ml) white vinegar\n* 4 garlic cloves, peeled\n* 1 tsp ground cumin\n* 1 tsp dried oregano\n* 1/2 tsp ground cloves\n* 1 1/2 tsp fine salt\n\n**For the tacos:**\n\n* 700 g boneless pork shoulder, sliced 5 mm thick across the grain\n* 2 tbsp (30 ml) neutral oil\n* 250 g fresh pineapple, cut into 1 cm pieces\n* 12 small corn tortillas (about 12 cm)\n* 1/2 white onion (about 80 g), finely chopped\n* 1 small bunch coriander (about 20 g), leaves chopped\n* 2 limes, cut into wedges\n* Salsa verde or hot sauce, to serve\n\n### Instructions:\n\n1. Put the pork in the freezer for 15 minutes before slicing, if it is not already cold, which makes it easier to cut thinly. Slice into 5 mm slices and then into pieces about 6 cm long.\n2. Cover the dried chillies with 250 ml boiling water in a bowl and soak for 10 minutes until pliable. Drain, keeping 3 tbsp (45 ml) of the soaking water.\n3. Blend the chillies with the reserved water, achiote, pineapple juice, vinegar, garlic, cumin, oregano, cloves and salt for 1–2 minutes until completely smooth.\n4. Toss the pork with the marinade in a large bowl, massaging it in. Leave at room temperature for 10 minutes while you prepare the garnishes. For deeper flavour, marinate in the fridge for up to 12 hours.\n5. Heat a large pan over high heat for 2–3 minutes until smoking lightly. Add 1 tbsp (15 ml) oil and half the pork in a single layer. Cook for 3–4 minutes without moving, until the underside is dark red with charred spots, then turn and cook for 2 minutes more. The pork should reach 70°C inside and have crisp edges. Transfer to a plate and repeat with the remaining oil and pork.\n6. In the same hot pan, cook the pineapple pieces for 2–3 minutes until browned at the edges. Add to the pork.\n7. Chop the pork and pineapple roughly together on a board, using a sharp knife, so the pieces are bite-sized.\n8. Warm the tortillas in a dry pan over medium-high heat for 30 seconds per side, until pliable and flecked with brown. Stack in a clean tea towel to keep warm.\n9. Fill each double-layered tortilla with a spoonful of pork and pineapple, then top with onion, coriander and a squeeze of lime. Serve with salsa.\n\n### Tips:\n\n* Crowding the pan steams the pork. Cook it in two batches over the highest heat.\n* If the marinade tastes too sharp, add 1 tsp sugar. It should be tangy and slightly sweet.\n* Use two tortillas per taco if they are thin, so they do not tear under the juicy filling.\n\n### Make ahead and storage:\n\n* The pork can marinate in the fridge for up to 24 hours. The marinade keeps 3 days in the fridge or freezes for 3 months.\n* Leftover cooked pork keeps for 3 days in the fridge. Reheat in a hot pan for 2 minutes.\n\n### Variations:\n\n* Use chicken thighs instead of pork, and cook for 3 minutes per side.\n* For the spit effect, cook the pork on skewers under a hot grill.",
    servings: 4,
    slug: "tacos-al-pastor",
    time: 45,
    prepTime: 15,
    cookTime: 20,
    cuisines: [3], // Mexican
    categories: [6, 22], // Sandwiches, Wraps and Rolls, Pork
  },
  {
    id: 45,
    title: "Moussaka",
    description:
      "A Greek dish made with layers of eggplant, minced meat, and béchamel sauce.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/moussaka.webp"),
    content:
      "Moussaka is the great layered bake of Greece: roasted aubergine, a cinnamon-scented lamb ragù and a thick, nutmeg-spiked béchamel enriched with cheese and egg. This version roasts the aubergine rather than frying it, which keeps it light and avoids a greasy dish. The final rest matters, as it lets the layers set so the portions cut cleanly.\n\n**Prep:** 20 min · **Cook:** 90 min · **Rest:** 10 min\n\n### Equipment:\n\n* Large heavy pan or sauté pan with a lid\n* 2 large baking trays\n* Medium saucepan and whisk, for the béchamel\n* Baking dish about 30 x 20 cm and 6 cm deep\n* Sharp knife\n\n### Ingredients:\n\n**For the aubergines:**\n\n* 3 large aubergines (about 1 kg total), sliced into 1 cm rounds\n* 5 tbsp (75 ml) olive oil\n* 1 tsp fine salt\n\n**For the meat sauce:**\n\n* 2 tbsp (30 ml) olive oil\n* 1 large onion (about 200 g), finely chopped\n* 3 garlic cloves, crushed\n* 500 g minced lamb (or beef)\n* 2 tbsp (30 ml) tomato purée\n* 100 ml red wine\n* 400 g tin chopped tomatoes\n* 1 cinnamon stick\n* 1 tsp dried oregano\n* 1/2 tsp ground allspice\n* 1 tsp fine salt and plenty of black pepper\n* 1 small handful flat-leaf parsley (about 10 g), chopped\n\n**For the béchamel:**\n\n* 70 g unsalted butter\n* 70 g plain flour\n* 700 ml whole milk, warmed\n* 1/4 tsp freshly grated nutmeg\n* 2 egg yolks\n* 60 g kefalotyri or Parmesan, finely grated\n* 1/2 tsp fine salt\n\n### Instructions:\n\n1. Heat the oven to 220°C (200°C fan). Slice the aubergines, toss with the oil and salt on two baking trays in a single layer, and roast for 25 minutes, turning once, until golden and soft. Leave the oven on.\n2. While the aubergines roast, make the sauce. Heat the oil in a large pan over medium heat and cook the onion for 6–8 minutes until soft and golden. Add the garlic and cook for 1 minute.\n3. Turn the heat to high, add the lamb and cook for 6–8 minutes, breaking it up, until all the liquid has evaporated and the meat is browned. Stir in the tomato purée and cook for 1 minute.\n4. Pour in the wine and let it bubble for 2 minutes. Add the tomatoes, cinnamon, oregano, allspice, salt and pepper. Simmer, partly covered, for 25 minutes over low heat, stirring now and then, until thick and glossy. Remove the cinnamon stick and stir in the parsley.\n5. Make the béchamel: melt the butter in a medium pan over medium heat, stir in the flour and cook for 2 minutes without colouring. Add the warm milk a ladleful at a time, whisking, then simmer for 5 minutes, stirring, until thick enough to coat a spoon. Remove from the heat and stir in the nutmeg, salt and most of the cheese. Let it cool for 2 minutes, then beat in the egg yolks.\n6. Reduce the oven to 200°C (180°C fan). Spread half the aubergine in the dish, cover with all the meat sauce, then top with the remaining aubergine.\n7. Pour over the béchamel, smoothing it to the edges. Sprinkle with the remaining cheese.\n8. Bake on the middle shelf for 40 minutes, until the top is deeply golden with brown patches and the edges bubble.\n9. Rest for 10 minutes before cutting, so the layers set. Serve in thick squares.\n\n### Tips:\n\n* Warm milk and gradual additions prevent lumps in the béchamel. If lumps appear, whisk hard or push it through a sieve.\n* Cooking the meat sauce until it is thick prevents a watery moussaka. It should hold a trail when you drag a spoon through.\n* Do not skip the cooling before adding egg yolks, or they will scramble.\n\n### Make ahead and storage:\n\n* Assemble up to 1 day ahead, cover and chill; add 10 minutes to the baking time.\n* Leftovers keep for 3 days in the fridge. Reheat portions at 180°C (160°C fan) for 20 minutes, covered with foil.\n* Freeze baked and cooled portions for up to 2 months.\n\n### Variations:\n\n* For a vegetarian version, replace the lamb with 250 g green lentils (cooked) and 200 g chopped mushrooms.\n* Add a layer of 300 g sliced potatoes, par-boiled for 5 minutes, beneath the aubergine.",
    servings: 6,
    slug: "moussaka",
    time: 120,
    prepTime: 20,
    cookTime: 90,
    cuisines: [9], // Greek
    categories: [3, 17], // Dinner, Lamb
  },
  {
    id: 46,
    title: "Fettuccine Alfredo",
    description:
      "Fettuccine pasta tossed in a creamy Alfredo sauce with parmesan cheese.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/fettuccine-alfredo.webp"),
    content:
      "Fettuccine Alfredo comes from Rome, where it began as nothing more than pasta, butter and Parmigiano-Reggiano. The creamy version popular elsewhere adds cream, which makes the sauce stable and forgiving. The method here is the same: finish the pasta in the pan with starchy cooking water so the butter, cream and cheese emulsify into a silky coating rather than clumping.\n\n**Prep:** 5 min · **Cook:** 20 min\n\n### Equipment:\n\n* Large pot for the pasta\n* Large deep frying pan or sauté pan\n* Tongs\n* Fine grater (Microplane)\n* Warm bowls\n\n### Ingredients:\n\n* 400 g dried fettuccine (or 500 g fresh)\n* 1 tbsp fine salt, for the pasta water\n* 50 g unsalted butter\n* 2 garlic cloves, finely grated (optional)\n* 250 ml double cream\n* 100 g Parmigiano-Reggiano, finely grated, plus extra to serve\n* 1/4 tsp freshly grated nutmeg\n* Freshly ground black pepper\n* 1 tbsp finely chopped flat-leaf parsley, to serve\n\n### Instructions:\n\n1. Put the bowls in a low oven or fill them with hot water to warm. Grate the cheese finely, as coarse shreds will not melt smoothly, and measure out everything before you start.\n2. Bring 4 litres of water to a rolling boil in a large pot and add the salt. It should taste like mild seawater.\n3. Cook the fettuccine for 1 minute less than the packet suggests, usually 8–9 minutes, until almost tender with a little bite. Fresh pasta needs only 2–3 minutes.\n4. While the pasta cooks, melt the butter in a large frying pan over medium-low heat. Add the garlic, if using, and cook for 30 seconds until fragrant but not coloured.\n5. Pour in the cream, bring to a gentle simmer and cook for 3–4 minutes until it has thickened slightly and coats the back of a spoon.\n6. Before draining, scoop out 250 ml pasta water. Drain the pasta and tip it directly into the cream.\n7. Turn the heat to low and toss with tongs for 1 minute. Add the cheese a handful at a time with 4–5 tbsp (60–75 ml) pasta water, tossing constantly, until the sauce is glossy and clings to every strand. If it tightens, add another splash of pasta water.\n8. Season with the nutmeg and pepper, and taste before adding salt, as the cheese is salty.\n9. Serve immediately in warm bowls with parsley and extra cheese.\n\n### Tips:\n\n* Take the pan off the heat or keep it very low when adding the cheese. High heat makes Parmesan clump and turn greasy.\n* Real Parmigiano-Reggiano melts far better than pre-grated cheese, which contains anti-caking starch.\n* The sauce thickens quickly as it cools, so serve at once and keep a little pasta water on hand to loosen.\n\n### Make ahead and storage:\n\n* Best eaten straight away. Leftovers keep for 1 day in the fridge.\n* Reheat in a pan over low heat with a splash of milk or water, stirring until smooth.\n\n### Variations:\n\n* Add 300 g sliced chicken breast, seared for 5–6 minutes until cooked through (74°C), or 250 g cooked prawns.\n* Stir in 150 g blanched broccoli or peas at the end.",
    servings: 4,
    slug: "fettuccine-alfredo",
    time: 25,
    prepTime: 5,
    cookTime: 20,
    cuisines: [1], // Italian
    categories: [21], // Pasta
  },
  {
    id: 47,
    title: "Tom Yum Soup",
    description:
      "A hot and sour Thai soup with shrimp, mushrooms, and lemongrass.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/tom-yum-soup.webp"),
    content:
      "Tom yum goong is Thailand's famous hot and sour prawn soup, built on lemongrass, galangal, makrut lime leaves and chilli. This version makes a quick stock from the prawn shells for a deeper flavour, then balances fish sauce, lime and chilli paste at the end. The lime juice goes in off the heat, as boiling dulls its fresh sourness.\n\n**Prep:** 10 min · **Cook:** 20 min\n\n### Equipment:\n\n* Medium saucepan\n* Fine sieve\n* Chef's knife and a heavy implement for bruising lemongrass\n\n### Ingredients:\n\n* 400 g raw king prawns, shell-on\n* 1 tbsp (15 ml) neutral oil\n* 1.2 litres water\n* 2 stalks lemongrass, trimmed, bruised and cut into 5 cm pieces\n* 5 slices galangal (about 15 g), or ginger if unavailable\n* 5 makrut lime leaves, torn\n* 200 g oyster or button mushrooms, halved or torn\n* 250 g ripe tomatoes (about 2 medium), cut into wedges\n* 2–3 Thai bird's eye chillies, bruised\n* 2 tbsp (30 ml) nam prik pao (Thai roasted chilli paste)\n* 3 tbsp (45 ml) fish sauce\n* 3 tbsp (45 ml) lime juice (from about 2 limes)\n* 1 tsp caster sugar\n* 100 ml evaporated milk or coconut milk (optional, for creamy tom yum)\n* 1 small handful coriander leaves (about 15 g), roughly chopped\n* 2 spring onions, thinly sliced\n\n### Instructions:\n\n1. Peel the prawns, leaving the tails on, and devein by cutting down the back and lifting out the dark thread. Keep the shells and heads.\n2. Heat the oil in a saucepan over medium-high heat. Add the shells and cook for 2–3 minutes, stirring, until they turn bright orange and smell sweet and toasty.\n3. Pour in the water and bring to the boil. Add the lemongrass, galangal and lime leaves, then reduce the heat and simmer for 8 minutes.\n4. Strain the stock through a sieve into a clean pan, pressing on the shells, and discard the solids. Return the stock to a gentle simmer, keeping the lemongrass, galangal and leaves in the liquid.\n5. Add the mushrooms, tomatoes and chillies. Simmer for 3 minutes until the mushrooms are tender and the tomatoes are just softening.\n6. Stir in the nam prik pao, fish sauce and sugar. Add the prawns and cook for 2–3 minutes, until they curl, turn pink and are opaque all through. Do not overcook or they will turn rubbery.\n7. Remove from the heat. If you want a creamy soup, stir in the evaporated milk now.\n8. Add the lime juice, then taste. It should be sour and salty first, then hot, with a little sweetness. Add more lime, fish sauce or sugar until balanced.\n9. Ladle into bowls and scatter over the coriander and spring onions. The lemongrass, galangal and lime leaves flavour the broth but are not meant to be eaten.\n\n### Tips:\n\n* Bruise the lemongrass hard with the back of a knife to release its oils.\n* Fish sauce brands vary in salt, so add it gradually and taste.\n* Nam prik pao gives the soup its red tint and savoury depth. Use 1 tbsp (15 ml) for a milder soup.\n\n### Make ahead and storage:\n\n* The stock can be made up to 2 days ahead and kept in the fridge. Add the prawns just before serving.\n* Reheat gently, and eat leftovers within 1 day, as the prawns overcook when reheated.\n\n### Variations:\n\n* Replace the prawns with 300 g sliced chicken breast, simmered for 5 minutes until cooked through.\n* Serve over 200 g cooked jasmine rice or rice noodles for a fuller meal.",
    servings: 4,
    slug: "tom-yum-soup",
    time: 30,
    prepTime: 10,
    cookTime: 20,
    cuisines: [6], // Thai
    categories: [8], // Soups
  },
  {
    id: 48,
    title: "Aguachile",
    description:
      "A spicier, Mexican variation of ceviche, made with shrimp and jalapeños.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/aguachile.webp"),
    content:
      'Aguachile, "chilli water", comes from Sinaloa on Mexico\'s Pacific coast. Raw prawns are butterflied and bathed for only a few minutes in a blended lime, chilli and coriander liquid, so they stay firm and translucent rather than turning chalky. It is hotter, sharper and much quicker than ceviche, and it is served the moment it is ready.\n\n**Prep:** 15 min · **Rest:** 10 min\n\n### Equipment:\n\n* Blender\n* Fine sieve\n* Sharp paring knife\n* Wide shallow serving dish (non-metallic)\n\n### Ingredients:\n\n**For the prawns:**\n\n* 500 g very fresh raw large prawns, peeled and deveined\n* 1 tsp fine salt\n\n**For the aguachile:**\n\n* 150 ml lime juice (from about 6 limes)\n* 3 serrano or green jalapeño chillies (about 45 g), stalks removed, seeds kept for heat\n* 1 small bunch coriander (about 30 g), stalks and leaves\n* 1 small garlic clove\n* 1/2 tsp fine salt\n* 2 tbsp (30 ml) cold water\n\n**To finish:**\n\n* 1 small cucumber (about 200 g), peeled, halved, deseeded and thinly sliced\n* 1/2 small red onion (about 60 g), very thinly sliced\n* 1 ripe avocado (about 150 g), sliced\n* 1 tbsp (15 ml) extra virgin olive oil\n* Tostadas or salted crackers, to serve\n* Flaky sea salt\n\n### Instructions:\n\n1. Put the serving dish in the freezer to chill for 10 minutes. Keep the prawns refrigerated until you are ready to start.\n2. Butterfly each prawn by slicing along the back to, but not through, the underside, then open it out flat. Pat dry with kitchen paper and season with 1 tsp salt.\n3. Arrange the prawns in a single layer across the chilled dish.\n4. Blend the lime juice, chillies, coriander, garlic, 1/2 tsp salt and water for about 45 seconds until bright green and smooth. Strain through a fine sieve, pressing to extract all the liquid.\n5. Taste the liquid. It should be fiercely sour, salty and hot. Add another chilli if you want more heat, and blend again.\n6. Pour the green liquid over the prawns so they are barely covered. Scatter the cucumber and red onion on top.\n7. Leave for 10 minutes at cool room temperature, or chill in the fridge. The prawns are ready when they turn opaque and pink at the edges but are still slightly translucent in the centre.\n8. Top with the avocado and drizzle with the olive oil. Add a pinch of flaky salt and serve straight away with tostadas.\n\n### Tips:\n\n* Use only the freshest prawns, ideally bought the same day. Frozen raw prawns work if defrosted overnight in the fridge.\n* Do not marinate for longer than 15 minutes, as the acid keeps cooking the prawns and makes them tough.\n* Wear gloves when handling the chillies, and wash your hands well afterwards.\n* Add the avocado only at the end so it does not discolour.\n\n### Make ahead and storage:\n\n* Make the green liquid up to 4 hours ahead and keep it covered in the fridge. Its colour dulls slowly, so blend as late as possible.\n* This dish does not keep. Eat it within 30 minutes of combining.\n\n### Variations:\n\n* Replace half the prawns with sliced scallops or thin slices of fresh sea bass.\n* Add thin slices of mango for a sweet contrast.\n* For a milder version, deseed the chillies.',
    servings: 4,
    slug: "aguachile",
    time: 25,
    prepTime: 15,
    cookTime: 0,
    cuisines: [3], // Mexican
    categories: [7], // Appetisers
  },
  {
    id: 49,
    title: "Kimchi Fried Rice",
    description: "A spicy and tangy fried rice dish made with kimchi and eggs.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/kimchi-fried-rice.webp"),
    content:
      "Kimchi bokkeumbap is a Korean home staple designed to rescue leftover rice and sour kimchi. The kimchi is fried first so it caramelises and loses its raw edge, then gochujang and the rice go in over high heat. A fried egg with a runny yolk on top acts as the sauce. Use cold, day-old rice, as freshly cooked rice turns gluey.\n\n**Prep:** 10 min · **Cook:** 10 min\n\n### Equipment:\n\n* Large wok or non-stick frying pan\n* Small non-stick pan for the eggs\n* Kitchen scissors (for cutting kimchi)\n\n### Ingredients:\n\n* 2 tbsp (30 ml) neutral oil, divided\n* 2 spring onions, whites and greens separated, thinly sliced\n* 2 garlic cloves, finely chopped\n* 200 g well-fermented kimchi, chopped, plus 3 tbsp (45 ml) of its juice\n* 100 g pork belly or streaky bacon, cut into small pieces (optional)\n* 1 tbsp (15 ml) gochujang\n* 1 tsp sugar\n* 400 g cold cooked short-grain or jasmine rice (from about 170 g raw rice)\n* 1 tbsp (15 ml) soy sauce\n* 2 tsp (10 ml) toasted sesame oil\n* 2 large eggs, for frying\n* 1 tsp toasted sesame seeds\n* 1 sheet gim (roasted seaweed), crumbled, to serve\n\n### Instructions:\n\n1. Break up any clumps in the cold rice with your fingers so the grains are separate. Chop the kimchi into 1–2 cm pieces.\n2. Heat 1 tbsp (15 ml) oil in a wok over medium-high heat. If using pork belly or bacon, cook it for 3–4 minutes until the fat renders and the edges are crisp.\n3. Add the spring onion whites and garlic and stir for 30 seconds until fragrant.\n4. Add the kimchi, kimchi juice, gochujang and sugar. Cook over high heat for 3 minutes, stirring often, until the liquid has mostly evaporated and the kimchi darkens and smells sweet and tangy.\n5. Add the rice and press it into the pan. Stir and toss for 3–4 minutes, until every grain is coated in red and steaming hot, with some toasted bits at the bottom.\n6. Add the soy sauce around the edge of the pan so it sizzles, then toss. Taste, and add salt only if needed. Turn off the heat and stir in the sesame oil and spring onion greens.\n7. In a separate small pan, heat the remaining 1 tbsp (15 ml) oil over medium-high heat. Crack in the eggs and fry for 2 minutes until the whites are set and crisp at the edges and the yolks are still runny. Season with a pinch of salt.\n8. Divide the rice between two bowls, top each with a fried egg, and sprinkle with sesame seeds and crumbled gim.\n\n### Tips:\n\n* If your rice is warm, spread it on a tray and leave it in the fridge for 30 minutes, or in the freezer for 10 minutes.\n* Old, sour kimchi has the best flavour. If the kimchi is fresh, add 1 tsp rice vinegar.\n* A very hot pan gives the characteristic slightly smoky taste (wok hei). Do not overcrowd it.\n\n### Make ahead and storage:\n\n* Cooked rice for fried rice can be refrigerated for up to 1 day.\n* Leftover fried rice (without egg) keeps for 2 days in the fridge. Reheat in a hot pan for 3 minutes until steaming.\n\n### Variations:\n\n* Replace the pork with 150 g diced tinned tuna or cubed firm tofu.\n* Top with a slice of processed cheese, melted over the hot rice, for a popular Korean twist.\n* Stir in 100 g sweetcorn or diced courgette.",
    servings: 2,
    slug: "kimchi-fried-rice",
    time: 20,
    prepTime: 10,
    cookTime: 10,
    cuisines: [10], // Korean
    categories: [3, 20], // Dinner, Rice
  },
  {
    id: 50,
    title: "Chiles Rellenos",
    description:
      "Poblano peppers stuffed with cheese or meat, battered, and fried.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/chiles-rellenos.webp"),
    content:
      "Chiles rellenos are roasted poblano peppers stuffed with melting cheese, coated in a puffy beaten-egg batter and shallow-fried until golden. They are a classic of Puebla and Mexico City, usually served in a light tomato broth. The peppers must be blistered, steamed and peeled first, and they must be dry before dipping, so the batter clings.\n\n**Prep:** 15 min · **Cook:** 20 min · **Rest:** 10 min\n\n### Equipment:\n\n* Gas flame, grill or hot oven tray for blistering the peppers\n* Large heavy frying pan or sauté pan (at least 5 cm deep)\n* Electric whisk or balloon whisk\n* Kitchen thermometer (optional)\n* Slotted spoon or fish slice\n\n### Ingredients:\n\n**For the peppers:**\n\n* 4 large poblano peppers (about 600 g total)\n* 250 g Oaxaca cheese or low-moisture mozzarella, cut into 4 thick batons\n* 4 tbsp plain flour, for dusting\n\n**For the tomato sauce:**\n\n* 500 g ripe tomatoes (about 5 medium), halved\n* 1/2 small white onion (about 60 g)\n* 1 garlic clove\n* 1 tbsp (15 ml) neutral oil\n* 250 ml chicken or vegetable stock\n* 1/2 tsp dried oregano\n* 1/2 tsp fine salt\n\n**For the batter and frying:**\n\n* 4 large eggs, separated, at room temperature\n* 3 tbsp (45 g) plain flour\n* 1/4 tsp fine salt\n* About 500 ml neutral oil, for shallow frying\n\n### Instructions:\n\n1. Heat the grill to its highest setting, or use a gas flame. Blister the poblanos for 8–10 minutes, turning, until the skin is blackened all over. Put them in a bowl, cover tightly with a plate and leave to steam for 10 minutes while you make the sauce.\n2. Blend the tomatoes, onion and garlic until smooth. Heat the 1 tbsp (15 ml) oil in a saucepan over medium-high heat, pour in the purée (it will spit) and cook for 5 minutes, stirring. Add the stock, oregano and salt, then simmer for 10 minutes until slightly thickened. Keep warm.\n3. Peel the skins off the peppers, keeping the stalks. Cut a slit down one side of each pepper, remove the seeds carefully with a spoon without tearing, and pat dry inside and out.\n4. Push a cheese baton inside each pepper and pinch the slit closed. Secure with a cocktail stick if needed. Dust each pepper lightly in flour, shaking off the excess.\n5. Whisk the egg whites with the pinch of salt until stiff peaks form, about 3 minutes. Beat the yolks with the 3 tbsp flour in a small bowl, then fold into the whites gently until just combined and fluffy.\n6. Pour oil into the pan to a depth of 2 cm and heat to 180°C, or until a little batter dropped in sizzles and turns golden in 30 seconds.\n7. Hold each floured pepper by the stalk and dip it into the batter, so it is coated. Slide it into the hot oil, spooning extra batter on top. Fry for 2–3 minutes per side, turning once with two spatulas, until deep golden and puffed. Fry 2 at a time.\n8. Drain on kitchen paper, remove the cocktail sticks and serve in shallow bowls in the warm tomato sauce.\n\n### Tips:\n\n* Whisk the egg whites just before using. If left, they deflate and the coating turns heavy.\n* Dry peppers hold the batter. Wet peppers make it slide off in the oil.\n* If the cheese leaks, make sure the slit is pinched closed, and use less filling.\n\n### Make ahead and storage:\n\n* The tomato sauce keeps 3 days in the fridge and reheats well. The peppers can be roasted, peeled and stuffed up to 1 day ahead and kept covered in the fridge.\n* The battered peppers are best fried and eaten straight away. Reheat leftovers at 180°C (160°C fan) for 10 minutes.\n\n### Variations:\n\n* Fill with picadillo (spiced minced beef) instead of cheese.\n* Serve without the sauce, with rice and refried beans.",
    servings: 4,
    slug: "chiles-rellenos",
    time: 45,
    prepTime: 15,
    cookTime: 20,
    cuisines: [3], // Mexican
    categories: [3], // Dinner
  },
  {
    id: 51,
    title: "Gyoza",
    description:
      "Japanese dumplings filled with ground meat and vegetables, pan-fried until crispy.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/gyoza.webp"),
    content:
      "Gyoza are Japanese pan-fried dumplings, adapted from Chinese jiaozi, with a juicy pork and cabbage filling flavoured with garlic, ginger and sesame. They are cooked yaki-style: fried to crisp the base, steamed in the same pan for a tender top, then briefly fried again. Salting the cabbage and squeezing it dry is what keeps the filling from turning watery.\n\n**Prep:** 20 min · **Cook:** 10 min\n\n### Equipment:\n\n* Two large non-stick frying pans with lids (or one pan and cook in batches)\n* Small bowl of water, for sealing\n* Large plate or tray lined with baking paper\n* Spatula\n\n### Ingredients:\n\n**For the dumplings (makes 24):**\n\n* 24 round gyoza wrappers (about 8 cm)\n* 250 g minced pork (not lean, about 20% fat)\n* 200 g Chinese leaf or white cabbage, very finely chopped\n* 1/2 tsp fine salt, for the cabbage\n* 3 spring onions, finely chopped\n* 2 garlic cloves, finely grated\n* 2 cm piece fresh ginger (about 10 g), finely grated\n* 1 tbsp (15 ml) soy sauce\n* 1 tbsp (15 ml) mirin or rice wine\n* 2 tsp (10 ml) toasted sesame oil\n* 1/4 tsp white pepper\n* 1 tsp cornflour\n\n**For cooking:**\n\n* 2 tbsp (30 ml) neutral oil\n* 150 ml water\n\n**For the dipping sauce:**\n\n* 3 tbsp (45 ml) soy sauce\n* 2 tbsp (30 ml) rice vinegar\n* 1 tsp chilli oil (optional)\n\n### Instructions:\n\n1. Toss the cabbage with the salt in a bowl and leave for 5 minutes. Squeeze it firmly by the handful in a clean tea towel to remove as much liquid as possible.\n2. Combine the pork, cabbage, spring onions, garlic, ginger, soy sauce, mirin, sesame oil, pepper and cornflour. Mix with your hand for about 1 minute, until the mixture feels sticky and holds together.\n3. Make the dipping sauce by stirring together the soy sauce, vinegar and chilli oil.\n4. Put a wrapper in your palm and place 1 heaped tsp (about 15 g) of filling in the centre. Moisten the edge with a fingertip dipped in water, fold into a half-moon and pinch the centre closed. Make 4–5 small pleats along one side, pressing against the flat side to seal. Place on the tray, pleats up, and cover with a damp cloth while you finish.\n5. Heat 1 tbsp (15 ml) oil in each large non-stick pan over medium-high heat. Add 12 gyoza flat-side down, in a circle. Cook for 2 minutes until the bases are golden brown.\n6. Pour 75 ml water into each pan (it will spit) and cover immediately. Reduce the heat to medium and steam for 5–6 minutes, until the wrappers look translucent and the filling is firm (pork at 70°C).\n7. Take off the lid and let the remaining water evaporate for 1–2 minutes, until the bases are dry and crisp again.\n8. Slide a spatula under the gyoza and flip onto a plate, crisp side up. Serve hot with the dipping sauce.\n\n### Tips:\n\n* Do not overfill. A heaped teaspoon is plenty, and too much filling stops the dumplings sealing.\n* Keep wrappers covered, as they dry out and crack within minutes.\n* Use a pan that holds all the gyoza in a single layer, or cook in two batches and keep the first warm in a 100°C oven.\n\n### Make ahead and storage:\n\n* Freeze uncooked gyoza on a tray, then bag them, for up to 3 months. Cook from frozen, steaming for 8 minutes.\n* Raw dumplings keep for 1 day in the fridge on a lightly floured tray.\n\n### Variations:\n\n* Replace the pork with prawn and chive, or crumbled tofu and shiitake for a vegetarian filling.",
    servings: 4,
    slug: "gyoza",
    time: 30,
    prepTime: 20,
    cookTime: 10,
    cuisines: [5], // Japanese
    categories: [7, 32], // Appetisers, Dumplings
  },
  {
    id: 52,
    title: "Lentil Soup",
    description: "A hearty soup made with lentils, vegetables, and spices.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/lentil-soup.webp"),
    content:
      "This lentil soup is an everyday pot of red lentils, carrots and warm spices that cooks in under an hour without soaking. Cumin, coriander and turmeric are bloomed in oil first, and lemon juice at the end wakes everything up. It is thick, filling and cheap, and it can be blended smooth or left rustic.\n\n**Prep:** 5 min · **Cook:** 35 min\n\n### Equipment:\n\n* Large heavy-based pot with a lid\n* Stick blender (optional)\n* Fine sieve, for rinsing lentils\n\n### Ingredients:\n\n* 3 tbsp (45 ml) olive oil, plus extra to serve\n* 1 large onion (about 200 g), finely chopped\n* 2 medium carrots (about 200 g), diced\n* 2 celery sticks (about 100 g), diced\n* 4 garlic cloves, finely chopped\n* 2 tsp ground cumin\n* 1 tsp ground coriander\n* 1/2 tsp ground turmeric\n* 1/2 tsp smoked paprika\n* 2 tbsp (30 ml) tomato purée\n* 250 g red lentils, rinsed until the water runs clear\n* 1.2 litres vegetable or chicken stock, hot\n* 400 g tin chopped tomatoes\n* 1 bay leaf\n* 1 tsp fine salt, plus more to taste\n* Freshly ground black pepper\n* 2 tbsp (30 ml) lemon juice (from 1 lemon)\n* 1 small handful parsley or coriander (about 10 g), chopped\n\n### Instructions:\n\n1. Rinse the lentils in a sieve under cold running water for 1 minute, stirring with your hand, until the water is no longer cloudy. Drain.\n2. Heat the oil in a large pot over medium heat. Add the onion, carrots and celery with a pinch of salt and cook for 8–10 minutes, stirring, until the onion is soft and translucent but not browned.\n3. Add the garlic, cumin, coriander, turmeric and paprika and stir for 1 minute until fragrant. Add the tomato purée and stir for another minute until it darkens slightly.\n4. Tip in the lentils, tomatoes, hot stock, bay leaf, salt and a good grind of pepper. Bring to the boil, skimming off any foam.\n5. Reduce the heat to low, partly cover and simmer for 20–25 minutes, stirring occasionally, until the lentils break down and the carrots are completely tender. Add a splash of water if it gets too thick.\n6. Remove the bay leaf. For a smoother texture, blend about half the soup with a stick blender and stir it back in, leaving some whole lentils.\n7. Stir in the lemon juice, then taste and adjust with salt, pepper or more lemon. The soup should be thick enough for a spoon to stand up for a second.\n8. Ladle into bowls, drizzle with olive oil and scatter over the herbs.\n\n### Tips:\n\n* Salt the soup only after the lentils are soft if you use brown or green lentils, as salt can toughen their skins. Red lentils are not affected.\n* The soup thickens as it sits. Loosen with hot water or stock when reheating.\n* For more depth, add a Parmesan rind while it simmers.\n\n### Make ahead and storage:\n\n* Keeps for 4 days in the fridge in a covered container.\n* Freeze in portions for up to 3 months. Defrost overnight in the fridge and reheat over medium heat until bubbling.\n\n### To serve:\n\n* With warm flatbread or crusty bread and a spoonful of plain yoghurt.\n* Top with crisp fried onions or a swirl of chilli oil.\n\n### Variations:\n\n* Add 150 g chopped spinach in the last 3 minutes.\n* Stir in 1 tsp harissa for heat, or swap the spices for 2 tsp curry powder.",
    servings: 4,
    slug: "lentil-soup",
    time: 40,
    prepTime: 5,
    cookTime: 35,
    cuisines: [14], // American
    categories: [8, 31, 34], // Soups, Vegetarian, Beans and Lentils
  },
  {
    id: 53,
    title: "Risotto",
    description:
      "Creamy Italian rice dish cooked slowly with broth and finished with cheese.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/risotto.webp"),
    content:
      "Risotto is northern Italian rice cooked slowly in stock until the grains release their starch into a creamy, loose sauce. The method is simple but needs attention: toast the rice, add hot stock a ladle at a time and stir often. The final step, vigorously beating in cold butter and Parmesan (mantecatura), makes it glossy and wave-like. This is the classic white risotto that you can use as a base for other flavours.\n\n**Prep:** 5 min · **Cook:** 30 min\n\n### Equipment:\n\n* Wide heavy-based pan or sauté pan (about 28 cm)\n* Small saucepan for the stock\n* Ladle\n* Wooden spoon\n\n### Ingredients:\n\n* 1.2 litres good chicken or vegetable stock\n* 40 g unsalted butter, divided\n* 1 tbsp (15 ml) olive oil\n* 1 medium onion (about 150 g), very finely diced\n* 2 garlic cloves, finely chopped\n* 320 g carnaroli or arborio rice\n* 125 ml dry white wine\n* 60 g Parmesan, finely grated, plus extra to serve\n* 1/2 tsp fine salt, plus more to taste\n* Freshly ground black pepper\n\n### Instructions:\n\n1. Bring the stock to a gentle simmer in a small saucepan and keep it hot over the lowest heat for the whole recipe. Cold stock will stall the cooking.\n2. Melt half the butter with the oil in the wide pan over medium heat. Add the onion and a pinch of salt and cook for 6–7 minutes, stirring, until soft and translucent. Do not let it brown. Add the garlic for the last minute.\n3. Add the rice and stir for 2 minutes, until the grains are glossy and the edges turn translucent while the centres stay white. This toasting (tostatura) helps them stay separate.\n4. Pour in the wine. It will hiss. Stir for 1–2 minutes until it has almost completely evaporated and the smell of alcohol disappears.\n5. Add a ladle of hot stock (about 150 ml) and stir until absorbed. Keep the heat at medium so the rice simmers gently. Continue adding stock a ladle at a time, stirring often and waiting until each addition is mostly absorbed before adding the next.\n6. After 16–18 minutes of this, start tasting. The rice should be creamy but firm at the centre of each grain (al dente). You may not need all the stock, or you may need a little hot water.\n7. Remove the pan from the heat. The risotto should be loose and flow slowly like lava, not stiff, so add another splash of stock if needed.\n8. Add the remaining cold butter and Parmesan and beat vigorously with the wooden spoon for 1 minute until glossy and creamy. Taste and adjust the salt and pepper.\n9. Cover and rest for 2 minutes. Serve straight away on warm plates, spread slightly so it settles with a wave.\n\n### Tips:\n\n* Use a wide pan so the rice sits in a thin layer and cooks evenly.\n* Salt carefully, as the stock and Parmesan are both salty.\n* Risotto continues to thicken as it stands. Serve it looser than you think you need.\n\n### Make ahead and storage:\n\n* Risotto is best eaten at once. Leftovers keep for 2 days in the fridge and are excellent shaped into patties and pan-fried until crisp.\n* To prepare ahead for a party, cook the rice until half done (about 9 minutes), spread it on a tray to cool, and finish it with hot stock before serving.\n\n### Variations:\n\n* Mushroom: fry 300 g sliced mushrooms until golden and stir them in at the end.\n* Lemon and pea: stir in 150 g peas for the last 3 minutes, with the zest and juice of 1 lemon.\n* Saffron: dissolve a good pinch of saffron in the hot stock.",
    servings: 4,
    slug: "risotto",
    time: 35,
    prepTime: 5,
    cookTime: 30,
    cuisines: [1], // Italian
    categories: [3], // Dinner
  },
  {
    id: 54,
    title: "Fattoush",
    description:
      "A refreshing Middle Eastern salad with crispy pita and sumac dressing.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/fattoush.webp"),
    content:
      "Fattoush is a Levantine bread salad, born as a way to use up stale pita. Crisp cucumbers, tomatoes, radishes and herbs are tossed with toasted pita pieces and a tangy dressing made sharp with lemon and sumac. Dress it just before eating so the bread stays crunchy.\n\n**Prep:** 7 min · **Cook:** 8 min\n\n### Equipment:\n\n* Large salad bowl\n* Baking tray\n* Jar with a lid, for the dressing\n\n### Ingredients:\n\n**For the pita chips:**\n\n* 2 large pita breads (about 120 g total)\n* 2 tbsp (30 ml) olive oil\n* 1/2 tsp ground sumac\n* Pinch of fine salt\n\n**For the salad:**\n\n* 1 small cos or romaine lettuce (about 250 g), chopped into 3 cm pieces\n* 3 ripe tomatoes (about 300 g), diced\n* 1 large cucumber (about 300 g), halved lengthways, deseeded and sliced\n* 6 radishes (about 80 g), thinly sliced\n* 4 spring onions, thinly sliced\n* 1 small bunch flat-leaf parsley (about 30 g), leaves roughly chopped\n* 1 small bunch mint (about 20 g), leaves roughly chopped\n* 1 green pepper (about 150 g), diced (optional)\n\n**For the dressing:**\n\n* 4 tbsp (60 ml) extra virgin olive oil\n* 3 tbsp (45 ml) lemon juice (from about 1 1/2 lemons)\n* 1 garlic clove, crushed\n* 2 tsp ground sumac, plus extra to serve\n* 1 tsp pomegranate molasses\n* 1/2 tsp fine salt\n* Freshly ground black pepper\n\n### Instructions:\n\n1. Heat the oven to 200°C (180°C fan). Tear or cut the pita into 3 cm pieces. Toss on a baking tray with the oil, sumac and salt.\n2. Bake for 7–8 minutes, turning once, until golden and crisp. They will crisp up more as they cool. Leave on the tray.\n3. While the pita bakes, make the dressing. Put the oil, lemon juice, garlic, sumac, pomegranate molasses, salt and pepper in a jar, close the lid and shake well for 20 seconds. Taste. It should be quite tart.\n4. Combine the lettuce, tomatoes, cucumber, radishes, spring onions, pepper, parsley and mint in a large bowl.\n5. Just before serving, pour over the dressing and toss gently with your hands for 30 seconds so everything is lightly coated.\n6. Add the cooled pita chips and toss once. Leave for 1 minute so the chips absorb some dressing but stay crisp at the centre.\n7. Serve right away, with an extra sprinkling of sumac on top.\n\n### Tips:\n\n* Salt the tomatoes only when dressing, as they release water.\n* Dry the leaves thoroughly after washing so the dressing clings.\n* Fry the pita in 1 cm of hot oil for 1 minute per side for a more traditional, shatteringly crisp texture.\n\n### Make ahead and storage:\n\n* Prepare the dressing up to 3 days ahead and keep it in the fridge; shake before using.\n* Chop the vegetables up to 4 hours ahead and store covered in the fridge. Keep the pita chips in an airtight container for 3 days.\n* The dressed salad does not keep, as the bread turns soggy.\n\n### Variations:\n\n* Add 1 tsp dried mint to the dressing and a handful of purslane if you can find it.\n* Top with grilled halloumi or shredded roast chicken for a main course.",
    servings: 4,
    slug: "fattoush",
    time: 15,
    prepTime: 7,
    cookTime: 8,
    cuisines: [12], // Lebanese
    categories: [9, 31, 2], // Salads, Vegetarian, Lunch
  },
  {
    id: 55,
    title: "Boeuf Bourguignon",
    description:
      "A classic French beef stew braised in red wine with vegetables.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/boeuf-bourguignon.webp"),
    content:
      "Boeuf bourguignon is Burgundy's great beef stew: chuck braised slowly in red wine with bacon, onions and mushrooms until the meat is spoon-tender and the sauce is glossy. The details that matter are drying and browning the beef properly, flouring it lightly so the sauce thickens as it cooks, and giving it a long, gentle braise. Like most stews, it tastes better the day after.\n\n**Prep:** 30 min · **Cook:** 150 min\n\n### Equipment:\n\n* Large heavy casserole with a lid (about 4.5 litres)\n* Small frying pan, for the mushrooms\n* Slotted spoon\n* Kitchen paper\n\n### Ingredients:\n\n**For the stew:**\n\n* 1.2 kg beef chuck or shin, trimmed and cut into 5 cm cubes\n* 150 g smoked lardons or thick-cut streaky bacon, cut into 1 cm strips\n* 2 tbsp (30 ml) olive oil\n* 2 tbsp (30 g) plain flour\n* 2 medium carrots (about 250 g), cut into 2 cm chunks\n* 1 large onion (about 200 g), diced\n* 4 garlic cloves, crushed\n* 2 tbsp (30 ml) tomato purée\n* 750 ml red Burgundy or other dry, fruity red wine\n* 300 ml beef stock\n* 1 bouquet garni (2 thyme sprigs, 2 bay leaves and parsley stalks, tied together)\n* 1 1/2 tsp fine salt\n* Freshly ground black pepper\n\n**For the garnish:**\n\n* 250 g small pearl or baby onions, peeled\n* 250 g button mushrooms, halved or quartered\n* 30 g unsalted butter\n* 1 tbsp (15 ml) olive oil\n* 1 tsp caster sugar\n* 1 small handful flat-leaf parsley (about 10 g), chopped\n\n### Instructions:\n\n1. Heat the oven to 160°C (140°C fan). Pat the beef very dry with kitchen paper and season with the salt and pepper. Dry meat browns; wet meat steams.\n2. Cook the lardons in the casserole over medium heat for 5–6 minutes until the fat runs and they are crisp. Lift out with a slotted spoon, leaving the fat behind.\n3. Raise the heat to medium-high and brown the beef in 3–4 batches, adding oil as needed, for 2–3 minutes per side until deeply browned all over. Do not crowd the pan. Transfer each batch to a plate.\n4. Reduce the heat to medium and add the carrots and diced onion to the pot. Cook for 5 minutes, stirring, until softened and lightly coloured. Add the garlic and tomato purée and cook for 1 minute.\n5. Return the beef and bacon to the pot, sprinkle over the flour and stir for 1 minute until no dry flour remains.\n6. Pour in the wine, scraping up the browned bits from the base of the pot. Bring to the boil and bubble for 3 minutes. Add the stock and bouquet garni and bring back to a simmer.\n7. Cover and cook in the oven for 2 hours, until the beef is very tender and almost falling apart when pressed with a spoon. Stir once halfway.\n8. About 20 minutes before the end, melt half the butter with the oil in a frying pan over medium heat. Cook the baby onions with the sugar for 8 minutes, turning, until golden and tender. Remove and set aside. Add the remaining butter and cook the mushrooms over high heat for 4–5 minutes until browned.\n9. Stir the onions and mushrooms into the stew. Cook uncovered in the oven for 10 minutes more.\n10. Remove the bouquet garni. Skim off any fat from the surface. Taste and adjust the seasoning. If the sauce is thin, simmer it on the hob for 5–10 minutes until it coats the back of a spoon.\n11. Scatter over the parsley and serve.\n\n### Tips:\n\n* A wine you would happily drink is best. Avoid anything labelled cooking wine.\n* If the beef is not tender at the 2-hour point, return it to the oven for 20-minute stretches. Timing varies by cut.\n* Shin gives more gelatine and a richer sauce than chuck.\n\n### Make ahead and storage:\n\n* Cool, cover and refrigerate for up to 3 days. Flavour improves overnight.\n* Freeze for up to 3 months. Defrost overnight and reheat gently on the hob, stirring, until piping hot.\n\n### To serve:\n\n* With buttery mashed potato, boiled new potatoes or wide egg noodles, and green beans.",
    servings: 6,
    slug: "boeuf-bourguignon",
    time: 180,
    prepTime: 30,
    cookTime: 150,
    cuisines: [7], // French
    categories: [3, 26], // Dinner, Stews
  },
  {
    id: 56,
    title: "Chicken Curry",
    description:
      "A flavorful dish made with chicken, spices, and coconut milk.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/chicken-curry.webp"),
    content:
      "This is a mild, creamy Indian-style chicken curry built on a proper base: onions cooked until golden, ginger and garlic, whole and ground spices, and tomatoes cooked down until the oil separates. Coconut milk goes in at the end for richness. Chicken thighs stay juicy through simmering, where breast tends to dry out.\n\n**Prep:** 15 min · **Cook:** 35 min\n\n### Equipment:\n\n* Large lidded sauté pan or heavy casserole\n* Wooden spoon\n* Meat thermometer (optional)\n\n### Ingredients:\n\n* 800 g boneless, skinless chicken thighs, cut into 4 cm pieces\n* 3 tbsp (45 ml) neutral oil or ghee\n* 1 tsp cumin seeds\n* 1 cinnamon stick\n* 4 green cardamom pods, lightly crushed\n* 2 large onions (about 400 g), finely sliced\n* 4 garlic cloves, crushed\n* 4 cm piece fresh ginger (about 20 g), finely grated\n* 1–2 green chillies, slit lengthways\n* 2 tsp ground coriander\n* 1 tsp ground turmeric\n* 1 tsp garam masala, plus 1/2 tsp to finish\n* 1/2 tsp Kashmiri chilli powder\n* 400 g tin chopped tomatoes\n* 400 ml tin coconut milk\n* 1 1/2 tsp fine salt\n* 100 ml water\n* 1 small handful fresh coriander (about 15 g), chopped\n* 1 tbsp (15 ml) lemon juice\n\n### Instructions:\n\n1. Season the chicken with 1/2 tsp of the salt and set aside while you start the base.\n2. Heat the oil in a large sauté pan over medium heat. Add the cumin seeds, cinnamon and cardamom and sizzle for 30–40 seconds, until the cumin darkens and smells nutty.\n3. Add the onions with a pinch of salt and cook for 12–14 minutes, stirring often, until deeply golden brown. This stage decides the depth of the curry, so be patient and add a splash of water if they catch.\n4. Add the garlic, ginger and green chillies and cook for 1 minute, until the raw smell disappears.\n5. Stir in the ground coriander, turmeric, garam masala and chilli powder with 2 tbsp (30 ml) water. Cook for 30 seconds, stirring, so the spices do not burn.\n6. Add the tomatoes and the remaining salt. Cook over medium-high heat for 6–8 minutes, mashing down, until the sauce is thick and the oil begins to separate around the edges.\n7. Add the chicken and stir to coat in the masala. Cook for 3 minutes, then pour in the coconut milk and 100 ml water. Bring to a gentle simmer.\n8. Cover and cook over low heat for 15 minutes, stirring occasionally, until the chicken is cooked through (74°C inside) and tender and the sauce has thickened. Take off the lid for the last 5 minutes if the sauce is thin.\n9. Stir in the lemon juice and the remaining 1/2 tsp garam masala, and taste for salt. Remove the cinnamon stick if you can find it.\n10. Scatter over the coriander and serve.\n\n### Tips:\n\n* Do not skimp on browning the onions. Pale onions give a thin-tasting curry.\n* Add the coconut milk only at the end and keep the heat low. A hard boil can make it split.\n* Use 1 tsp of chilli powder instead of 1/2 tsp if you like it hot.\n\n### Make ahead and storage:\n\n* Keeps for 3 days in the fridge. It tastes better the next day.\n* Freeze for up to 3 months. Reheat gently on the hob until bubbling, adding a splash of water.\n\n### To serve:\n\n* With basmati rice, naan or roti, and a spoonful of yoghurt.\n\n### Variations:\n\n* Use bone-in thighs and add 10 minutes to the cooking time.\n* Add 300 g cubed potato or a handful of spinach in the last 10 minutes.",
    servings: 4,
    slug: "chicken-curry",
    time: 50,
    prepTime: 15,
    cookTime: 35,
    cuisines: [4], // Indian
    categories: [3, 18], // Dinner, Chicken
  },
  {
    id: 57,
    title: "Fruit Salad",
    description: "A refreshing mix of seasonal fruits, served chilled.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/fruit-salad.webp"),
    content:
      "A good fruit salad is about contrast and balance, not quantity: sweet, sharp, soft and juicy fruit in uneven pieces, tied together by a light syrup of lime, honey and mint. A short chill lets the juices mingle, but the fruit should still have bite. Choose fruit that is ripe but firm.\n\n**Prep:** 15 min\n\n### Equipment:\n\n* Large mixing bowl\n* Sharp knife and chopping board\n* Small saucepan or jug\n\n### Ingredients:\n\n**For the salad:**\n\n* 300 g strawberries, hulled and quartered\n* 1 ripe mango (about 250 g flesh), peeled and cut into 2 cm chunks\n* 250 g seedless grapes, halved\n* 2 kiwi fruit (about 150 g), peeled and cut into half-moons\n* 150 g blueberries\n* 1 large orange (about 200 g), peeled and segmented\n* 2 ripe bananas (about 250 g peeled), sliced just before serving\n\n**For the dressing:**\n\n* Zest and juice of 1 lime (about 2 tbsp / 30 ml juice)\n* Juice of 1 orange (about 80 ml)\n* 2 tbsp (30 ml) runny honey, or to taste\n* 8 mint leaves, finely shredded, plus a few small leaves to serve\n\n### Instructions:\n\n1. Wash all the fruit and dry it well on a clean tea towel or kitchen paper. Wet fruit dilutes the dressing.\n2. Make the dressing: stir the lime zest, lime juice, orange juice and honey together in a jug until the honey dissolves. If the honey is stiff, warm the mixture in a small pan for 30 seconds. Taste and add more honey if the fruit is tart.\n3. Cut the strawberries, mango, grapes, kiwi and orange segments into similar-sized bite pieces, so that every spoonful has a mix. Put them in a large bowl with the blueberries. Cut orange segments over the bowl to catch the juice.\n4. Pour the dressing over the fruit and fold gently with a large spoon, three or four turns only, so that the soft fruit does not break up.\n5. Add the shredded mint and fold once more.\n6. If serving cold, chill for up to 1 hour, because the strawberries start to bleed and the fruit turns soft.\n7. Slice the bananas just before serving and fold them in, since they discolour quickly. The lime juice slows this down but does not stop it.\n8. Top with small mint leaves and serve in bowls.\n\n### Tips:\n\n* Buy fruit in season, and taste before dressing. Very sweet fruit needs less honey and more lime.\n* Keep apples and pears out of this unless you coat them well in lime juice, as they brown.\n* A tiny pinch of salt in the dressing makes the fruit taste sweeter.\n\n### Make ahead and storage:\n\n* The cut firm fruit (not banana) can be dressed up to 4 hours ahead and kept covered in the fridge.\n* Leftovers keep for 1 day, and are good over yoghurt or blended into a smoothie.\n\n### Variations:\n\n* Add 150 g pineapple chunks or pomegranate seeds.\n* Replace the honey with maple syrup, or add 1 tsp finely grated fresh ginger.\n* Serve with Greek yoghurt or a scoop of vanilla ice cream.",
    servings: 4,
    slug: "fruit-salad",
    time: 15,
    prepTime: 15,
    cookTime: 0,
    cuisines: [14], // American
    categories: [9, 31], // Salads, Vegetarian
  },
  {
    id: 58,
    title: "Crab Cakes",
    description:
      "Delicious cakes made from crab meat, bread crumbs, and spices.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/crab-cakes.webp"),
    content:
      "Maryland-style crab cakes are mostly crab, with just enough binder to hold the lumps together. The mixture is folded, not stirred, so the lump meat stays in large pieces, and a short chill firms it up so the cakes keep their shape in the pan. Panko gives a crisp golden crust.\n\n**Prep:** 10 min · **Rest:** 10 min · **Cook:** 10 min\n\n### Equipment:\n\n* Two large non-stick or cast-iron frying pans\n* Baking tray lined with baking paper\n* Rubber spatula\n* Fish slice\n\n### Ingredients:\n\n**For the crab cakes (makes 8):**\n\n* 450 g fresh or pasteurised lump crab meat (white and brown mixed is fine), picked over for shell\n* 50 g panko breadcrumbs, plus 40 g for coating\n* 3 tbsp (45 ml) mayonnaise\n* 1 large egg, lightly beaten\n* 1 tbsp (15 ml) Dijon mustard\n* 1 tsp Worcestershire sauce\n* 1 tsp Old Bay seasoning (or 1/2 tsp celery salt and 1/2 tsp paprika)\n* 2 spring onions, finely chopped\n* 1 tbsp (15 ml) lemon juice\n* 1 tbsp finely chopped flat-leaf parsley\n* Salt and black pepper\n* 3 tbsp (45 ml) neutral oil, for frying\n\n**For the quick tartare sauce:**\n\n* 4 tbsp (60 ml) mayonnaise\n* 1 tbsp (15 ml) chopped capers\n* 1 tbsp (15 ml) chopped gherkin\n* 1 tsp lemon juice\n\n**To serve:**\n\n* Lemon wedges\n\n### Instructions:\n\n1. Tip the crab into a sieve and press gently to drain any liquid. Check carefully for any bits of shell and discard them, keeping the lumps as intact as possible.\n2. In a large bowl, whisk the mayonnaise, egg, mustard, Worcestershire sauce, Old Bay, spring onions, lemon juice and parsley together. Add the 50 g panko and stir to combine.\n3. Add the crab and fold gently with a spatula 5–6 times, just until combined. Do not stir, or the lumps will break up. Season with pepper and a small pinch of salt (the Old Bay and crab are already salty).\n4. Shape the mixture into 8 patties, each about 7 cm wide and 2.5 cm thick, using about 85 g each. Roll the edges in the extra panko and place on the lined tray.\n5. Chill in the fridge for 10 minutes to firm up. Meanwhile mix the tartare sauce ingredients together.\n6. Divide the oil between two large frying pans and heat over medium heat for 2 minutes until it shimmers. Cook 4 cakes in each pan so they are not crowded.\n7. Cook for 4–5 minutes on the first side, without moving them, until a deep golden crust forms. Flip carefully with a fish slice and cook the second side for 3–4 minutes, until golden and hot in the middle (about 65°C).\n8. Drain on kitchen paper and serve immediately with tartare sauce and lemon wedges.\n\n### Tips:\n\n* Keep the heat at medium. Too high and the crust burns before the centre is hot.\n* If the mixture feels too wet to shape, add 1 more tbsp panko. Too dry, add a spoonful of mayonnaise.\n* Use only a few strokes to handle the patties, and don't press them flat.\n\n### Make ahead and storage:\n\n* Shape the cakes up to 1 day ahead and keep covered in the fridge. Do not coat the crumb until just before frying if you plan to wait.\n* Cooked cakes keep for 2 days in the fridge. Reheat on a tray at 200°C (180°C fan) for 10 minutes.\n\n### Variations:\n\n* Bake at 220°C (200°C fan) for 15–18 minutes on an oiled tray, turning once, for a lighter version.\n* Serve as sliders in brioche buns with lettuce and tomato.",
    servings: 4,
    slug: "crab-cakes",
    time: 30,
    prepTime: 10,
    cookTime: 10,
    cuisines: [14], // American
    categories: [7, 3], // Appetisers, Dinner
  },
  {
    id: 59,
    title: "Mango Sticky Rice",
    description:
      "A Thai dessert featuring sweet coconut rice with fresh mango slices.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/mango-sticky-rice.webp"),
    content:
      "Khao niao mamuang is Thailand's best-loved dessert: warm, chewy glutinous rice soaked in sweet coconut cream, served with ripe mango and a salty-sweet coconut sauce. Traditionally the rice is soaked for hours. This version uses a hot-water soak so that it steams to tender in 30 minutes. Always use glutinous (sticky) rice, which is not interchangeable with sushi or jasmine rice.\n\n**Prep:** 5 min · **Rest:** 20 min · **Cook:** 15 min\n\n### Equipment:\n\n* Steamer basket (bamboo or metal) with a lid\n* Muslin or baking paper, to line the steamer\n* Small saucepan\n* Heatproof bowl\n\n### Ingredients:\n\n**For the rice:**\n\n* 250 g glutinous (sweet) rice\n* 400 ml boiling water, for soaking\n\n**For the coconut cream:**\n\n* 400 ml tin full-fat coconut milk\n* 70 g caster sugar\n* 3/4 tsp fine salt\n* 1 pandan leaf, tied in a knot (optional)\n\n**For the topping sauce:**\n\n* 100 ml of the sweetened coconut cream (set aside from above)\n* 1 tsp cornflour\n* 1 tbsp (15 ml) cold water\n* Pinch of salt\n\n**To serve:**\n\n* 3 ripe mangoes (about 900 g), peeled and sliced\n* 1 tbsp toasted sesame seeds or crispy mung beans\n\n### Instructions:\n\n1. Rinse the rice in a bowl under cold water 3–4 times, swirling, until the water turns clear. Drain, put in a heatproof bowl and cover with the boiling water. Leave to soak for 10 minutes, then drain well.\n2. Meanwhile, prepare the coconut cream. Heat the coconut milk, sugar, salt and pandan leaf in a saucepan over medium heat for 3–4 minutes, stirring, until the sugar dissolves and the milk just starts to steam. Do not let it boil. Remove from the heat.\n3. Bring 3 cm of water to the boil in a pot that will fit the steamer. Line the steamer basket with damp muslin or baking paper with a few holes, and spread the drained rice evenly on top.\n4. Steam, covered, over a medium boil for 15 minutes, until the rice is tender, translucent and sticky. Taste a grain to check. If still firm, steam 3–5 minutes longer.\n5. Tip the hot rice into a bowl. Pour over about 200 ml of the warm coconut cream (reserve 100 ml for topping) and fold gently with a spatula until combined. Cover and leave for 10 minutes, as the rice absorbs the cream and becomes glossy.\n6. Make the sauce: whisk the cornflour with the cold water. Warm the reserved 100 ml cream in a small pan, whisk in the cornflour mixture with the pinch of salt and simmer for 1–2 minutes, stirring, until it thickens slightly.\n7. Slice the mangoes. Divide the rice among four plates, shaping it into mounds, and arrange the mango alongside.\n8. Spoon over the coconut sauce and sprinkle with sesame seeds. Serve warm or at room temperature.\n\n### Tips:\n\n* Pick mangoes that give slightly when pressed and smell fragrant, such as Ataulfo or Alphonso.\n* Never refrigerate the rice before serving, as it hardens. If it does, steam it for 5 minutes to revive.\n* Salt in the cream makes the dessert taste less one-note.\n\n### Make ahead and storage:\n\n* Best eaten the day it is made. Keep leftover rice covered at room temperature for up to 4 hours, or in the fridge overnight and re-steam or microwave with a splash of coconut milk.\n\n### Variations:\n\n* Colour the rice with a few drops of butterfly pea flower infusion for the blue version.\n* Replace mango with ripe peaches or sliced banana.",
    servings: 4,
    slug: "mango-sticky-rice",
    time: 40,
    prepTime: 5,
    cookTime: 15,
    cuisines: [6], // Thai
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 60,
    title: "BBQ Ribs",
    description: "Tender pork ribs coated in barbecue sauce and slow-cooked.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/bbq-ribs.webp"),
    content:
      "These are oven-baked American barbecue ribs: pork baby back ribs rubbed with sweet, smoky spices, cooked low and slow wrapped in foil until tender, then lacquered with sauce and caramelised under a high heat. They are not as smoky as a pit, but the foil braise gives meat that pulls cleanly from the bone. The rub works best if applied ahead, though this schedule fits inside 3 hours.\n\n**Prep:** 15 min · **Cook:** 150 min · **Rest:** 15 min\n\n### Equipment:\n\n* Large baking tray with a rack (optional)\n* Heavy-duty aluminium foil\n* Basting brush\n* Sharp knife\n\n### Ingredients:\n\n**For the ribs:**\n\n* 2 racks pork baby back ribs (about 1.6 kg total)\n* 1 tbsp (15 ml) neutral oil or yellow mustard, as a binder\n\n**For the rub:**\n\n* 3 tbsp (35 g) dark brown sugar\n* 1 tbsp (8 g) smoked paprika\n* 2 tsp garlic powder\n* 2 tsp onion powder\n* 2 tsp fine salt\n* 1 tsp freshly ground black pepper\n* 1 tsp ground cumin\n* 1/2 tsp cayenne pepper\n\n**For the sauce:**\n\n* 250 ml ketchup\n* 3 tbsp (45 ml) apple cider vinegar\n* 2 tbsp (30 ml) Worcestershire sauce\n* 3 tbsp (45 g) dark brown sugar\n* 1 tbsp (15 ml) black treacle or molasses\n* 1 tsp smoked paprika\n* 1 tsp mustard powder\n* 1/2 tsp garlic powder\n* 1/4 tsp cayenne pepper\n* 1/2 tsp fine salt\n\n### Instructions:\n\n1. Heat the oven to 150°C (130°C fan). Remove the thin membrane from the bone side of each rack: slide a knife under it at one end, grip with kitchen paper and pull it off in one piece. This allows the rub in and prevents chewiness.\n2. Mix all the rub ingredients in a small bowl. Pat the ribs dry, rub with the oil or mustard, then coat all over with the rub, pressing it on.\n3. Lay each rack meat-side up on its own large sheet of double-layered foil. Wrap tightly into sealed parcels and set on a baking tray.\n4. Bake for 2 hours 15 minutes, until the meat has shrunk back from the ends of the bones and a skewer slides through easily. The foil traps steam and tenderises the meat.\n5. While the ribs bake, make the sauce. Combine all the sauce ingredients in a saucepan, bring to a simmer over medium heat and cook for 10 minutes, stirring, until thick and glossy. Taste and adjust the sweetness or vinegar.\n6. Carefully open the foil (beware of steam) and pour off the juices into a jug. Stir 4 tbsp (60 ml) of these juices into the sauce. Raise the oven to 220°C (200°C fan).\n7. Place the racks bone-side down on the tray, unwrapped. Brush generously with sauce and roast for 10 minutes. Brush again and roast for 5–10 minutes more until the sauce is sticky, bubbling and slightly charred at the edges.\n8. Rest the ribs for 15 minutes loosely covered with foil, then slice between the bones with a sharp knife. Serve with any remaining sauce.\n\n### Tips:\n\n* The meat should bend and crack at the surface when you lift a rack from one end with tongs. If it feels firm, bake the ribs in the foil for another 15 minutes.\n* Pork spare ribs are fattier and need an extra 30–45 minutes.\n* Finish on a hot grill for char if you have one.\n\n### Make ahead and storage:\n\n* Rub the ribs up to 24 hours ahead and refrigerate wrapped. The sauce keeps for 2 weeks in the fridge.\n* Cooked ribs keep for 3 days in the fridge. Reheat wrapped in foil at 160°C (140°C fan) for 20 minutes, then brush with fresh sauce.\n\n### To serve:\n\n* With coleslaw, corn on the cob and cornbread, and plenty of napkins.",
    servings: 4,
    slug: "bbq-ribs",
    time: 180,
    prepTime: 15,
    cookTime: 150,
    cuisines: [14], // American
    categories: [3, 22, 33], // Dinner, Pork, Grill and Barbecue
  },
  {
    id: 61,
    title: "Gnocchi",
    description: "Soft Italian dumplings made from potatoes and flour.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/gnocchi.webp"),
    content:
      "Potato gnocchi are small Italian dumplings that should be pillowy rather than heavy. The secret is to keep the potatoes dry, by steaming them off after boiling, and to use as little flour as possible and handle the dough lightly. This recipe finishes them in a sage butter, which crisps the surface for a delicate contrast.\n\n**Prep:** 15 min · **Cook:** 20 min\n\n### Equipment:\n\n* Potato ricer or fine sieve\n* Bench scraper\n* Large pot and large frying pan\n* Slotted spoon\n* Fork or gnocchi board (optional)\n\n### Ingredients:\n\n**For the gnocchi:**\n\n* 800 g floury potatoes (Maris Piper or King Edward)\n* 1 large egg yolk\n* 180 g plain flour, plus extra for dusting (a little more may be needed)\n* 1 tsp fine salt, plus 1 tbsp for the cooking water\n* Pinch of freshly grated nutmeg\n\n**For the sage butter:**\n\n* 80 g unsalted butter\n* 12 sage leaves\n* 1 garlic clove, lightly crushed\n* 40 g Parmesan, finely grated\n* Black pepper\n\n### Instructions:\n\n1. Peel the potatoes and cut into even 4 cm chunks. Put them in a pan, cover with cold salted water, bring to the boil and simmer for 15 minutes, until a knife slides in with no resistance. Fill a large pot with water and bring to the boil for later.\n2. Drain the potatoes and return them to the hot pan for 2 minutes over low heat, shaking, to drive off steam. Press them through a ricer onto a clean work surface and spread out for 1 minute so the remaining steam escapes. Dry potato is the key to light gnocchi.\n3. Sprinkle over the salt and nutmeg, then make a well and add the egg yolk. Sprinkle over most of the flour.\n4. Use a bench scraper to chop and fold the ingredients together, then gently press into a soft dough, handling it for no more than 1 minute. It should be slightly tacky but not sticky. Add the last of the flour only if needed. Overworking makes tough gnocchi.\n5. Divide into 6 pieces. Roll each into a rope about 2 cm thick on a lightly floured surface, then cut into 2 cm pieces. If you like, roll each piece along the tines of a fork to make ridges that hold the sauce.\n6. Test one gnocco: add 1 tbsp salt to the boiling water and drop it in. It should float within 1–2 minutes and hold together. If it falls apart, add 2 tbsp more flour to the dough.\n7. Cook the gnocchi in 2 batches. Drop them in and cook for 2 minutes after they float to the surface, until they feel light and cooked through. Lift out with a slotted spoon.\n8. While the gnocchi cook, melt the butter in a large frying pan over medium heat. Add the sage and garlic and cook for 2–3 minutes until the butter foams and turns hazelnut-brown and the sage crisps. Discard the garlic.\n9. Add the drained gnocchi to the pan and toss for 1–2 minutes, until golden in places. Add the Parmesan and pepper and serve straight away.\n\n### Tips:\n\n* Use floury, starchy potatoes. Waxy varieties give a gluey dough.\n* Work while the potato is still warm, but not hot enough to cook the egg.\n* Keep the water at a gentle boil, not a rolling one, so the gnocchi do not break.\n\n### Make ahead and storage:\n\n* Freeze the cut, uncooked gnocchi in a single layer on a floured tray, then bag them. Cook from frozen, adding 1 minute.\n* Raw gnocchi do not keep well in the fridge, as they turn sticky within 2 hours.\n\n### Variations:\n\n* Serve with tomato sauce, pesto or a gorgonzola cream sauce.\n* Replace 200 g of potato with ricotta for a lighter version.",
    servings: 4,
    slug: "gnocchi",
    time: 35,
    prepTime: 15,
    cookTime: 20,
    cuisines: [1], // Italian
    categories: [21, 32], // Pasta, Dumplings
  },
  {
    id: 62,
    title: "Miso Soup",
    description:
      "A traditional Japanese soup with tofu, seaweed, and miso paste.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/miso-soup.webp"),
    content:
      "Miso soup is the quiet backbone of a Japanese meal: a light dashi stock, soft tofu, wakame and a spoonful of fermented soybean paste. The two rules are to make a proper dashi and never to boil the miso, which destroys its aroma and turns the soup gritty. This version takes 15 minutes from cold water to the table.\n\n**Prep:** 5 min · **Cook:** 10 min\n\n### Equipment:\n\n* Small saucepan\n* Fine sieve or small whisk (for dissolving miso)\n* Ladle\n\n### Ingredients:\n\n* 500 ml water\n* 10 g kombu (about a 10 cm piece), wiped with a damp cloth\n* 8 g katsuobushi (dried bonito flakes), about 1 large handful\n* 1 tbsp (about 3 g) dried wakame\n* 150 g silken or soft tofu, cut into 1.5 cm cubes\n* 2 1/2 tbsp (about 45 g) miso paste (white or red, or a mix), to taste\n* 2 spring onions, thinly sliced\n\n### Instructions:\n\n1. Put the dried wakame in a small bowl with 100 ml cold water. Leave for 5 minutes, until it expands and turns glossy green, then drain. Cut the tofu while you wait.\n2. Put the kombu and 500 ml water in a saucepan. Heat over medium heat for about 5 minutes, until small bubbles form around the edge of the pan and the water is steaming but not boiling (about 80°C). Remove the kombu just before the water boils, as it turns bitter and slimy.\n3. Bring the water to a boil, then remove the pan from the heat, add the bonito flakes and leave to infuse for 2 minutes, until they sink.\n4. Strain through a fine sieve into a clean pan, discarding the flakes. You now have dashi, which should smell savoury and slightly of the sea.\n5. Return the pan to low heat and add the tofu and drained wakame. Simmer very gently for 1–2 minutes, just until heated through.\n6. Put the miso in a ladle or small bowl and lower it into the soup. Stir in a few spoonfuls of the hot dashi to dissolve it into a smooth liquid, then pour it back into the pan. Do this with the heat off or at its lowest.\n7. Heat the soup for 30 seconds more, without letting it boil. Taste, adding more miso if you want it saltier.\n8. Ladle into two bowls and top with the spring onions. Serve immediately.\n\n### Tips:\n\n* White (shiro) miso is milder and sweeter, red (aka) miso is saltier and deeper. A mix is often best.\n* Keep the heat low once the miso goes in, and serve straight away, as the paste settles and the aroma fades with standing.\n* Short on time? Use 1 tsp instant dashi granules dissolved in 500 ml hot water and skip steps 2–4. The flavour is less delicate but good.\n\n### Make ahead and storage:\n\n* Dashi keeps for 3 days in the fridge or 1 month in the freezer. Make the soup from it as needed.\n* Do not store finished miso soup, as the tofu and wakame turn soft and the flavour dulls. Reheat leftovers gently without boiling.\n\n### Variations:\n\n* Add thinly sliced shiitake mushrooms or cubes of daikon, simmered for 5 minutes in the dashi before the tofu.\n* Add a handful of clams or shelled prawns and simmer for 3 minutes until they open or turn pink.",
    servings: 2,
    slug: "miso-soup",
    time: 15,
    prepTime: 5,
    cookTime: 10,
    cuisines: [5], // Japanese
    categories: [8], // Soups
  },
  {
    id: 63,
    title: "Pasta Primavera",
    description: "Pasta tossed with fresh vegetables and a light sauce.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/pasta-primavera.webp"),
    content:
      'Pasta primavera, "spring pasta", is a bright mix of seasonal vegetables tossed with pasta in a light sauce. It is an Italian-American dish, and not a traditional one, but it is a good way to use what is fresh. The vegetables go into the pan in order of cooking time, so each stays crisp-tender and green, and the sauce is built from olive oil, a little cream and the starchy pasta water.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n\n* Large pot\n* Large deep frying pan or wide sauté pan\n* Colander\n* Zester or fine grater\n\n### Ingredients:\n\n* 350 g penne, farfalle or spaghetti\n* 1 tbsp fine salt, for the pasta water\n* 3 tbsp (45 ml) olive oil\n* 1 small leek or 1 shallot (about 100 g), thinly sliced\n* 3 garlic cloves, thinly sliced\n* 200 g asparagus, woody ends snapped off, cut into 4 cm pieces\n* 1 medium courgette (about 200 g), halved lengthways and sliced into half-moons\n* 150 g sugar snap peas or fresh peas, halved\n* 200 g cherry tomatoes, halved\n* 150 ml double cream (or 100 ml cream and 50 ml pasta water)\n* 50 g Parmesan, finely grated, plus extra to serve\n* Zest and juice of 1 lemon\n* 1 small handful basil leaves (about 15 g), torn\n* Salt and black pepper\n* Pinch of chilli flakes (optional)\n\n### Instructions:\n\n1. Bring a large pot of water to the boil and add the salt. Prep all the vegetables before you start cooking, as the pan work is quick.\n2. Cook the pasta for 1 minute less than the packet suggests, usually 9–10 minutes, until al dente. Before draining, scoop out 250 ml of the pasta water.\n3. While the pasta cooks, heat 2 tbsp (30 ml) of the oil in a large frying pan over medium-high heat. Add the leek and cook for 2 minutes until softened. Add the garlic and chilli flakes and stir for 30 seconds until fragrant, not brown.\n4. Add the asparagus and courgette with a pinch of salt. Cook for 3–4 minutes, tossing occasionally, until bright green and starting to colour at the edges but still crisp.\n5. Add the sugar snaps and cherry tomatoes and cook for 2 minutes more, until the tomatoes just begin to burst and release some juice.\n6. Pour in the cream and 100 ml of the pasta water. Simmer for 2 minutes until it thickens slightly and coats the vegetables.\n7. Drain the pasta and tip it straight into the pan. Add the Parmesan, lemon zest and the rest of the olive oil. Toss over medium heat for 1 minute, adding more pasta water as needed, until the sauce becomes silky and clings to the pasta.\n8. Take off the heat, add the lemon juice and basil and season to taste. Serve straight away with extra Parmesan.\n\n### Tips:\n\n* Cut the vegetables to a similar size so that they cook at the same pace.\n* Starchy pasta water is the secret to the sauce. Always save it before draining.\n* Lemon juice goes in last, off the heat, to keep its brightness and to prevent the cream curdling.\n\n### Make ahead and storage:\n\n* Best eaten fresh. Leftovers keep for 1 day in the fridge. Reheat in a pan with a splash of water.\n* Chop the vegetables up to 6 hours ahead and keep them in the fridge.\n\n### Variations:\n\n* For a vegan version, skip the cream and Parmesan, and use 100 ml pasta water plus extra olive oil.\n* Add 300 g cooked chicken or prawns in step 6.\n* Use broccoli, green beans or baby spinach to suit the season.',
    servings: 4,
    slug: "pasta-primavera",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [1], // Italian
    categories: [3, 21], // Dinner, Pasta
  },
  {
    id: 64,
    title: "Shepherd's Pie",
    description: "A hearty casserole with ground meat and mashed potatoes.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/shepherds-pie.webp"),
    content:
      "Shepherd's pie is the British classic of minced lamb in a rich gravy under a blanket of mashed potato (made with beef, it is cottage pie). A good one has a deeply savoury filling, thickened just enough to hold, and a mash that is buttery and fluffy, with a fork-ridged top that crisps and browns in the oven. Both parts can be made ahead.\n\n**Prep:** 15 min · **Cook:** 45 min · **Rest:** 5 min\n\n### Equipment:\n\n* Large deep frying pan or sauté pan\n* Large pan for potatoes\n* Potato ricer or masher\n* Ovenproof dish, about 28 x 20 cm and 6 cm deep\n* Fork\n\n### Ingredients:\n\n**For the topping:**\n\n* 1.2 kg floury potatoes (Maris Piper or King Edward), peeled and cut into 4 cm chunks\n* 60 g unsalted butter\n* 100 ml whole milk, warmed\n* 1 egg yolk\n* 1 tsp fine salt, plus extra for the water\n* Freshly ground black pepper\n* Pinch of freshly grated nutmeg\n\n**For the filling:**\n\n* 1 tbsp (15 ml) olive oil\n* 750 g minced lamb\n* 1 large onion (about 200 g), finely diced\n* 2 medium carrots (about 200 g), finely diced\n* 2 celery sticks (about 100 g), finely diced\n* 3 garlic cloves, crushed\n* 2 tbsp (30 ml) tomato purée\n* 2 tbsp (16 g) plain flour\n* 300 ml lamb or beef stock\n* 2 tbsp (30 ml) Worcestershire sauce\n* 2 thyme sprigs, leaves picked\n* 1 bay leaf\n* 100 g frozen peas\n\n### Instructions:\n\n1. Heat the oven to 220°C (200°C fan). Put the potatoes in a large pan, cover with cold water, add a generous pinch of salt and bring to the boil. Simmer for 15 minutes, until a knife slides in easily.\n2. While the potatoes cook, heat the oil in a large pan over high heat. Brown the lamb in two batches for 4–5 minutes each, breaking it up, until deeply coloured. Drain off most of the fat, keeping about 1 tbsp (15 ml).\n3. Reduce the heat to medium. Add the onion, carrots and celery to the lamb and cook for 5 minutes, until softened. Add the garlic and tomato purée and cook for 1 minute.\n4. Sprinkle in the flour and stir for 1 minute. Add the stock, Worcestershire sauce, thyme and bay leaf. Bring to the boil, then simmer over medium-low heat for 12–15 minutes, stirring occasionally, until the sauce is thick and glossy and clings to the meat. Stir in the peas for the last 2 minutes. Remove the bay leaf and season well.\n5. Drain the potatoes and let them steam dry in the pan for 2 minutes. Mash or rice them until smooth, then beat in the butter, warm milk, egg yolk, salt, pepper and nutmeg until fluffy.\n6. Spoon the filling into the dish. Spread the potato over the top, starting at the edges to seal in the filling, then rough up the surface with a fork in lines.\n7. Bake on the top shelf for 15–20 minutes, until the top is golden brown with crisp ridges and the filling is bubbling at the edges. Rest for 5 minutes, then serve.\n\n### Tips:\n\n* Dry potatoes make fluffy mash, so drain well and let the steam escape.\n* A thick filling prevents the potato sinking. It should not be runny when you assemble.\n* Brown the lamb hard in batches. Crowding steams it and gives a grey result.\n\n### Make ahead and storage:\n\n* Assemble up to 1 day ahead, cool, cover and chill. Add 10–15 minutes to the baking time.\n* Freeze unbaked or baked for up to 3 months. Defrost overnight and bake at 200°C (180°C fan) until bubbling and hot throughout (75°C).\n\n### Variations:\n\n* For cottage pie, use beef mince instead of lamb.\n* Mix grated cheddar into the mash, or sprinkle over the top before baking.\n* Replace half the potato with parsnip or celeriac.",
    servings: 6,
    slug: "shepherds-pie",
    time: 65,
    prepTime: 15,
    cookTime: 45,
    cuisines: [20], // British
    categories: [3, 14, 17], // Dinner, Pies, Lamb
  },
  {
    id: 65,
    title: "Shakshuka",
    description:
      "Poached eggs in a spicy tomato sauce, typically served with bread.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/shakshuka.webp"),
    content:
      "Shakshuka is eggs poached in a spiced tomato and pepper sauce, a staple across North Africa and the Levant that is often eaten for breakfast, brunch or supper. The sauce does the work: it must be cooked down until thick before the eggs go in, or the whites will not set. Serve it in the pan with plenty of bread for mopping.\n\n**Prep:** 10 min · **Cook:** 20 min\n\n### Equipment:\n\n* 26 cm deep frying pan or sauté pan with a lid\n* Wooden spoon\n* Ladle or spoon, for making wells\n\n### Ingredients:\n\n* 2 tbsp (30 ml) olive oil\n* 1 medium onion (about 150 g), finely diced\n* 1 red pepper (about 180 g), deseeded and diced\n* 3 garlic cloves, finely chopped\n* 1 tsp ground cumin\n* 1 tsp sweet paprika\n* 1/2 tsp ground coriander\n* 1/4 tsp chilli flakes, or 1 tsp harissa\n* 1 tbsp (15 ml) tomato purée\n* 400 g tin chopped tomatoes\n* 1/2 tsp caster sugar\n* 3/4 tsp fine salt\n* 4 large eggs\n* 60 g feta, crumbled\n* 1 small handful coriander or flat-leaf parsley (about 10 g), roughly chopped\n* Black pepper\n* Crusty bread or pitta, to serve\n\n### Instructions:\n\n1. Heat the oil in a deep frying pan over medium heat. Add the onion and pepper with a pinch of salt and cook for 7–8 minutes, stirring, until soft and lightly golden.\n2. Add the garlic, cumin, paprika, coriander and chilli flakes and stir for 1 minute, until fragrant. Stir in the tomato purée and cook for 1 minute more.\n3. Pour in the tomatoes, sugar and salt, then fill the empty tin a quarter full with water, swirl and add that too. Bring to a simmer.\n4. Cook uncovered for 8–10 minutes over medium-low heat, stirring occasionally, until the sauce is thick and jammy, with a spoon leaving a clear trail. Taste and adjust the seasoning.\n5. Make 4 wells in the sauce with the back of a spoon. Crack an egg into each, and season the eggs with a pinch of salt and pepper.\n6. Cover with a lid and cook over low heat for 5–6 minutes, until the whites are set and opaque but the yolks are still soft and wobbly. For firmer yolks, give it 2 minutes more. Check at 4 minutes.\n7. Remove from the heat and scatter over the feta and herbs. Bring the pan straight to the table with bread.\n\n### Tips:\n\n* Thick sauce is essential. If it is runny the eggs will drift and take much longer.\n* Break the eggs into a cup first so that you can slide each one into its well without breaking the yolk.\n* Spoon a little sauce over the whites if they are slow to set while the yolk stays runny.\n\n### Make ahead and storage:\n\n* The sauce keeps for 4 days in the fridge or 3 months in the freezer. Reheat in the pan and poach fresh eggs in it.\n* Do not store cooked eggs in the sauce, as they overcook on reheating.\n\n### Variations:\n\n* Add 100 g sliced merguez or chorizo with the onions.\n* Stir in 150 g baby spinach before adding the eggs.\n* Add a pinch of ground cinnamon or a spoonful of preserved lemon for a Moroccan twist.",
    servings: 2,
    slug: "shakshuka",
    time: 30,
    prepTime: 10,
    cookTime: 20,
    cuisines: [12], // Lebanese
    categories: [1, 31], // Breakfast, Vegetarian
  },
  {
    id: 66,
    title: "Churros",
    description: "Crispy fried dough pastries coated in cinnamon sugar.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/churros.webp"),
    content:
      "Churros are crisp, ridged fried pastries from Spain, sold across Latin America and Mexico, rolled in cinnamon sugar and dunked in thick chocolate. The dough is a simple choux-style paste of flour, water and butter, beaten with egg and piped through a star nozzle, so the ridges fry up extra crunchy. Keeping the oil at a steady temperature gives a golden crust and a soft, cooked-through centre.\n\n**Prep:** 10 min · **Cook:** 20 min\n\n### Equipment:\n\n* Large piping bag with a large open star nozzle (about 1 cm)\n* Deep, heavy pan or deep fat fryer\n* Kitchen thermometer\n* Slotted spoon\n* Kitchen scissors\n* Baking tray lined with kitchen paper\n\n### Ingredients:\n\n**For the churros:**\n\n* 250 ml water\n* 2 tbsp (25 g) caster sugar\n* 1/4 tsp fine salt\n* 2 tbsp (30 ml) neutral oil or 30 g unsalted butter\n* 130 g plain flour\n* 1 large egg\n* 1 tsp vanilla extract\n* About 1 litre neutral oil (sunflower or vegetable), for frying\n\n**For the coating:**\n\n* 100 g caster sugar\n* 2 tsp ground cinnamon\n\n**For the chocolate sauce:**\n\n* 150 g dark chocolate (about 70%), chopped\n* 150 ml double cream\n* 1 tbsp (15 ml) caster sugar\n\n### Instructions:\n\n1. Mix the coating sugar and cinnamon in a shallow dish. Fit the piping bag with the star nozzle and place it in a tall glass to hold it open.\n2. Make the sauce: heat the cream and sugar in a small pan until just steaming. Pour over the chocolate in a bowl, leave for 1 minute and stir until smooth and glossy. Keep warm.\n3. Put the water, sugar, salt and oil or butter in a saucepan and bring to a rolling boil over medium-high heat. Remove from the heat, tip in all the flour at once and beat vigorously with a wooden spoon for 1 minute until a smooth ball forms.\n4. Leave the dough to cool for 3 minutes. Beat in the egg and vanilla until you have a thick, glossy, smooth dough that pipes easily. Spoon it into the piping bag.\n5. Heat the oil to 180°C in a deep pan, filling it no more than halfway. Test by dropping in a small piece of dough, which should sizzle at once and float up.\n6. Pipe 12 cm lengths of dough straight into the hot oil, cutting each with scissors. Fry 4–5 at a time, so that the oil temperature does not drop.\n7. Fry for 3–4 minutes, turning occasionally, until deep golden brown and crisp all over. Lift out with a slotted spoon and drain briefly on kitchen paper.\n8. Roll the hot churros in the cinnamon sugar straight away, so it sticks. Repeat with the rest of the dough, checking the oil stays near 180°C.\n9. Serve warm with the chocolate sauce for dipping.\n\n### Tips:\n\n* Oil that is too cool makes greasy churros, and oil that is too hot browns them before the inside cooks. Keep to 175–185°C.\n* Pipe over the oil carefully, away from your body, as the oil will spit.\n* Pipe a test churro and check the centre is fully cooked and not doughy. If it is, lower the heat and fry a little longer.\n\n### Make ahead and storage:\n\n* Eat within 30 minutes of frying for the best crunch.\n* The raw piped dough can be frozen on a tray, then fried from frozen for 5–6 minutes.\n* Leftover churros keep for 1 day in an airtight container. Crisp them in a 180°C (160°C fan) oven for 5 minutes.\n\n### Variations:\n\n* Fill with dulce de leche by piping it into cooled churros with a small nozzle.\n* Replace the chocolate sauce with warm caramel.",
    servings: 4,
    slug: "churros",
    time: 30,
    prepTime: 10,
    cookTime: 20,
    cuisines: [3], // Mexican
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 67,
    title: "Spicy Tuna Roll",
    description: "Sushi roll made with spicy tuna, avocado, and cucumber.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/spicy-tuna-roll.webp"),
    content:
      "The spicy tuna roll is a sushi bar staple, made with finely chopped raw tuna folded through a creamy, chilli-hot mayonnaise and rolled with cool cucumber and avocado. Because the tuna is eaten raw, buy sashimi-grade fish from a trusted fishmonger and keep it cold until the last minute. A well-seasoned, body-temperature rice and a very sharp knife make the difference between a good roll and a messy one.\n\n**Prep:** 20 min · **Cook:** 15 min · **Rest:** 10 min\n\n### Equipment:\n\n* Bamboo sushi mat (makisu) and plastic wrap\n* Medium pan with a tight lid\n* Very sharp long knife\n* Wide wooden or glass bowl and rice paddle\n\n### Ingredients:\n\n**For the sushi rice:**\n\n* 150 g sushi rice\n* 190 ml water, plus water for rinsing\n* 2 tbsp (30 ml) rice vinegar\n* 2 tsp caster sugar\n* 1/2 tsp fine salt\n\n**For the spicy tuna:**\n\n* 200 g sashimi-grade tuna (such as yellowfin), very cold\n* 2 tbsp (30 ml) Japanese mayonnaise\n* 1 tbsp (15 ml) sriracha, or to taste\n* 1 tsp toasted sesame oil\n* 1 spring onion, finely chopped\n* Pinch of salt\n\n**For the rolls:**\n\n* 2 sheets nori\n* 1/2 cucumber (about 100 g), deseeded and cut into thin batons\n* 1 ripe avocado (about 150 g), sliced\n* 1 tsp toasted sesame seeds\n\n**To serve:**\n\n* 2 tbsp (30 ml) soy sauce\n* 1 tbsp pickled ginger\n* 1 tsp wasabi paste\n\n### Instructions:\n\n1. Rinse the rice in cold water for 2 minutes, swirling, until it runs almost clear. Drain and put in a pan with 190 ml water. Bring to the boil over high heat, then cover, reduce to the lowest heat and cook for 12 minutes without lifting the lid. Remove from the heat and steam, covered, for 10 minutes.\n2. Meanwhile, warm the vinegar, sugar and salt together until dissolved. Tip the steamed rice into a wide bowl and fold in the vinegar mixture with a cutting motion, fanning the rice, for 3–4 minutes until glossy and at body temperature.\n3. Chill the tuna until you need it. With a very sharp knife, cut it into 5 mm cubes and then chop lightly, so that it has some texture and is not paste.\n4. Fold the tuna with the mayonnaise, sriracha, sesame oil, spring onion and salt. Taste and adjust the heat. Keep chilled until rolling.\n5. Cover a bamboo mat with plastic wrap. Lay a nori sheet on it, shiny side down, and wet your hands in water with a splash of vinegar. Spread about 150 g rice over the nori, leaving a 2 cm strip bare at the far edge.\n6. Lay the cucumber and avocado in a line along the bottom third, and spoon half the spicy tuna along it. Roll up tightly, lifting the mat over the filling and pressing firmly, then pulling the mat away as you go. Seal at the bare strip.\n7. Squeeze the roll gently with the mat to even it out. Repeat with the second sheet.\n8. Wet the knife and cut each roll into 8 pieces, wiping the blade between cuts. Sprinkle with sesame seeds and serve with soy sauce, pickled ginger and wasabi.\n\n### Tips:\n\n* A wet knife prevents rice sticking. Cut with a long, gentle sawing motion rather than pressing down.\n* Use a thin layer of rice. Too much makes a heavy roll that falls apart.\n* Mix the tuna with the sauce only just before rolling, as the salt and acidity affect the texture.\n\n### Make ahead and storage:\n\n* Make the spicy sauce up to 3 days ahead. Mix with the tuna on the day.\n* Eat the rolls within 1 hour. Raw fish should not be kept at room temperature, and sushi rice hardens in the fridge. Eat any leftovers the same day and keep chilled.\n\n### Variations:\n\n* Roll inside-out (rice outside) by coating the rice with sesame seeds or tobiko and flipping before filling.\n* Use cooked crab or salmon in place of tuna if you do not eat raw fish.",
    servings: 2,
    slug: "spicy-tuna-roll",
    time: 45,
    prepTime: 20,
    cookTime: 15,
    cuisines: [5], // Japanese
    categories: [3], // Dinner
  },
  {
    id: 68,
    title: "Stuffed Zucchini",
    description:
      "Zucchini filled with a mixture of ground meat, rice, and spices.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/stuffed-zucchini.webp"),
    content:
      "Kousa mahshi is the Levantine way with courgettes: small, pale squash hollowed out and stuffed with spiced lamb and rice, then simmered in a tangy tomato sauce. The key is to fill them only two-thirds full, since the rice swells as it cooks. Pale Lebanese courgettes are ideal, but any small, firm courgettes work.\n\n**Prep:** 20 min · **Cook:** 25 min\n\n### Equipment:\n\n* Courgette corer (ma'dahra) or a small apple corer with a long teaspoon\n* Wide lidded pan or casserole (about 28 cm), big enough to hold the courgettes in 1–2 layers\n* Heatproof plate, to weigh the courgettes down\n\n### Ingredients:\n\n**For the courgettes:**\n\n* 12 small courgettes (about 100 g each, 12–14 cm long)\n\n**For the filling:**\n\n* 300 g minced lamb or beef\n* 100 g short-grain rice (such as Egyptian or pudding rice), rinsed\n* 1 small onion (about 100 g), grated\n* 1 tbsp (15 ml) tomato purée\n* 1 tsp ground allspice (baharat)\n* 1/2 tsp ground cinnamon\n* 1 tsp fine salt\n* 1/2 tsp black pepper\n* 2 tbsp (30 ml) olive oil\n* 1 small handful flat-leaf parsley (about 10 g), finely chopped\n\n**For the sauce:**\n\n* 1 tbsp (15 ml) olive oil\n* 3 garlic cloves, sliced\n* 400 g tin chopped tomatoes\n* 1 tbsp (15 ml) tomato purée\n* 350 ml hot water\n* 2 tbsp (30 ml) lemon juice\n* 1 tbsp (15 ml) dried mint\n* 3/4 tsp fine salt\n\n### Instructions:\n\n1. Cut the stalk end off each courgette and trim a thin slice from the tip so it stands flat. Hollow each one with the corer, twisting gently and leaving a wall about 5 mm thick, without piercing the base. Keep the flesh to chop into the sauce, if you like.\n2. Mix the filling ingredients thoroughly in a bowl, using your hands, until evenly combined.\n3. Spoon the filling into each courgette until it is about two-thirds full, pressing it down lightly. The rice needs room to expand, and overfilled courgettes split.\n4. Heat the oil for the sauce in the wide pan over medium heat, and cook the garlic for 30 seconds, until fragrant. Add the tomatoes, tomato purée, hot water, lemon juice, dried mint and salt. Bring to a simmer.\n5. Lay the stuffed courgettes snugly in the sauce, in one layer if possible (or two, with the second laid crosswise). Place a plate on top to hold them down.\n6. Bring back to a gentle simmer, cover and cook for 25 minutes over low heat, until the courgettes are tender when pierced with a knife, the rice is cooked and the sauce is slightly reduced. Check halfway and add a splash of hot water if the pan looks dry.\n7. Remove from the heat and let stand for 5 minutes, covered. Taste the sauce and adjust the lemon or salt.\n8. Serve the courgettes with the sauce spooned over, and a sprinkle of parsley.\n\n### Tips:\n\n* Choose courgettes of equal size, so that they all cook at the same speed.\n* Do not use long-grain rice if possible, as it stays firm. If you do, par-boil for 3 minutes first.\n* Lamb works best for flavour. Use a little extra salt if using beef.\n\n### Make ahead and storage:\n\n* Stuff the courgettes up to 6 hours ahead and keep them covered in the fridge.\n* Cooked courgettes keep for 3 days in the fridge, and the flavour improves. Reheat gently in the sauce.\n* Freeze for up to 2 months.\n\n### Variations:\n\n* Use the same filling for vine leaves, aubergines or peppers.\n* For a vegetarian version, replace the meat with 150 g chickpeas, extra rice and chopped herbs.",
    servings: 4,
    slug: "stuffed-zucchini",
    time: 45,
    prepTime: 20,
    cookTime: 25,
    cuisines: [12], // Lebanese
    categories: [3, 10], // Dinner, Sides
  },
  {
    id: 69,
    title: "Ceviche",
    description:
      "A refreshing dish made from raw fish marinated in citrus juices.",
    difficulty: "easy",
    budget: "pricey",
    image: seedImage("recipes/ceviche.webp"),
    content:
      'Ceviche is Peru\'s national dish: raw white fish cut into cubes and "cooked" for minutes in a sharp marinade called leche de tigre, then eaten at once with sweet potato and corn. The fish must be spanking fresh, the lime juice squeezed at the last moment, and the marinating short, because over-curing turns the fish chalky. Serve it cold, almost straight from the bowl.\n\n**Prep:** 10 min · **Rest:** 10 min\n\n### Equipment:\n\n* Non-metallic bowl (glass or ceramic)\n* Sharp knife\n* Citrus juicer\n* Fine sieve\n\n### Ingredients:\n\n**For the ceviche:**\n\n* 600 g very fresh skinless, boneless white fish fillets (sea bass, bream or halibut), cut into 2 cm cubes\n* 1 tsp fine salt\n* 1/2 red onion (about 80 g), very thinly sliced\n* 1–2 aji limo or habanero chillies, or 1 red chilli, deseeded and finely chopped\n* 150 ml fresh lime juice (from about 6–7 limes)\n* 1 garlic clove, finely grated\n* 1 cm piece fresh ginger (about 5 g), finely grated\n* 1 small handful coriander (about 15 g), finely chopped\n* Freshly ground black pepper\n\n**To serve:**\n\n* 1 large sweet potato (about 300 g), boiled and sliced\n* 1 corn on the cob, boiled and cut into rounds, or 100 g toasted corn kernels (cancha)\n* Lettuce leaves, to serve\n\n### Instructions:\n\n1. Soak the sliced onion in a bowl of iced water for 5 minutes to take away the harsh edge, then drain and pat dry. Chill the serving bowls.\n2. Keep the fish in the fridge until the last moment. Check for bones with your fingertips, then cut into even 2 cm cubes so that they cure at the same rate.\n3. Put the fish in a bowl and sprinkle over the salt. Stir gently and leave for 1 minute.\n4. Squeeze the lime juice, straining out the pips. Do not squeeze with force, because pith makes the juice bitter.\n5. Add the garlic, ginger, chilli and black pepper to the fish, then pour over the lime juice. It should just cover the fish. Stir gently once.\n6. Leave for 8–10 minutes, stirring once halfway. The fish is ready when the outsides turn opaque white but the centre is still just translucent and silky.\n7. Fold in the drained onion and most of the coriander. Taste the leche de tigre and add salt or lime if needed. It should be sour, salty and fiery.\n8. Serve immediately, spooned into chilled bowls over lettuce leaves with the sweet potato and corn alongside. Spoon the marinade over, and sprinkle with the remaining coriander.\n\n### Tips:\n\n* Buy the fish from a fishmonger and tell them you will eat it raw. Frozen fish (frozen at -20°C for at least 7 days) is safer if you are not certain of the source.\n* Squeeze lime juice just before use, as it loses brightness within an hour.\n* Do not leave the fish in the juice for longer than 15 minutes.\n\n### Make ahead and storage:\n\n* Prepare the onion, chilli, sweet potato and corn up to 4 hours ahead. Cut the fish and mix just before serving.\n* Do not store leftovers, as raw fish in acid goes mushy. Eat within 1 hour.\n\n### Variations:\n\n* Replace half the fish with raw scallops or cooked octopus.\n* Add 2 tbsp (30 ml) of mango or passion fruit pulp to the leche de tigre.\n* Drink the leftover marinade as a shot, as the Peruvians do.',
    servings: 4,
    slug: "ceviche",
    time: 20,
    prepTime: 10,
    cookTime: 0,
    cuisines: [24], // Peruvian
    categories: [7, 19], // Appetisers, Seafood
  },
  {
    id: 70,
    title: "Borscht",
    description: "A vibrant beet soup, popular in Eastern European cuisine.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/borscht.webp"),
    content:
      "Borscht is the vivid beetroot soup of Ukraine and Russia, sweet, sour and earthy at once. This is a beef-stock version with cabbage, potato and carrot, finished with vinegar to fix its ruby colour and a spoonful of soured cream. Grating the beetroot makes it cook in minutes rather than the usual hour, which keeps the soup fresh and bright.\n\n**Prep:** 15 min · **Cook:** 30 min · **Rest:** 5 min\n\n### Equipment:\n\n* Large heavy pot with a lid\n* Box grater (wear gloves to avoid stained hands)\n* Ladle\n\n### Ingredients:\n\n* 2 tbsp (30 ml) sunflower or olive oil\n* 1 large onion (about 200 g), finely chopped\n* 2 medium carrots (about 200 g), coarsely grated\n* 500 g raw beetroot (about 4 medium), peeled and coarsely grated\n* 2 tbsp (30 ml) tomato purée\n* 1.2 litres beef or vegetable stock, hot\n* 2 medium potatoes (about 300 g), peeled and diced into 1.5 cm cubes\n* 250 g white cabbage, finely shredded\n* 3 garlic cloves, crushed\n* 2 bay leaves\n* 2 tbsp (30 ml) red wine vinegar or lemon juice\n* 1 tsp sugar\n* 1 tsp fine salt\n* Freshly ground black pepper\n\n**To serve:**\n\n* 120 g soured cream or Greek yoghurt\n* 1 small bunch dill (about 15 g), chopped\n* Rye bread\n\n### Instructions:\n\n1. Heat the oil in a large pot over medium heat. Add the onion and cook for 4 minutes, stirring, until soft and translucent.\n2. Add the carrots and cook for 3 minutes. Stir in the grated beetroot and tomato purée and cook for 5 minutes, stirring often, until the beetroot begins to soften and the colour deepens.\n3. Pour in the hot stock, add the bay leaves and bring to the boil. Reduce the heat and add the potatoes. Simmer for 8 minutes, until the potatoes are starting to soften.\n4. Add the cabbage and simmer for 6–8 minutes, until both the potato and cabbage are tender. The soup should be a rich, bright crimson.\n5. Stir in the garlic, vinegar, sugar and salt, and take the pot off the heat. The acid keeps the beets red. Without it the colour fades to brown.\n6. Remove the bay leaves, then taste and adjust. It should be well balanced between sweet, sour and salty, so add a little more vinegar or sugar as needed. Season with pepper.\n7. Cover and leave to stand for 5 minutes, so the flavours settle.\n8. Ladle into bowls, add a spoonful of soured cream to each and sprinkle with dill. Serve with rye bread.\n\n### Tips:\n\n* Wear gloves when peeling and grating beetroot, since it stains skin and worktops. Rub lemon juice on stained hands.\n* Add the vinegar off the heat and in small amounts, to taste.\n* For a smoother soup, blend half and stir it back in.\n\n### Make ahead and storage:\n\n* The soup improves after a night in the fridge. Keep for up to 4 days.\n* Freeze (without the soured cream) for up to 3 months. Reheat gently until piping hot.\n\n### Variations:\n\n* Add 300 g cooked beef brisket or smoked sausage, cut into pieces, in step 4.\n* Add a 400 g tin of drained kidney beans for a vegetarian main course.\n* Serve cold in summer, thinned with kefir.",
    servings: 4,
    slug: "borscht",
    time: 50,
    prepTime: 15,
    cookTime: 30,
    cuisines: [16], // Russian
    categories: [8], // Soups
  },
  {
    id: 71,
    title: "Samosas",
    description: "Fried or baked pastry filled with spiced potatoes and peas.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/samosas.webp"),
    content:
      "Samosas are triangular pastries filled with spiced potato and peas, a staple of Indian street food. The crisp, blistered crust comes from a stiff dough enriched with oil and fried slowly in moderately hot oil, not fiercely hot. The filling should be dry and well seasoned, with plenty of cumin, coriander and amchur (dried mango powder) for tang.\n\n**Prep:** 30 min · **Rest:** 15 min · **Cook:** 40 min\n\n### Equipment:\n\n* Large deep pan or deep fat fryer\n* Kitchen thermometer\n* Rolling pin\n* Slotted spoon\n* Baking tray lined with kitchen paper\n\n### Ingredients:\n\n**For the dough:**\n\n* 250 g plain flour, plus extra for dusting\n* 1/2 tsp ajwain (carom) seeds or cumin seeds\n* 1/2 tsp fine salt\n* 4 tbsp (60 ml) neutral oil\n* 100–110 ml cold water\n\n**For the filling:**\n\n* 600 g floury potatoes, peeled and cut into 2 cm cubes\n* 2 tbsp (30 ml) neutral oil\n* 1 tsp cumin seeds\n* 1 small onion (about 100 g), finely chopped\n* 2 cm piece fresh ginger (about 10 g), finely grated\n* 1 green chilli, finely chopped\n* 1 tsp ground coriander\n* 1 tsp garam masala\n* 1/2 tsp ground turmeric\n* 1/2 tsp chilli powder\n* 1 tsp amchur (or 1 tbsp / 15 ml lemon juice)\n* 100 g frozen peas\n* 1 tsp fine salt\n* 2 tbsp chopped coriander\n\n**To fry and serve:**\n\n* About 1 litre neutral oil, for frying\n* 1 tbsp plain flour mixed with 2 tbsp water, as glue\n* Mint or tamarind chutney\n\n### Instructions:\n\n1. Mix the flour, seeds and salt in a bowl. Rub in the oil with your fingertips until the mixture resembles breadcrumbs and holds when squeezed. Add 100 ml water and knead for 3 minutes to a stiff, smooth dough, adding the extra water only if needed. Cover and rest for 15 minutes.\n2. Meanwhile, boil the potatoes in salted water for 10–12 minutes, until just tender. Drain well and leave to steam dry for 2 minutes. Break them roughly with a fork, leaving some lumps.\n3. Heat the 2 tbsp (30 ml) oil in a frying pan over medium heat. Add the cumin seeds and sizzle for 20 seconds. Add the onion and cook for 4 minutes until soft. Stir in the ginger, chilli and ground spices and cook for 1 minute.\n4. Add the potatoes, peas, amchur and salt and cook for 3 minutes, stirring, until the peas are hot. Stir in the coriander and cool completely, as warm filling softens the pastry.\n5. Divide the dough into 6 balls. Roll each into a 20 cm circle, then cut in half to make 2 semicircles (12 in total).\n6. Brush the straight edge of a semicircle with flour paste. Fold the corners together to form a cone, overlapping the edges by 1 cm and pressing to seal. Fill with about 2 tbsp of filling, brush the open rim with paste and pinch firmly shut. Repeat.\n7. Heat the oil to 150–160°C in a deep pan, so that a pinch of dough sinks and then rises slowly. Fry the samosas in batches of 6 for 8–10 minutes, turning occasionally, until the pastry is deep golden and blistered. Low heat cooks the pastry through, and the bubbles on the surface are a good sign.\n8. Drain on kitchen paper and serve hot with chutney.\n\n### Tips:\n\n* A stiff dough gives a crisp, flaky crust. If it is soft, the samosas turn out greasy.\n* Do not overfill, or the seams will burst in the oil.\n* If the samosas brown too fast, the oil is too hot and the pastry stays raw inside.\n\n### Make ahead and storage:\n\n* Freeze shaped, uncooked samosas on a tray, then bag. Fry from frozen at 150°C for 12 minutes.\n* Cooked samosas keep for 2 days in the fridge. Reheat at 180°C (160°C fan) for 10 minutes.\n\n### Variations:\n\n* Bake at 200°C (180°C fan) for 25 minutes, brushed with oil and turned halfway, for a lighter version.\n* Replace the potato with 400 g spiced minced lamb.",
    servings: 6,
    slug: "samosas",
    time: 85,
    prepTime: 30,
    cookTime: 40,
    cuisines: [4], // Indian
    categories: [7, 31, 32], // Appetisers, Vegetarian, Dumplings
  },
  {
    id: 72,
    title: "Tandoori Chicken",
    description: "Indian-style marinated chicken cooked in a tandoor oven.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/tandoori-chicken.webp"),
    content:
      "Tandoori chicken takes its name from the clay tandoor in which it is traditionally cooked at extreme heat. At home, you can get close with a very hot oven and a well-built marinade: yoghurt to tenderise, lemon and spices for flavour, and Kashmiri chilli for colour. Deep cuts in the meat let the marinade reach the bone, which matters when you only have 15 minutes. The charred, blistered edges are the signature.\n\n**Prep:** 10 min · **Rest:** 15 min · **Cook:** 30 min\n\n### Equipment:\n\n* Large baking tray with a wire rack\n* Foil\n* Meat thermometer\n* Basting brush\n\n### Ingredients:\n\n**For the chicken:**\n\n* 8 bone-in, skinless chicken pieces (4 drumsticks and 4 thighs, about 1.2 kg total)\n* 2 tbsp (30 ml) lemon juice\n* 1 tsp fine salt\n\n**For the marinade:**\n\n* 200 g full-fat Greek yoghurt\n* 4 garlic cloves, finely grated\n* 4 cm piece fresh ginger (about 20 g), finely grated\n* 2 tbsp (30 ml) Kashmiri chilli powder (or 1 tbsp paprika and 1/2 tsp cayenne)\n* 1 tbsp ground coriander\n* 2 tsp ground cumin\n* 2 tsp garam masala\n* 1 tsp ground turmeric\n* 1 tsp dried fenugreek leaves (kasuri methi), crushed\n* 2 tbsp (30 ml) mustard oil or neutral oil\n* 1 tsp fine salt\n\n**To finish and serve:**\n\n* 1 tbsp (15 g) melted butter or ghee\n* 1 red onion, thinly sliced into rings\n* 2 lemons, cut into wedges\n* Chopped coriander and mint chutney\n\n### Instructions:\n\n1. Heat the oven to 240°C (220°C fan), or as hot as it goes, and place a rack in the upper third. Line a baking tray with foil and set a wire rack on it.\n2. Cut 3 deep slashes, down to the bone, into each chicken piece. Rub with the lemon juice and 1 tsp salt, pressing it into the cuts, and set aside while you make the marinade.\n3. Mix all the marinade ingredients in a large bowl until smooth and bright red-orange.\n4. Add the chicken and turn to coat, working the marinade into every cut. Let it stand for 15 minutes at room temperature. (For better flavour, marinate for up to 24 hours in the fridge, and take out 30 minutes before roasting.)\n5. Shake off any excess marinade and arrange the chicken on the rack, spaced apart so the hot air circulates.\n6. Roast for 15 minutes, then turn the pieces over and roast for 12–15 minutes more, until the thickest part reaches 75°C, the juices run clear and the edges are charred in places.\n7. Brush with the melted butter and, if the surface is pale, finish for 2–3 minutes under a hot grill until blistered and spotty.\n8. Rest for 5 minutes, then serve on the sliced onion with lemon wedges, coriander and chutney.\n\n### Tips:\n\n* Use thick Greek yoghurt. Thin yoghurt slides off and steams instead of charring.\n* A rack lets heat reach all sides. Without one, turn the pieces once more.\n* Skin-on pieces are not traditional, as the marinade needs to penetrate the meat.\n\n### Make ahead and storage:\n\n* The chicken can marinate for up to 24 hours in the fridge, which gives the best result.\n* Leftovers keep for 3 days in the fridge. Reheat at 200°C (180°C fan) for 10 minutes, or shred into wraps.\n\n### To serve:\n\n* With basmati rice, naan, a cucumber raita and a kachumber salad.\n\n### Variations:\n\n* Use 800 g boneless thigh pieces threaded onto skewers for chicken tikka (cook for 15 minutes).\n* Swap the chicken for paneer or cauliflower florets.",
    servings: 4,
    slug: "tandoori-chicken",
    time: 55,
    prepTime: 10,
    cookTime: 30,
    cuisines: [4], // Indian
    categories: [3, 18, 33], // Dinner, Chicken, Grill and Barbecue
  },
  {
    id: 73,
    title: "Paella",
    description: "A traditional Spanish rice dish with seafood and saffron.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/paella.webp"),
    content:
      "Paella is Valencia's famous rice dish, cooked in a wide, shallow pan so the rice sits in a thin layer and cooks evenly. This seafood version starts from a sofrito of tomato and pepper, builds flavour with saffron and smoked paprika and ends with the crisp, caramelised base called socarrat. The golden rules: use bomba rice, do not stir after adding the stock, and let the pan rest at the end.\n\n**Prep:** 15 min · **Cook:** 35 min · **Rest:** 10 min\n\n### Equipment:\n\n* 40 cm paella pan (or the widest, shallowest frying pan you have)\n* Large saucepan for the stock\n* Grater, for the tomatoes\n* Foil or clean tea towel, for resting\n\n### Ingredients:\n\n**For the paella:**\n\n* 1.2 litres fish or chicken stock\n* 1 generous pinch of saffron threads (about 0.5 g)\n* 4 tbsp (60 ml) olive oil\n* 250 g squid, cleaned and cut into rings\n* 12 raw large prawns, shell-on\n* 1 red pepper (about 180 g), cut into strips\n* 1 medium onion (about 150 g), finely chopped\n* 4 garlic cloves, finely chopped\n* 2 ripe tomatoes (about 250 g), halved and grated, skins discarded\n* 2 tsp smoked paprika\n* 400 g bomba or other short-grain Spanish rice\n* 125 ml dry white wine\n* 500 g mussels, scrubbed and debearded\n* 100 g frozen peas\n* 1 1/2 tsp fine salt, to taste\n* 1 lemon, cut into wedges\n* 1 small handful flat-leaf parsley (about 10 g), chopped\n\n### Instructions:\n\n1. Heat the stock in a saucepan until simmering. Crumble in the saffron and keep it hot over the lowest heat. Discard any mussels that stay open after tapping.\n2. Heat the oil in the paella pan over medium-high heat. Sear the prawns for 1 minute per side until just pink, then remove to a plate. Add the squid and cook for 2 minutes until opaque, then remove.\n3. Reduce the heat to medium. Cook the pepper strips for 4 minutes until softened and blistered, then push them to the side. Add the onion and cook for 4 minutes until soft. Add the garlic for 30 seconds.\n4. Stir in the grated tomato and paprika and cook for 5 minutes, stirring, until the mixture is dark, thick and jammy, and the oil separates. This sofrito is the flavour base.\n5. Add the rice and stir for 1 minute to coat in the sofrito. Pour in the wine and let it bubble for 1 minute. Add the hot stock and salt, and stir once to spread the rice evenly. From here, do not stir again.\n6. Bring to a boil over high heat, then simmer over medium heat for 10 minutes, turning the pan occasionally if it cooks unevenly over the burner. Nestle in the mussels and prawns and scatter the squid and peas on top.\n7. Cook for 8 minutes more, until the rice is almost tender and the liquid is nearly gone. The mussels should open.\n8. Turn the heat to high for 1–2 minutes, listening for a gentle crackle and smelling a toasty aroma, which indicates the socarrat is forming on the base. Don't let it burn.\n9. Remove from the heat, cover with foil or a clean tea towel and rest for 10 minutes. Discard any unopened mussels. Garnish with parsley and lemon and serve from the pan.\n\n### Tips:\n\n* Do not use risotto rice. Bomba absorbs three times its volume and stays firm.\n* A thin layer of rice, about 1.5 cm deep, is essential for even cooking.\n* If the rice is not tender when the stock is gone, add 100 ml hot stock and cook for 3 minutes more.\n\n### Make ahead and storage:\n\n* The stock and sofrito can be made 1 day ahead. Cook the rice on the day.\n* Eat soon after cooking. Leftover paella keeps for 1 day in the fridge, and must be reheated until piping hot.\n\n### Variations:\n\n* For paella mixta, add 400 g chicken thigh pieces, browned before the prawns.\n* Use fresh clams or langoustines in place of the mussels.",
    servings: 6,
    slug: "paella",
    time: 60,
    prepTime: 15,
    cookTime: 35,
    cuisines: [8], // Spanish
    categories: [3, 20, 19], // Dinner, Rice, Seafood
  },
  {
    id: 74,
    title: "Eggplant Parmesan",
    description:
      "Layers of breaded eggplant, marinara sauce, and melted cheese.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/eggplant-parmesan.webp"),
    content:
      "Melanzane alla parmigiana is a southern Italian bake of aubergine layered with tomato sauce, basil and cheese. Here the slices are breaded and baked rather than fried, which keeps the dish light, and the crumb stays crisp at the edges even under the sauce. A quick fresh tomato sauce cooks while the aubergine bakes, so everything finishes together.\n\n**Prep:** 15 min · **Cook:** 45 min · **Rest:** 10 min\n\n### Equipment:\n\n* 2 large baking trays lined with baking paper\n* Baking dish about 28 x 20 cm\n* 3 shallow bowls, for the breading station\n* Medium saucepan\n* Wire rack\n\n### Ingredients:\n\n**For the aubergines:**\n\n* 3 large aubergines (about 1 kg total), cut into 1 cm rounds\n* 1 tsp fine salt\n* 100 g plain flour\n* 3 large eggs, beaten\n* 150 g panko or fine dried breadcrumbs\n* 50 g Parmesan, finely grated\n* 1/2 tsp dried oregano\n* 4 tbsp (60 ml) olive oil\n\n**For the tomato sauce:**\n\n* 2 tbsp (30 ml) olive oil\n* 4 garlic cloves, thinly sliced\n* 2 x 400 g tins chopped tomatoes\n* 1/2 tsp sugar\n* 3/4 tsp fine salt\n* 1 small handful basil leaves (about 15 g), torn\n\n**For the layers:**\n\n* 250 g mozzarella (low-moisture or well-drained fresh), grated or thinly sliced\n* 50 g Parmesan, finely grated\n* A few basil leaves, to finish\n\n### Instructions:\n\n1. Heat the oven to 230°C (210°C fan) with two trays inside. Slice the aubergines into 1 cm rounds, salt both sides lightly and lay on kitchen paper for 5 minutes while you set up the breading station. Pat dry.\n2. Set up three bowls: flour in the first, beaten eggs in the second, and the panko mixed with Parmesan and oregano in the third. Dip each slice in flour, then egg, then press firmly into the crumbs.\n3. Remove the hot trays and drizzle each with 2 tbsp (30 ml) oil. Place the breaded slices in a single layer and bake for 12 minutes. Turn and bake for 8–10 minutes more, until deep golden and tender when pierced. Reduce the oven to 200°C (180°C fan).\n4. Meanwhile, make the sauce. Warm the oil in a saucepan over medium heat and cook the garlic for 1 minute until fragrant but not brown. Add the tomatoes, sugar and salt and simmer for 15 minutes over medium-low heat, until thickened. Stir in the basil.\n5. Spread 4 tbsp of sauce over the base of the baking dish. Cover with a single layer of aubergine, slightly overlapping, then a third of the remaining sauce, a third of the mozzarella and a sprinkle of Parmesan.\n6. Repeat with two more layers, finishing with sauce, mozzarella and Parmesan on top. Leave the top slices peeking through if you like a crisp top.\n7. Bake for 20 minutes, until the cheese is melted, golden and spotty, and the sauce bubbles up at the edges.\n8. Rest for 10 minutes, so it can set. Scatter with basil and serve.\n\n### Tips:\n\n* Do not skip the resting time, as it stops the dish sliding apart on the plate.\n* Fresh mozzarella is watery, so tear it and drain on kitchen paper for 10 minutes beforehand.\n* Salting draws out bitterness and moisture. Blot well.\n\n### Make ahead and storage:\n\n* Assemble up to 1 day ahead, cover and chill, then bake for 25 minutes.\n* Leftovers keep for 3 days in the fridge and are good reheated at 180°C (160°C fan) for 15 minutes, or cold in a sandwich.\n* Freeze for up to 2 months.\n\n### Variations:\n\n* Use thin slices of courgette or fennel.\n* Add a layer of ricotta mixed with basil and lemon zest.",
    servings: 4,
    slug: "eggplant-parmesan",
    time: 70,
    prepTime: 15,
    cookTime: 45,
    cuisines: [1], // Italian
    categories: [3], // Dinner
  },
  {
    id: 75,
    title: "Spanakopita",
    description:
      "A Greek spinach and feta cheese pie wrapped in flaky filo pastry.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/spanakopita.webp"),
    content:
      "Spanakopita is the Greek pie of spinach and feta, layered between sheets of buttered filo that bake to a shattering, golden crust. The filling needs to be dry, as wet spinach makes the pastry soggy, so cook the greens down and squeeze out every drop of liquid. Feta, dill and a little nutmeg give the traditional flavour.\n\n**Prep:** 20 min · **Cook:** 35 min · **Rest:** 10 min\n\n### Equipment:\n\n* Baking dish about 23 x 33 cm\n* Large pan or pot for wilting the spinach\n* Pastry brush\n* Clean tea towel\n* Sharp knife\n\n### Ingredients:\n\n**For the filling:**\n\n* 900 g fresh spinach (or 600 g frozen leaf spinach, thawed)\n* 2 tbsp (30 ml) olive oil\n* 1 large onion (about 200 g), finely chopped\n* 6 spring onions, finely sliced\n* 2 garlic cloves, finely chopped\n* 300 g feta, crumbled\n* 150 g ricotta or cottage cheese\n* 3 large eggs, lightly beaten\n* 1 small bunch dill (about 20 g), chopped\n* 1 small bunch flat-leaf parsley (about 20 g), chopped\n* 1/4 tsp freshly grated nutmeg\n* Black pepper (little or no salt, as feta is salty)\n\n**For the pastry:**\n\n* 270 g filo pastry (about 12 sheets), at room temperature\n* 100 g unsalted butter, melted, mixed with 2 tbsp (30 ml) olive oil\n* 1 tbsp sesame seeds (optional)\n\n### Instructions:\n\n1. Heat the oven to 180°C (160°C fan). Brush the baking dish with melted butter. Take the filo out of its packet and keep it covered with a damp tea towel, as it dries out within minutes.\n2. Wash the fresh spinach. Wilt it in a large pot over medium heat in batches, for 2–3 minutes per batch, until collapsed. Cool for a few minutes, then squeeze by the handful in a clean tea towel, until it feels almost dry. Chop roughly.\n3. Heat the oil in a frying pan over medium heat. Cook the onion for 6 minutes until soft and translucent, adding the spring onions and garlic for the last 2 minutes. Cool for 5 minutes.\n4. In a large bowl, mix the spinach, onion mixture, feta, ricotta, eggs, dill, parsley, nutmeg and pepper until evenly combined.\n5. Lay a sheet of filo in the dish with the edges overhanging, brush with butter, then repeat to make 6 layers, brushing each sheet. Spread over the filling.\n6. Fold the overhanging edges over the filling. Top with 6 more sheets, brushing each with butter, then tuck the edges down around the sides.\n7. Brush the top with butter and sprinkle with sesame seeds. Score the top layers into 12 squares with a sharp knife, without cutting through to the filling, so that the pie cuts cleanly when baked.\n8. Bake on the middle shelf for 30 minutes, until the pastry is deep golden brown and crisp and the filling is firm to a light press.\n9. Leave to stand for 10 minutes before cutting along the score lines. Serve warm or at room temperature.\n\n### Tips:\n\n* If filo cracks, brush with extra butter and carry on. The layers hide any tears.\n* Squeeze the spinach twice. Excess water is the main reason for a soggy base.\n* Use half butter and half oil for a crisp crust that does not burn.\n\n### Make ahead and storage:\n\n* Assemble up to 1 day ahead, cover tightly and chill. Bake from cold, adding 5 minutes.\n* Baked pie keeps for 3 days in the fridge. Reheat at 180°C (160°C fan) for 15 minutes to crisp.\n* Freeze unbaked for up to 2 months and bake from frozen at 180°C (160°C fan) for 55 minutes.\n\n### Variations:\n\n* Replace half the spinach with chopped leeks or chard.\n* Make individual triangles by folding filo strips around spoonfuls of filling.",
    servings: 6,
    slug: "spanakopita",
    time: 65,
    prepTime: 20,
    cookTime: 35,
    cuisines: [9], // Greek
    categories: [10, 14, 31], // Sides, Pies, Vegetarian
  },
  {
    id: 76,
    title: "Okonomiyaki",
    description:
      "A Japanese savory pancake filled with cabbage and topped with sauces.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/okonomiyaki.webp"),
    content:
      'Okonomiyaki, "grilled as you like it", is the Osaka-style savoury pancake: shredded cabbage held together with a light batter, cooked until crusty, then painted with a sweet-savoury sauce, mayonnaise, bonito flakes and seaweed. The cabbage should be cut fine and the batter kept minimal, so it stays fluffy inside. Grated nagaimo yam traditionally lightens it, but a splash of dashi and a little baking powder do well.\n\n**Prep:** 10 min · **Cook:** 20 min\n\n### Equipment:\n\n* Two large non-stick frying pans with lids, or a flat griddle\n* Mixing bowl\n* Two wide spatulas\n* Small bowl, for the sauce\n\n### Ingredients:\n\n**For the pancakes (makes 4):**\n\n* 200 g plain flour\n* 1 tsp baking powder\n* 1/4 tsp fine salt\n* 200 ml dashi or cold water (1/2 tsp dashi granules dissolved in 200 ml water)\n* 4 large eggs\n* 400 g white or pointed cabbage (about 1/3 small head), finely shredded\n* 4 spring onions, thinly sliced\n* 2 tbsp (about 20 g) pickled red ginger (beni shoga), chopped (optional)\n* 2 tbsp (about 15 g) tenkasu (tempura scraps, optional)\n* 8 thin slices streaky bacon or pork belly (about 150 g)\n* 2 tbsp (30 ml) neutral oil\n\n**For the sauce:**\n\n* 3 tbsp (45 ml) tonkatsu sauce (or 2 tbsp ketchup, 1 tbsp Worcestershire sauce and 1 tsp soy sauce)\n* 1 tsp sugar\n\n**To finish:**\n\n* 4 tbsp (60 ml) Japanese mayonnaise\n* 1 tsp aonori (green seaweed flakes)\n* 1 small handful katsuobushi (bonito flakes, about 5 g)\n\n### Instructions:\n\n1. Whisk the flour, baking powder and salt together in a large bowl. Pour in the dashi and whisk until smooth. Rest for 3 minutes.\n2. Mix the sauce ingredients in a small bowl, and put the mayonnaise in a squeeze bottle or a piping bag with a small corner snipped off.\n3. Add the cabbage, spring onions, ginger and tenkasu to the batter, then fold in the eggs, one at a time, until just combined. Do not overmix. The mixture should be mostly cabbage, barely bound by the batter.\n4. Heat 1/2 tbsp oil in a large non-stick pan over medium heat for 1 minute. Scoop in a quarter of the mixture, shaping it into a round about 15 cm across and 2 cm thick, with a spatula. Do not press it down.\n5. Lay 2 slices of bacon on top. Cook for 5 minutes, uncovered, until the underside is deeply golden and the edges look set.\n6. Slide a spatula under the pancake and flip decisively, using two spatulas if needed. Cover and cook for 4 minutes over medium-low heat, until the bacon is crisp and the centre feels firm and springy (75°C).\n7. Flip once more so the bacon side is up, and cook for 1 minute to crisp.\n8. Brush generously with sauce, drizzle with mayonnaise in zigzags, and scatter over the aonori and bonito flakes. The flakes will move in the heat.\n9. Repeat with the remaining mixture, using both pans for two pancakes at a time, keeping the pancakes warm in a 100°C oven.\n\n### Tips:\n\n* Cut the cabbage very finely, since thick pieces break up the pancake and cook unevenly.\n* Resist pressing the pancake, which squashes out the air.\n* Cook over medium heat. If the outside browns well before the centre is done, lower the heat and cover.\n\n### Make ahead and storage:\n\n* The batter (without cabbage) keeps for 1 day in the fridge. Combine just before cooking.\n* Leftover pancakes keep for 1 day in the fridge. Reheat in a pan for 3 minutes per side.\n\n### Variations:\n\n* Add 150 g peeled prawns or squid to the mixture.\n* For Hiroshima style, layer on top of a thin crepe with fried noodles.',
    servings: 4,
    slug: "okonomiyaki",
    time: 30,
    prepTime: 10,
    cookTime: 20,
    cuisines: [5], // Japanese
    categories: [3], // Dinner
  },
  {
    id: 77,
    title: "Pork Schnitzel",
    description: "Breaded and fried pork cutlets, served with lemon wedges.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/pork-schnitzel.webp"),
    content:
      "Schnitzel is a thin cutlet, pounded, breaded and shallow-fried until crisp and golden. The classic Schweinsschnitzel is pork, served with lemon. Three things matter: pounding the meat to an even 5 mm so it cooks in minutes, a loose three-stage coating, and enough oil that the crumb puffs up and billows away from the meat in a soufflé-like crust.\n\n**Prep:** 15 min · **Cook:** 15 min\n\n### Equipment:\n\n* Meat mallet or rolling pin\n* Cling film or baking paper\n* Large heavy frying pan (about 30 cm)\n* 3 shallow dishes\n* Fish slice\n* Wire rack\n\n### Ingredients:\n\n* 4 boneless pork loin chops or escalopes (about 150 g each, 2 cm thick)\n* 1 tsp fine salt\n* 1/2 tsp freshly ground black pepper\n* 60 g plain flour\n* 2 large eggs, beaten with 1 tbsp (15 ml) milk\n* 120 g fine dry breadcrumbs (or panko, crushed)\n* About 200 ml neutral oil, for shallow frying, plus 30 g butter (optional)\n* 2 lemons, cut into wedges\n* 1 small handful flat-leaf parsley (about 10 g), chopped\n* Flaky salt, to finish\n\n### Instructions:\n\n1. Trim any gristle and fat from the pork. Place each piece between two sheets of cling film or baking paper and pound firmly with the flat side of a mallet, working from the centre outwards, until about 5 mm thick and evenly shaped.\n2. Season both sides of each cutlet with the salt and pepper.\n3. Set up the coating: flour in the first dish, beaten egg and milk in the second, breadcrumbs in the third. Dip each cutlet in flour and shake off the excess, then in egg, letting the excess drip off, then lay in the crumbs. Press gently, but do not pack the crumbs on. Turn to coat both sides.\n4. Place the coated cutlets on a wire rack and rest for 5 minutes so the crumb sets. Heat the oven to 100°C to keep them warm.\n5. Pour oil into the frying pan to a depth of about 1 cm. Heat over medium-high heat to 170°C, at which a pinch of breadcrumbs sizzles at once without browning immediately. Add the butter for flavour, if using.\n6. Fry 2 cutlets at a time. Lay them away from you and, as the oil bubbles, swirl the pan gently, or spoon hot oil over the top, for the first 30 seconds. This encourages the crust to puff.\n7. Cook for 2–3 minutes per side, until deep golden brown and cooked through (65–70°C). Thin cutlets cook quickly, so do not leave them.\n8. Lift out onto kitchen paper for 30 seconds, then transfer to a rack in the low oven. Wipe out the pan if it has dark crumbs, add fresh oil and repeat with the other two cutlets.\n9. Season with flaky salt, sprinkle with parsley and serve at once with the lemon wedges.\n\n### Tips:\n\n* Oil that is too cool makes the crumb greasy. Too hot, and it burns before the meat is cooked.\n* Do not press the crumbs on firmly. A loose coat puffs up.\n* Pat the pork dry before seasoning so that the flour sticks.\n\n### Make ahead and storage:\n\n* Bread the cutlets up to 4 hours ahead and keep them uncovered on a rack in the fridge.\n* Leftovers keep for 2 days in the fridge, and make an excellent sandwich. Crisp at 200°C (180°C fan) for 8 minutes.\n\n### To serve:\n\n* With potato salad, buttered noodles or a cucumber and dill salad, plus a spoonful of lingonberry or cranberry sauce.\n\n### Variations:\n\n* Use chicken breast or veal, pounded to the same thickness.\n* Add 2 tbsp grated Parmesan and a pinch of paprika to the crumbs.",
    servings: 4,
    slug: "pork-schnitzel",
    time: 30,
    prepTime: 15,
    cookTime: 15,
    cuisines: [22], // German
    categories: [3, 22], // Dinner, Pork
  },
  {
    id: 78,
    title: "Cottage Pie",
    description:
      "A comforting British dish with minced beef and mashed potatoes.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/cottage-pie.webp"),
    content:
      "Cottage pie is Britain's beef and mash comfort dish: minced beef in a rich, savoury gravy topped with creamy mashed potato and baked until the ridges brown. This version builds depth with mushrooms, a splash of red wine and Worcestershire sauce, and finishes with a cheese-flecked top. The gravy should be thick enough to hold its shape, or the mash sinks into it.\n\n**Prep:** 15 min · **Cook:** 50 min · **Rest:** 5 min\n\n### Equipment:\n\n* Large deep frying pan or sauté pan\n* Large pan for potatoes\n* Potato masher or ricer\n* Ovenproof dish, about 28 x 20 cm and 6 cm deep\n* Fork\n\n### Ingredients:\n\n**For the topping:**\n\n* 1.2 kg floury potatoes (Maris Piper or King Edward), peeled and cut into 4 cm chunks\n* 50 g unsalted butter\n* 100 ml whole milk, warmed\n* 60 g mature Cheddar, grated\n* 1 tsp fine salt, plus extra for the water\n* Freshly ground black pepper\n\n**For the filling:**\n\n* 1 tbsp (15 ml) olive oil\n* 750 g lean minced beef\n* 1 large onion (about 200 g), finely diced\n* 2 medium carrots (about 200 g), finely diced\n* 150 g chestnut mushrooms, finely chopped\n* 3 garlic cloves, crushed\n* 2 tbsp (30 ml) tomato purée\n* 2 tbsp (16 g) plain flour\n* 100 ml red wine\n* 300 ml beef stock\n* 2 tbsp (30 ml) Worcestershire sauce\n* 2 thyme sprigs, leaves picked\n* 1 bay leaf\n* 1 tsp fine salt\n\n### Instructions:\n\n1. Heat the oven to 220°C (200°C fan). Put the potatoes in a large pan, cover with cold water, add a generous pinch of salt and bring to the boil. Simmer for 15 minutes, until a knife slides in easily.\n2. Meanwhile, heat the oil in a large pan over high heat. Add the beef in two batches and cook for 4–5 minutes each, breaking it up with a spoon, until deeply browned with no pink. Drain off all but 1 tbsp (15 ml) fat.\n3. Reduce the heat to medium. Add the onion, carrots and mushrooms and cook for 6 minutes, stirring, until the vegetables soften and the mushroom moisture has evaporated. Add the garlic and tomato purée and cook for 1 minute.\n4. Sprinkle in the flour, stir for 1 minute, then pour in the wine. Let it bubble for 2 minutes, scraping up the browned bits.\n5. Add the stock, Worcestershire sauce, thyme, bay leaf and salt and simmer over medium-low heat for 12–15 minutes, stirring now and then, until thick, glossy and not runny. Discard the bay leaf and season.\n6. Drain the potatoes and leave to steam for 2 minutes. Mash with the butter, warm milk, half the cheese, salt and pepper until smooth and fluffy.\n7. Spoon the beef into the dish, level it and let it cool slightly for 2 minutes. Spoon over the mash, spreading to the edges to seal. Rough the surface with a fork and scatter with the remaining cheese.\n8. Bake on the top shelf for 15–20 minutes, until the top is golden with crisp ridges and the filling bubbles at the edges. Rest for 5 minutes before serving.\n\n### Tips:\n\n* Brown the beef properly in batches, which is where the flavour comes from.\n* Mash while the potatoes are still hot, and use warm milk so the mash stays light.\n* Do not make the filling too wet. If it is runny, simmer a few minutes longer.\n\n### Make ahead and storage:\n\n* Assemble up to 1 day ahead and keep it covered in the fridge. Bake for 25–30 minutes.\n* Freeze for up to 3 months. Defrost overnight, then bake at 200°C (180°C fan) until hot all through (75°C).\n* Leftovers keep for 3 days in the fridge.\n\n### Variations:\n\n* Stir 100 g frozen peas into the filling for the last 2 minutes.\n* Top with a mix of mash and celeriac, or add a layer of sliced leeks.",
    servings: 6,
    slug: "cottage-pie",
    time: 70,
    prepTime: 15,
    cookTime: 50,
    cuisines: [20], // British
    categories: [3, 14, 24], // Dinner, Pies, Beef
  },
  {
    id: 79,
    title: "Stuffed Bell Peppers",
    description:
      "Bell peppers filled with a mixture of rice, meat, and spices.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/stuffed-bell-peppers.webp"),
    content:
      "Stuffed peppers are an American family favourite: sweet, tender bell peppers filled with seasoned beef, rice, tomato and melted cheese. This version uses already-cooked rice so that the whole dish is done in an hour, and it covers the peppers for the first half of the bake to soften them, then uncovers to brown the cheese. Cutting the peppers in half lengthways makes them sturdy, and gives more of the browned filling.\n\n**Prep:** 15 min · **Cook:** 40 min · **Rest:** 5 min\n\n### Equipment:\n\n* Large frying pan\n* Baking dish about 30 x 20 cm\n* Foil\n* Sharp knife\n\n### Ingredients:\n\n* 4 large bell peppers (about 800 g total), any colour\n* 2 tbsp (30 ml) olive oil, divided\n* 400 g lean minced beef\n* 1 medium onion (about 150 g), finely chopped\n* 3 garlic cloves, finely chopped\n* 1 tsp smoked paprika\n* 1 tsp ground cumin\n* 1 tsp dried oregano\n* 250 g cooked long-grain rice (from about 90 g raw rice), cooled\n* 400 g tin chopped tomatoes, divided\n* 1 tbsp (15 ml) Worcestershire sauce\n* 3/4 tsp fine salt\n* Freshly ground black pepper\n* 150 g Cheddar or mozzarella, grated, divided\n* 1 small handful flat-leaf parsley (about 10 g), chopped\n\n### Instructions:\n\n1. Heat the oven to 200°C (180°C fan). Cut the peppers in half lengthways through the stalk, remove the seeds and white ribs, and brush the outsides with 1 tbsp (15 ml) of the oil. Arrange cut-side up in the baking dish.\n2. Heat the remaining 1 tbsp (15 ml) oil in a large frying pan over medium-high heat. Add the beef and cook for 5–6 minutes, breaking it up, until browned with no pink remaining.\n3. Add the onion and cook for 4 minutes until soft. Stir in the garlic, paprika, cumin and oregano and cook for 1 minute until fragrant.\n4. Add the rice, half the tomatoes, the Worcestershire sauce, salt and pepper. Stir for 3 minutes until most of the liquid is absorbed and the mixture is moist but not wet. Taste and adjust the seasoning.\n5. Stir in half the cheese and the parsley. Spoon the filling into the pepper halves, mounding it generously.\n6. Pour the remaining tomatoes around the peppers in the dish, so that they sit in a little sauce.\n7. Cover tightly with foil and bake for 15 minutes, until the peppers start to soften.\n8. Remove the foil, scatter with the remaining cheese and bake for 12–15 minutes more, until the peppers are tender when pierced, the edges lightly charred and the cheese golden and bubbling.\n9. Rest for 5 minutes before serving, with spoonfuls of the tomato sauce from the dish.\n\n### Tips:\n\n* Pick peppers that sit flat. Slice a thin piece off the base of any that rock.\n* If you do not have cooked rice, cook 90 g rice in boiling water for 10 minutes first, then drain.\n* For softer peppers, microwave the halves for 3 minutes before filling.\n\n### Make ahead and storage:\n\n* Fill the peppers up to 1 day ahead and keep covered in the fridge. Add 5–8 minutes to the baking time.\n* Leftovers keep for 3 days in the fridge. Reheat at 180°C (160°C fan) for 15 minutes.\n* Freeze baked peppers for up to 3 months.\n\n### Variations:\n\n* Use minced turkey, lamb or crumbled Italian sausage.\n* For vegetarian peppers, replace the beef with black beans and sweetcorn.\n* Add a pinch of chilli flakes or a diced jalapeño for heat.",
    servings: 4,
    slug: "stuffed-bell-peppers",
    time: 60,
    prepTime: 15,
    cookTime: 40,
    cuisines: [14], // American
    categories: [3], // Dinner
  },
  {
    id: 80,
    title: "Pão de Queijo",
    description: "Brazilian cheese bread made with tapioca flour and cheese.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/pao-de-queijo.webp"),
    content:
      "Pão de queijo are small, chewy Brazilian cheese breads made from tapioca starch, which is why they are naturally gluten-free. Their crisp shell, stretchy interior and savoury cheese flavour make them a breakfast and snack staple in Minas Gerais. The trick is scalding the starch with hot milk and oil, then beating in the egg and cheese to make a sticky, stretchy dough. They are best eaten warm, within minutes of leaving the oven.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n\n* Baking tray lined with baking paper\n* Small saucepan\n* Large mixing bowl and wooden spoon\n* Small ice cream scoop or 2 spoons\n* Wire rack\n\n### Ingredients:\n\n* 120 ml whole milk\n* 60 ml neutral oil (sunflower or vegetable)\n* 1/2 tsp fine salt\n* 250 g tapioca starch (sour or sweet; also called tapioca flour)\n* 1 large egg, at room temperature\n* 120 g mature Parmesan or Minas cheese, finely grated (or half Parmesan, half mozzarella)\n* 1 tbsp (15 ml) water, if needed\n\n### Instructions:\n\n1. Heat the oven to 220°C (200°C fan) and line a baking tray with baking paper.\n2. Put the milk, oil and salt in a small saucepan and bring to a boil over medium-high heat, stirring, until the surface just starts to bubble up the sides.\n3. Put the tapioca starch in a large bowl. Pour in the boiling milk mixture and stir quickly with a wooden spoon for 1 minute until all the flour is moistened and you have a shaggy, translucent paste. Leave to cool for 3 minutes, until you can touch the dough comfortably.\n4. Beat in the egg until smooth. Add the cheese and mix with the spoon or your hands for 2 minutes, until the dough is smooth, very sticky and stretchy. If it is stiff or crumbly, add the tablespoon of water.\n5. With damp hands or a small scoop, shape the dough into 24 balls, each about 3 cm across (about 25 g), and place them 3 cm apart on the tray. They will puff up and double in size.\n6. Bake on the middle shelf for 15 minutes, until puffed and pale golden. They should be golden around the base and look dry on top, with a few cracks.\n7. Cool on a wire rack for 3 minutes. Serve warm, while the inside is soft and stretchy.\n\n### Tips:\n\n* The dough should be soft, sticky and elastic, like thick batter. Wet hands stop it sticking while shaping.\n* Use a strongly flavoured, mature cheese for the best taste.\n* Do not open the oven in the first 10 minutes, or they may deflate.\n\n### Make ahead and storage:\n\n* Freeze shaped, unbaked balls on a tray, then bag them. Bake from frozen at 200°C (180°C fan) for 22–25 minutes without defrosting.\n* Baked pão de queijo keep for 1 day in an airtight container. Reheat at 180°C (160°C fan) for 5 minutes to revive the crust.\n\n### Variations:\n\n* Add 1 tsp finely chopped chives, or a pinch of garlic powder.\n* Fill each ball with a cube of mozzarella or a teaspoon of guava paste.",
    servings: 6,
    slug: "pao-de-queijo",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [15], // Brazilian
    categories: [10], // Sides
  },
  {
    id: 81,
    title: "Dum Aloo",
    description:
      "A spiced Indian dish made with baby potatoes cooked in a rich gravy.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/dum-aloo.webp"),
    content:
      "Dum aloo is a Kashmiri-style North Indian curry of small potatoes, pricked, fried until golden and then simmered in a yoghurt and spice gravy. The yoghurt is cooked slowly and kept moving so it doesn't split, and the browned onions and fennel give the sauce its depth. Baby potatoes soak up the gravy, which makes this a dish that tastes better after a short rest in the pan.\n\n**Prep:** 10 min · **Cook:** 45 min · **Rest:** 5 min\n\n### Equipment:\n\n* Heavy 28 cm sauté pan or kadhai with a lid\n* Fork or skewer for pricking the potatoes\n\n### Ingredients:\n\n**For the potatoes:**\n\n* 600 g baby potatoes, scrubbed\n* 3 tbsp (45 ml) mustard oil or neutral oil\n* 1/2 tsp (2.5 ml) salt\n\n**For the gravy:**\n\n* 2 tbsp (30 ml) ghee or neutral oil\n* 1 tsp (5 ml) cumin seeds\n* 2 green cardamom pods, bruised\n* 1 small cinnamon stick\n* 2 cloves\n* 1 large onion (about 200 g), finely chopped\n* 1 tbsp (15 g) ginger-garlic paste\n* 2 medium tomatoes (about 250 g), puréed\n* 1 tsp (5 ml) Kashmiri chilli powder\n* 1 tsp (5 ml) ground fennel\n* 1/2 tsp (2.5 ml) ground ginger\n* 1/2 tsp (2.5 ml) turmeric\n* 1 tsp (5 ml) ground coriander\n* 150 g full-fat plain yoghurt, whisked until smooth, at room temperature\n* 1 tsp (5 ml) salt, or to taste\n* 150 ml hot water\n* 1/2 tsp (2.5 ml) garam masala\n* 1 tbsp (15 ml) dried fenugreek leaves (kasuri methi), crushed\n* 3 tbsp (45 ml) chopped fresh coriander\n\n### Instructions:\n\n1. Put the potatoes in a pan of salted cold water, bring to the boil and cook for 10 minutes until just tender when pierced with a knife. Drain, cool for 2 minutes and peel if you like. Prick each potato 4–5 times with a fork so the gravy can get inside.\n2. Heat the mustard oil in the pan over medium-high heat until it smokes lightly (if using mustard oil), then lower the heat. Fry the potatoes for 5–6 minutes, turning, until golden and slightly wrinkled. Sprinkle with the 1/2 tsp salt and lift out onto a plate.\n3. In the same pan, heat the ghee over medium heat. Add the cumin, cardamom, cinnamon and cloves and sizzle for 30 seconds until fragrant.\n4. Add the onion and cook for 8 minutes, stirring often, until deep golden brown. Add the ginger-garlic paste and cook for 1 minute until the raw smell has gone.\n5. Pour in the tomato purée and cook for 5 minutes, stirring, until it thickens and the oil separates at the edges.\n6. Lower the heat. Stir in the chilli powder, fennel, ginger, turmeric and coriander with a splash of water and cook for 30 seconds so they don't scorch.\n7. Take the pan off the heat for 1 minute, then add the yoghurt in two additions, stirring constantly. Return to low heat and stir for 2–3 minutes until the yoghurt is blended and the oil starts to shimmer on top.\n8. Add the salt and hot water and bring to a gentle simmer. Return the potatoes to the pan, cover and cook on low heat for 8–10 minutes, stirring once, until the gravy is thick and clings to the potatoes.\n9. Stir in the garam masala and crush the kasuri methi between your palms over the pan. Cover and rest for 5 minutes off the heat. Scatter with fresh coriander and serve.\n\n### Tips:\n\n* Take the yoghurt out of the fridge 20 minutes ahead and use full-fat; cold or low-fat yoghurt curdles.\n* Keep the heat low once the yoghurt goes in and never stop stirring until it is fully blended.\n* Pricking the potatoes properly is what flavours the centres, so don't skip it.\n* If the gravy is too thick, loosen it with 2–3 tbsp hot water; if too thin, simmer uncovered for 2 minutes.\n\n### Make ahead and storage:\n\n* Keeps for 3 days in the fridge in a covered container; the flavour improves overnight.\n* Reheat gently in a pan over low heat with a splash of water until steaming. Not suitable for freezing, as the potatoes turn grainy.\n\n### To serve:\n\n* With hot naan, roti or jeera rice, and a cucumber raita.",
    servings: 4,
    slug: "dum-aloo",
    time: 60,
    prepTime: 10,
    cookTime: 45,
    cuisines: [4], // Indian
    categories: [3, 31], // Dinner, Vegetarian
  },
  {
    id: 82,
    title: "Pierogi",
    description:
      "Polish dumplings filled with potato and cheese or other savory fillings.",
    difficulty: "hard",
    budget: "cheap",
    image: seedImage("recipes/pierogi.webp"),
    content:
      "Pierogi are Polish filled dumplings, and the potato and twaróg (curd cheese) version, known as ruskie, is the classic. A soft dough made with sour cream and warm water rolls thin without springing back, and the filling is seasoned boldly with fried onion and pepper. Boil them, then pan-fry in butter for a golden, slightly crisp finish.\n\n**Prep:** 35 min · **Cook:** 40 min · **Rest:** 15 min\n\n### Equipment:\n\n* 7–8 cm round cutter or a glass\n* Large wide pan for boiling\n* 28 cm frying pan\n* Rolling pin\n* Slotted spoon\n\n### Ingredients:\n\n**For the dough:**\n\n* 400 g plain flour, plus extra for dusting\n* 1/2 tsp (2.5 ml) salt\n* 1 large egg\n* 2 tbsp (30 g) sour cream\n* 190 ml warm water\n* 1 tbsp (15 ml) neutral oil\n\n**For the filling:**\n\n* 600 g floury potatoes (such as Maris Piper), peeled and cut into 3 cm chunks\n* 250 g twaróg or dry cottage cheese, well drained and crumbled\n* 1 large onion (about 200 g), finely chopped\n* 2 tbsp (30 g) butter\n* 3/4 tsp (4 ml) salt\n* 1/2 tsp (2.5 ml) freshly ground black pepper\n\n**To finish:**\n\n* 40 g butter\n* 1 onion (about 150 g), thinly sliced\n* 100 g sour cream, to serve\n\n### Instructions:\n\n1. Put the potatoes in a pan of salted cold water, bring to the boil and cook for 12–15 minutes until completely tender. Drain and let the steam escape for 2 minutes.\n2. Meanwhile, melt the 2 tbsp butter in the frying pan over medium heat and cook the chopped onion for 8 minutes until soft and pale gold. Tip it into a bowl.\n3. Mash the potatoes until completely smooth. Mix in the twaróg, the fried onion, salt and pepper. Taste and season generously; the filling should be a little over-seasoned as the dough is bland. Cool for 10 minutes.\n4. For the dough, mix the flour and salt in a large bowl. Add the egg, sour cream, oil and warm water and mix to a shaggy dough. Knead on a lightly floured surface for 5 minutes until smooth and elastic. Cover with a bowl and rest for 15 minutes.\n5. Roll the dough out to 2 mm thick in two batches, keeping the rest covered. Cut rounds with the cutter and re-roll the trimmings once.\n6. Place 1 heaped tsp (about 20 g) of filling in the centre of each round, fold over into a half-moon and pinch the edge firmly to seal, with no filling on the rim. Place on a floured tray, not touching.\n7. Bring a large pan of salted water to a gentle boil. Cook in 3 batches of about 12 for 4–5 minutes after they float to the surface, until the dough is tender and slightly translucent. Lift out with a slotted spoon and drain.\n8. Melt the 40 g butter in the frying pan over medium heat and fry the sliced onion for 8 minutes until golden. Push to the side, add the boiled pierogi in one layer and fry for 2 minutes per side until lightly golden and crisp at the edges.\n9. Serve hot with the onions and sour cream.\n\n### Tips:\n\n* Keep the dough you are not rolling covered, or it dries and the edges will not seal.\n* A dusting of flour on the edge stops a seal; wipe it off with a damp finger before pinching.\n* Boil at a gentle bubble. A hard boil splits the seams.\n\n### Make ahead and storage:\n\n* Freeze uncooked pierogi on a tray, then bag; cook from frozen for 7–8 minutes after they float.\n* Boiled pierogi keep 3 days in the fridge, tossed in a little oil; re-fry in butter until hot.\n\n### Variations:\n\n* Fillings: sauerkraut with mushrooms, minced meat, or sweet farmer's cheese with a little sugar and vanilla, served with sour cream and sugar.",
    servings: 6,
    slug: "pierogi",
    time: 90,
    prepTime: 35,
    cookTime: 40,
    cuisines: [23], // Polish
    categories: [10, 32], // Sides, Dumplings
  },
  {
    id: 83,
    title: "Cacio e Pepe",
    description: "A simple Italian pasta dish with cheese and black pepper.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/cacio-e-pepe.webp"),
    content:
      "Cacio e pepe is the Roman pasta of just three things: Pecorino Romano, black pepper and starchy pasta water. The trick is temperature. The cheese must be melted into a paste away from direct heat so it forms a glossy sauce rather than clumps. This version toasts the pepper first, which gives a warm, floral heat.\n\n**Prep:** 5 min · **Cook:** 15 min\n\n### Equipment:\n\n* Large pan for the pasta\n* 28 cm wide frying pan or sauté pan\n* Fine microplane grater\n* Tongs\n\n### Ingredients:\n\n* 200 g spaghetti or tonnarelli\n* 100 g Pecorino Romano, very finely grated (a fluffy pile of fine shreds), plus extra to serve\n* 2 tsp (4 g) black peppercorns, freshly and coarsely cracked\n* 1 tbsp (15 ml) olive oil or 10 g butter (optional)\n* 1 tsp (6 g) salt for the pasta water, or less\n* About 300 ml hot pasta cooking water\n\n### Instructions:\n\n1. Bring 2 litres of water to the boil in a large pan and add only 1 tsp salt, because the cheese is salty and the water will be reduced. Finely grate the Pecorino on the microplane so it melts instantly, and crack the pepper with a mortar or the flat of a knife.\n2. Toast the pepper in the dry frying pan over medium heat for 1 minute until fragrant. Add 100 ml of pasta water to the pan and keep it at a low simmer.\n3. Cook the spaghetti for 1 minute less than the packet suggests, usually 8–9 minutes, until very firm to the bite.\n4. Meanwhile, put the cheese in a bowl and stir in 80 ml of warm pasta water from the pot (let it cool for a minute first) to make a thick, smooth paste about the consistency of soft mayonnaise.\n5. Lift the pasta straight into the pepper pan with tongs, letting some water come along. Cook over medium heat for 1 minute, tossing, until the water reduces and turns starchy.\n6. Take the pan off the heat and let it sit for 30 seconds. Add the cheese paste and toss vigorously with tongs for 1 minute, adding splashes of pasta water as needed until the sauce is creamy and coats the pasta.\n7. If the sauce is thin, return to very low heat for 10 seconds while tossing; if it looks tight, add 2 tbsp of hot pasta water and keep tossing.\n8. Divide between warmed bowls, finish with more cheese and pepper and eat immediately.\n\n### Tips:\n\n* Use freshly grated Pecorino, not pre-grated, which contains anti-caking starch and clumps.\n* Hot pan plus cheese equals clumps; always take the pan off the heat before adding the paste.\n* Pasta water should be starchy, so use a smaller pan or less water.\n* A teaspoon of olive oil or butter helps the emulsion hold if you are nervous.\n\n### Troubleshooting:\n\n* Clumpy sauce: the pan was too hot or the cheese too coarse. Rescue it by adding 2 tbsp warm pasta water off the heat and whisking hard with a fork.\n* Watery sauce: too much water was added at once. Toss over low heat for 15 seconds, or stir in a spoonful more cheese.\n* Bland sauce: not enough pepper. Add more freshly cracked pepper at the end.\n\n### Variations:\n\n* Replace a third of the Pecorino with Parmigiano Reggiano for a milder, sweeter sauce.\n* Use tonnarelli or bucatini for a more traditional Roman shape.\n\n### To serve:\n\n* On warmed plates, straight from the pan, as the sauce tightens as it cools.",
    servings: 2,
    slug: "cacio-e-pepe",
    time: 20,
    prepTime: 5,
    cookTime: 15,
    cuisines: [1], // Italian
    categories: [21], // Pasta
  },
  {
    id: 84,
    title: "Bulgogi",
    description:
      "Korean marinated beef, grilled and served with rice or lettuce wraps.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/bulgogi.webp"),
    content:
      'Bulgogi, "fire meat", is Korea\'s most famous grilled beef: thin slices in a sweet, savoury marinade of soy, sugar, garlic and sesame, with grated Asian pear to tenderise. The meat cooks in minutes over high heat, so slicing it very thinly and getting the pan very hot matters most. Serve it with rice and lettuce leaves for wrapping.\n\n**Prep:** 12 min · **Rest:** 15 min · **Cook:** 8 min\n\n### Equipment:\n\n* 30 cm cast-iron pan, griddle or wok\n* Box grater\n* Large mixing bowl\n\n### Ingredients:\n\n**For the beef and marinade:**\n\n* 600 g beef ribeye or sirloin, partially frozen for 30 minutes and sliced as thinly as possible (2–3 mm)\n* 1/2 small Asian pear (about 100 g), peeled and grated (or 1 small apple)\n* 5 tbsp (75 ml) soy sauce\n* 2 tbsp (30 g) soft light brown sugar\n* 1 tbsp (15 ml) toasted sesame oil\n* 1 tbsp (15 ml) mirin or rice wine\n* 4 garlic cloves, crushed\n* 1 tbsp (10 g) finely grated ginger\n* 1/2 tsp (2.5 ml) freshly ground black pepper\n* 3 spring onions, sliced into 4 cm lengths\n* 1 tbsp (8 g) toasted sesame seeds\n\n**To cook and serve:**\n\n* 1 onion (about 150 g), sliced into half-moons\n* 1 tbsp (15 ml) neutral oil\n* 250 g short-grain rice, cooked\n* 1 butterhead lettuce, leaves separated\n* 8 perilla or shiso leaves (optional)\n* 1 small bowl of ssamjang or gochujang\n* Sliced raw garlic and green chillies (optional)\n\n### Instructions:\n\n1. Start the rice if you are not using ready-cooked. Freeze the beef for 30 minutes if not already firm, then slice it across the grain as thinly as you can.\n2. In a large bowl, mix the grated pear, soy sauce, sugar, sesame oil, mirin, garlic, ginger and pepper until the sugar dissolves.\n3. Add the beef, spring onions and half the sesame seeds and mix with your hands for 1 minute so every slice is coated. Rest at room temperature for 15 minutes (no longer; pear enzymes soften the meat quickly).\n4. Heat the pan over high heat for 2 minutes until very hot, add half the oil and tip in half the onion. Stir-fry for 2 minutes until it starts to soften and char at the edges.\n5. Add half the beef in a single layer, spreading it out, and cook for 1–2 minutes without moving until the underside is browned. Turn and cook for 1 minute more until no pink remains and the edges are caramelised.\n6. Move to a plate and repeat with the remaining oil, onion and beef so the pan never overcrowds.\n7. Pour any juices over the meat, scatter with the remaining sesame seeds and serve straight away with rice, lettuce, perilla and ssamjang for wrapping.\n\n### Tips:\n\n* Cook in two batches; overcrowding steams the meat grey instead of browning it.\n* Ask the butcher to slice the beef paper-thin, or buy bulgogi-cut beef at a Korean market.\n* If there is no Asian pear, use grated kiwi for just 10 minutes or apple for a milder effect.\n\n### Make ahead and storage:\n\n* The marinated beef keeps 1 day in the fridge or freezes for 2 months (cook from defrosted, without the pear if freezing for longer).\n* Cooked leftovers keep 2 days in the fridge and reheat in a hot pan for 2 minutes.\n\n### Variations:\n\n* Use pork shoulder with a spoonful of gochujang added for spicy dwaeji bulgogi.\n* Add enoki mushrooms or glass noodles to the pan for a soupier version.',
    servings: 4,
    slug: "bulgogi",
    time: 35,
    prepTime: 12,
    cookTime: 8,
    cuisines: [10], // Korean
    categories: [3, 24], // Dinner, Beef
  },
  {
    id: 85,
    title: "Jambalaya",
    description: "A Creole dish with rice, sausage, shrimp, and vegetables.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/jambalaya.webp"),
    content:
      "Jambalaya is Louisiana's one-pot rice dish, built on the Creole \"holy trinity\" of onion, celery and green pepper. This Creole-leaning version uses tomatoes, smoked andouille, chicken thighs and prawns. Browning the meat first leaves a layer of fond on the pot, and that is what flavours the rice, so don't rush it or stir once the lid is on.\n\n**Prep:** 15 min · **Cook:** 35 min\n\n### Equipment:\n\n* Heavy 30 cm casserole or Dutch oven with a tight lid\n* Wooden spoon\n\n### Ingredients:\n\n**For the base:**\n\n* 2 tbsp (30 ml) vegetable oil\n* 400 g boneless, skinless chicken thighs, cut into 3 cm pieces\n* 200 g andouille or smoked sausage, sliced into 1 cm rounds\n* 1 large onion (about 200 g), diced\n* 1 green bell pepper (about 150 g), diced\n* 2 celery sticks (about 100 g), diced\n* 4 garlic cloves, minced\n* 2 tbsp (30 g) tomato paste\n* 400 g tin chopped tomatoes\n\n**For the rice:**\n\n* 350 g long-grain white rice (not basmati or easy-cook)\n* 700 ml chicken stock, hot\n* 2 bay leaves\n* 2 tsp (10 ml) Cajun seasoning\n* 1 tsp (5 ml) smoked paprika\n* 1 tsp (5 ml) dried thyme\n* 1/2 tsp (2.5 ml) cayenne pepper\n* 1 tsp (5 ml) Worcestershire sauce\n* 1/2 tsp (2.5 ml) salt, or to taste\n\n**To finish:**\n\n* 300 g raw peeled king prawns\n* 3 spring onions, sliced\n* 3 tbsp (45 ml) chopped flat-leaf parsley\n* Hot sauce, to serve\n\n### Instructions:\n\n1. Season the chicken with half the Cajun seasoning and a pinch of salt. Dice the vegetables and sausage and have everything beside the stove.\n2. Heat the oil in the casserole over medium-high heat. Brown the sausage for 2 minutes until the fat renders and the edges darken. Lift out with a slotted spoon.\n3. Add the chicken to the pot and brown for 4 minutes, turning, until golden on all sides. Remove and set aside with the sausage.\n4. Add the onion, pepper and celery to the fat in the pot and cook for 4 minutes, scraping up the browned bits, until softened. Stir in the garlic and tomato paste and cook for 1 minute until the paste darkens.\n5. Add the tomatoes, bay leaves, remaining Cajun seasoning, paprika, thyme, cayenne and Worcestershire sauce. Simmer for 2 minutes until slightly thickened.\n6. Stir in the rice for 1 minute to coat in the base, then add the hot stock, salt and the browned meats. Bring to a boil, stir once, then reduce the heat to the lowest setting.\n7. Cover tightly and cook for 15 minutes without lifting the lid. The rice should be almost tender and most of the stock absorbed.\n8. Scatter the prawns over the rice, cover again and cook for 5 minutes until the prawns are pink and opaque and the rice is tender. Turn off the heat and leave covered for 2 minutes.\n9. Discard the bay leaves, fluff gently with a fork, and fold in the spring onions and parsley. Serve with hot sauce at the table.\n\n### Tips:\n\n* Don't stir the rice during cooking, or it turns gluey. If the bottom starts to catch, lower the heat further.\n* If the rice is still firm after the rest, add 50 ml hot stock, cover and cook for 3 minutes.\n* Andouille is spicy; use chorizo or smoked kielbasa if you can't find it, and adjust the cayenne.\n\n### Make ahead and storage:\n\n* Keeps for 3 days in the fridge. Reheat with a splash of water in a covered pan or microwave until steaming.\n* Leave out the prawns if you plan to freeze it (up to 2 months), and add fresh ones when reheating.\n\n### Variations:\n\n* Cajun jambalaya omits the tomatoes and uses a darker roux-style browning of the meat.\n* Swap the prawns for diced ham or more chicken.",
    servings: 6,
    slug: "jambalaya",
    time: 50,
    prepTime: 15,
    cookTime: 35,
    cuisines: [14], // American
    categories: [3], // Dinner
  },
  {
    id: 86,
    title: "Shawarma",
    description:
      "Middle Eastern marinated meat cooked on a spit and served in pita.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/shawarma.webp"),
    content:
      "Shawarma is the Levantine street food of spiced meat cooked on a vertical spit, shaved and wrapped with pickles and a garlicky sauce. At home, boneless chicken thighs marinated in yoghurt, lemon and a warm spice blend, then cooked under a very hot grill, give the same charred edges and juicy centres. The sauces and pickles matter as much as the meat.\n\n**Prep:** 10 min · **Rest:** 15 min · **Cook:** 20 min\n\n### Equipment:\n\n* Oven grill or heavy cast-iron pan\n* Baking tray with a wire rack (optional)\n* Mixing bowl\n* Meat thermometer (optional)\n\n### Ingredients:\n\n**For the chicken:**\n\n* 800 g boneless, skinless chicken thighs\n* 150 g full-fat Greek yoghurt\n* 3 tbsp (45 ml) lemon juice\n* 3 tbsp (45 ml) olive oil\n* 4 garlic cloves, crushed\n* 2 tsp (10 ml) ground cumin\n* 2 tsp (10 ml) ground coriander\n* 2 tsp (10 ml) paprika\n* 1 tsp (5 ml) ground turmeric\n* 1 tsp (5 ml) ground cinnamon\n* 1/2 tsp (2.5 ml) ground allspice\n* 1/2 tsp (2.5 ml) ground cardamom\n* 1 1/2 tsp (8 ml) salt\n* 1/2 tsp (2.5 ml) black pepper\n\n**For the garlic-tahini sauce:**\n\n* 100 g Greek yoghurt\n* 2 tbsp (30 g) tahini\n* 1 small garlic clove, grated\n* 1 tbsp (15 ml) lemon juice\n* 2–3 tbsp (30–45 ml) cold water\n* Pinch of salt\n\n**To serve:**\n\n* 4 large flatbreads or pitta, warmed\n* 2 tomatoes (about 200 g), sliced\n* 1 small cucumber (about 150 g), thinly sliced\n* 1/2 small red onion, thinly sliced and tossed with 1 tsp sumac\n* 8 pickled turnips or gherkins, sliced\n* Handful of flat-leaf parsley leaves\n\n### Instructions:\n\n1. Whisk the yoghurt, lemon juice, oil, garlic, spices, salt and pepper in a large bowl. Halve the chicken thighs, add to the marinade and turn until coated. Rest at room temperature for 15 minutes (or longer in the fridge if you have time).\n2. Heat the grill to its highest setting (about 250°C) and put the rack 10 cm from the element. Line a tray with foil.\n3. Make the sauce: whisk the yoghurt, tahini, garlic, lemon and salt, adding water a tablespoon at a time until it falls from a spoon like double cream.\n4. Spread the chicken on the tray in a single layer, shaking off thick clumps of marinade. Grill for 8 minutes until the tops are charred in spots.\n5. Turn the pieces and grill for 5–7 minutes more until the edges are dark and the chicken reaches 75°C in the thickest part.\n6. Rest the chicken for 5 minutes, then slice into thin strips across the grain, tossing with the juices on the tray.\n7. Warm the breads in a dry pan for 30 seconds per side, or briefly under the grill.\n8. Smear each bread with sauce, pile on chicken, tomato, cucumber, onion, pickles and parsley, drizzle with more sauce and roll tightly in a piece of baking paper.\n\n### Tips:\n\n* Dark thigh meat stays juicy and chars well; breast dries out unless you reduce the cooking time by 3 minutes.\n* For extra char, finish in a very hot cast-iron pan for 1 minute per side.\n* A longer marinade (up to 24 hours) gives deeper flavour, but never more than that, because the acid makes the meat mushy.\n\n### Make ahead and storage:\n\n* Marinated chicken keeps 24 hours in the fridge or freezes raw in the marinade for 2 months.\n* Cooked chicken keeps 3 days and reheats in a hot pan for 2 minutes.\n\n### Variations:\n\n* Use lamb leg or beef sirloin sliced thinly and cooked for 3–4 minutes in a very hot pan.\n* Serve as a plate with rice, hummus and salad instead of wraps.",
    servings: 4,
    slug: "shawarma",
    time: 45,
    prepTime: 10,
    cookTime: 20,
    cuisines: [12], // Lebanese
    categories: [6, 18, 2], // Sandwiches, Wraps and Rolls, Chicken, Lunch
  },
  {
    id: 87,
    title: "Gado Gado",
    description: "An Indonesian salad with vegetables, tofu, and peanut sauce.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/gado-gado.webp"),
    content:
      'Gado gado, meaning "mix-mix", is the Indonesian salad of blanched vegetables, potatoes, eggs and fried tofu smothered in a warm, sweet-sour peanut sauce. The vegetables are cooked briefly so they stay crisp, and the sauce does the work of tying everything together. It is a main course in itself, served at room temperature with krupuk.\n\n**Prep:** 10 min · **Cook:** 15 min\n\n### Equipment:\n\n* Food processor or blender\n* Large pan for blanching\n* 26 cm non-stick frying pan\n* Slotted spoon and a bowl of iced water\n\n### Ingredients:\n\n**For the peanut sauce:**\n\n* 150 g roasted unsalted peanuts (or 150 g natural crunchy peanut butter)\n* 2 garlic cloves\n* 1–2 red bird\'s eye chillies, to taste\n* 30 g palm sugar or soft dark brown sugar\n* 1 tbsp (15 ml) kecap manis\n* 1 tbsp (15 ml) tamarind paste (or 2 tbsp lime juice)\n* 1/2 tsp (2.5 ml) salt\n* 200–250 ml warm water\n\n**For the salad:**\n\n* 300 g waxy potatoes, cut into 3 cm pieces\n* 4 large eggs\n* 300 g firm tofu, patted dry and cut into 2 cm cubes\n* 2 tbsp (30 ml) neutral oil\n* 200 g green beans, trimmed and cut into 5 cm lengths\n* 200 g white cabbage, roughly shredded\n* 150 g bean sprouts\n* 150 g spinach or water spinach (kangkung)\n* 1 small cucumber (about 150 g), sliced\n* 2 tbsp (15 g) fried shallots\n* Prawn crackers (krupuk), to serve\n\n### Instructions:\n\n1. Put the potatoes in a pan of salted cold water, bring to the boil and cook for 12–15 minutes until tender. Add the eggs for the last 9 minutes for just-set yolks. Fill a large bowl with iced water.\n2. Meanwhile, heat the oil in the frying pan over medium-high heat and fry the tofu for 6–8 minutes, turning, until golden and crisp on all sides. Drain on kitchen paper.\n3. Bring a second pot of salted water to the boil. Blanch the green beans for 3 minutes, the cabbage for 1 minute, the bean sprouts for 30 seconds and the spinach for 20 seconds, lifting each out with a slotted spoon into the iced water, then drain well.\n4. For the sauce, pulse the peanuts in the food processor to a coarse paste. Add the garlic, chillies, sugar, kecap manis, tamarind and salt and blend again until nearly smooth.\n5. Tip into a small saucepan, add 200 ml warm water and simmer over low heat for 3–4 minutes, stirring, until thick but pourable. Add more water if needed; the sauce thickens as it cools.\n6. Drain the eggs, cool them in the iced water for 2 minutes, then peel and cut into quarters.\n7. Arrange the potatoes, vegetables, tofu, cucumber and eggs on a platter in separate piles.\n8. Spoon over the warm peanut sauce (or serve it alongside), scatter with fried shallots and serve with krupuk.\n\n### Tips:\n\n* Blanch the vegetables in order from firmest to most delicate and cool each straight away to keep the colour.\n* Taste the sauce for balance: more tamarind for sourness, more sugar for sweetness, more chilli for heat.\n* Add sliced fried tempeh for a more traditional and protein-rich version.\n\n### Make ahead and storage:\n\n* The sauce keeps 5 days in the fridge; loosen with warm water before serving.\n* Keep the vegetables, eggs and tofu separate in the fridge for 2 days and assemble just before eating.',
    servings: 4,
    slug: "gado-gado",
    time: 25,
    prepTime: 10,
    cookTime: 15,
    cuisines: [19], // Indonesian
    categories: [9, 2], // Salads, Lunch
  },
  {
    id: 88,
    title: "Tres Leches Cake",
    description: "A soft sponge cake soaked in three types of milk.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/tres-leches-cake.webp"),
    content:
      "Tres leches is the Latin American sponge cake soaked in three milks: evaporated, condensed and cream. A light, airy whisked sponge soaks up the liquid without collapsing, and the cake is topped with softly whipped cream and a dusting of cinnamon. It must chill for at least 1 hour 40 minutes after soaking so the milk can spread evenly, and overnight is even better.\n\n**Prep:** 25 min · **Cook:** 30 min · **Rest:** 2 hours 5 min (cooling and chilling)\n\n### Equipment:\n\n* 23 x 33 cm baking dish, greased and lined\n* Electric whisk or stand mixer\n* Skewer or fork\n\n### Ingredients:\n\n**For the sponge:**\n\n* 6 large eggs, separated, at room temperature\n* 200 g caster sugar, divided\n* 1 tsp (5 ml) vanilla extract\n* 150 g plain flour\n* 1 1/2 tsp (7 g) baking powder\n* 1/4 tsp (1.5 g) salt\n* 60 ml whole milk\n\n**For the milk soak:**\n\n* 400 g tin sweetened condensed milk\n* 410 g tin evaporated milk\n* 250 ml double cream\n* 1 tsp (5 ml) vanilla extract\n* 1 tbsp (15 ml) rum (optional)\n\n**For the topping:**\n\n* 300 ml double cream, cold\n* 2 tbsp (25 g) icing sugar\n* 1/2 tsp (2.5 ml) vanilla extract\n* Ground cinnamon, for dusting\n\n### Instructions:\n\n1. Preheat the oven to 180°C (160°C fan). Grease and line the dish with baking paper. Sift the flour, baking powder and salt together.\n2. Whisk the egg yolks with 100 g sugar for 4–5 minutes until pale, thick and tripled in volume. Beat in the vanilla and milk.\n3. In a clean bowl, whisk the egg whites to soft peaks, then add the remaining 100 g sugar a spoonful at a time and whisk for 2 minutes more to stiff, glossy peaks.\n4. Fold the flour into the yolks in two additions with a spatula, then fold in a third of the whites to loosen and the rest very gently until no streaks remain. Keep the air in.\n5. Scrape into the dish, level and bake for 25–30 minutes until golden and springy and a skewer comes out clean. Cool in the dish for 25 minutes.\n6. Whisk the condensed milk, evaporated milk, 250 ml cream, vanilla and rum together. Pierce the cake all over with a skewer, 2 cm apart.\n7. Pour the milk slowly over the cake, starting at the edges, in 3 additions, waiting 2 minutes between each so it soaks in. Some milk will pool, which is fine.\n8. Cover and chill for at least 1 hour 40 minutes, ideally 6 hours or overnight.\n9. Whip the 300 ml cream with the icing sugar and vanilla to soft, billowy peaks. Spread over the cake and dust with cinnamon. Cut into 8 squares to serve cold.\n\n### Tips:\n\n* Don't over-whisk the topping cream, or it will turn grainy and heavy.\n* The sponge should be fully cooled before soaking, or it falls apart.\n* Whisking the yolks until they leave a ribbon trail on the surface is what gives the sponge its structure.\n* If the cake seems dry in places, spoon the pooled milk back over it before topping.\n\n### Make ahead and storage:\n\n* The soaked, untopped cake keeps 2 days chilled; add the cream shortly before serving.\n* Topped, it keeps 3 days in the fridge, covered. It does not freeze well.\n\n### To serve:\n\n* Cut with a hot, dry knife and lift out with a flat spatula; serve very cold with fresh strawberries or sliced peaches.\n\n### Variations:\n\n* Add 1 tbsp instant coffee to the milk for a mocha version, or toasted coconut to the topping.",
    servings: 8,
    slug: "tres-leches-cake",
    time: 180,
    prepTime: 25,
    cookTime: 30,
    cuisines: [3], // Mexican
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
  {
    id: 89,
    title: "Bibimbap",
    description: "A Korean rice bowl with vegetables, meat, and egg.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/bibimbap.webp"),
    content:
      'Bibimbap, "mixed rice", is a Korean bowl of warm rice topped with seasoned vegetables, marinated beef and a fried egg, stirred together with gochujang sauce just before eating. Each topping is cooked and seasoned separately, which is what gives the bowl its distinct flavours and bright colours. A rich, crisp-edged egg and a drizzle of sesame oil bring it together.\n\n**Prep:** 25 min · **Cook:** 20 min\n\n### Equipment:\n\n* Medium pan with lid for the rice\n* 26 cm non-stick frying pan\n* Small saucepan for the sprouts and spinach\n\n### Ingredients:\n\n**For the beef:**\n\n* 200 g beef sirloin or rump, very thinly sliced\n* 1 tbsp (15 ml) soy sauce\n* 1 tsp (4 g) sugar\n* 1 tsp (5 ml) toasted sesame oil\n* 1 garlic clove, crushed\n\n**For the gochujang sauce:**\n\n* 3 tbsp (45 g) gochujang\n* 1 tbsp (15 ml) toasted sesame oil\n* 1 tbsp (15 ml) rice vinegar\n* 2 tsp (10 g) sugar\n* 1 tbsp (15 ml) water\n\n**For the vegetables:**\n\n* 150 g spinach\n* 150 g soybean sprouts, rinsed\n* 1 carrot (about 120 g), julienned\n* 1 courgette (about 200 g), julienned\n* 100 g shiitake or chestnut mushrooms, sliced\n* 3 tbsp (45 ml) neutral oil, divided\n* 2 garlic cloves, crushed, divided\n* 2 tsp (10 ml) toasted sesame oil, divided\n* 2 tsp (10 ml) soy sauce, divided\n* Salt\n\n**For the bowls:**\n\n* 300 g short-grain rice, rinsed until the water runs clear\n* 4 large eggs\n* 1 tbsp (8 g) toasted sesame seeds\n\n### Instructions:\n\n1. Cook the rice in 400 ml water: bring to a boil, cover, reduce to low and cook for 12 minutes, then rest off the heat, covered, for 10 minutes while you prepare everything else.\n2. Mix the beef with the soy sauce, sugar, sesame oil and garlic. Stir the gochujang sauce ingredients together in a small bowl.\n3. Blanch the spinach in salted boiling water for 30 seconds, then scoop into cold water, squeeze dry and toss with half the garlic, 1 tsp sesame oil, 1 tsp soy and a pinch of salt.\n4. Boil the sprouts in the same water for 4 minutes until crunchy-tender, drain, and season with 1 tsp sesame oil, 1 tsp soy and a pinch of salt.\n5. Heat 1 tbsp oil in the frying pan over medium-high heat. Stir-fry the carrot for 2 minutes with a pinch of salt, remove, then the courgette for 2 minutes, remove, then the mushrooms for 3 minutes with the remaining garlic until golden. Keep each separate.\n6. Turn the heat to high and cook the beef for 2 minutes until browned and no pink remains. Remove to a plate.\n7. Wipe the pan, heat the remaining oil over medium heat and fry the eggs for 3 minutes until the whites are set and edges crisp, with runny yolks.\n8. Divide the rice among 4 wide bowls. Arrange the vegetables and beef in separate piles on top, add an egg and a spoon of sauce.\n9. Scatter with sesame seeds. Mix everything together vigorously before eating.\n\n### Tips:\n\n* For dolsot bibimbap, heat an oiled stone bowl until crackling and add the rice for a crisp base (nurungji).\n* Keep the vegetables separate on the plate; their individual textures are the point.\n* Season each component lightly, since the gochujang adds salt.\n\n### Make ahead and storage:\n\n* The vegetables keep 2 days in the fridge; rice and egg should be freshly made.\n* Reheat the toppings in a pan for 1 minute.\n\n### Variations:\n\n* Replace the beef with fried tofu or extra mushrooms for a vegetarian version.\n* Add kimchi, bracken (gosari) or bellflower root (doraji) for a more traditional topping.',
    servings: 4,
    slug: "bibimbap",
    time: 45,
    prepTime: 25,
    cookTime: 20,
    cuisines: [10], // Korean
    categories: [3, 20], // Dinner, Rice
  },
  {
    id: 90,
    title: "Kimchi Jjigae",
    description: "A Korean spicy stew with kimchi, tofu, and pork.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/kimchi-jjigae.webp"),
    content:
      "Kimchi jjigae is the everyday Korean stew of aged, sour kimchi simmered with pork, tofu and spring onions. Fermented kimchi is essential here; fresh kimchi tastes thin and flat. Frying the kimchi in the pork fat first mellows its acidity and gives the broth a deep, savoury red colour.\n\n**Prep:** 10 min · **Cook:** 30 min\n\n### Equipment:\n\n* Heavy 24 cm pot or Korean earthenware ttukbaegi\n* Kitchen scissors, to cut kimchi at the table\n\n### Ingredients:\n\n* 200 g pork belly, sliced into 3 cm strips\n* 300 g well-fermented (sour) kimchi, cut into 4 cm pieces, plus 100 ml of its brine\n* 1 tbsp (15 ml) neutral oil\n* 1 tbsp (15 ml) toasted sesame oil\n* 1 small onion (about 100 g), sliced\n* 3 garlic cloves, minced\n* 1 tbsp (7 g) gochugaru (Korean chilli flakes)\n* 1 tbsp (15 g) gochujang\n* 1 tsp (5 ml) sugar\n* 1 tbsp (15 ml) soy sauce\n* 600 ml water or anchovy stock\n* 300 g firm or silken tofu, sliced into 1.5 cm slabs\n* 2 spring onions, sliced diagonally\n* 1 green chilli, sliced (optional)\n\n### Instructions:\n\n1. Have everything cut and ready next to the stove.\n2. Heat the neutral oil in the pot over medium-high heat. Fry the pork for 4 minutes until the fat renders and the edges turn golden.\n3. Add the sesame oil, kimchi and onion and cook for 5 minutes, stirring, until the kimchi softens and the onion is translucent.\n4. Stir in the garlic, gochugaru, gochujang, sugar and soy sauce and cook for 1 minute until fragrant and the paste darkens slightly.\n5. Pour in the water and kimchi brine, scrape up the bits from the bottom and bring to a boil.\n6. Reduce to a steady simmer, cover and cook for 15 minutes until the pork is tender and the broth has turned a deep red. Taste and adjust with salt or soy.\n7. Lay the tofu on top, add the chilli, and simmer for 3 minutes uncovered until heated through.\n8. Scatter with spring onions and serve bubbling hot straight from the pot, with steamed rice.\n\n### Tips:\n\n* Don't add much salt early; kimchi and gochujang are already salty. Season at the end.\n* Pork belly gives the richest broth. Trim off excess fat if you prefer a lighter stew.\n* Sour, aged kimchi (several weeks old) is key. If yours is fresh, add 1 tsp rice vinegar and simmer 5 minutes longer.\n* A spoon of sugar balances the acidity; adjust to taste.\n* Use pork shoulder for a leaner stew, or tinned tuna with its oil for a quick alternative.\n\n### Make ahead and storage:\n\n* Tastes better the next day; keeps 4 days in the fridge. Add the tofu fresh when reheating.\n* Freezes without tofu for 2 months.\n\n### Variations:\n\n* Use 200 g tinned mackerel or tuna instead of pork for a lighter stew, adding it with the water.\n* Add 100 g sliced shiitake or enoki mushrooms with the tofu, or a handful of glass noodles for the last 3 minutes.\n* For a richer broth, replace half the water with the water from rinsing rice (ssal-ddeumul).\n\n### To serve:\n\n* Bring the pot to the table bubbling, with steamed short-grain rice, a fried egg and a few banchan; cut any long kimchi strands with scissors.",
    servings: 4,
    slug: "kimchi-jjigae",
    time: 40,
    prepTime: 10,
    cookTime: 30,
    cuisines: [10], // Korean
    categories: [8, 26], // Soups, Stews
  },
  {
    id: 91,
    title: "Arepas",
    description: "Venezuelan cornmeal cakes filled with various ingredients.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/arepas.webp"),
    content:
      "Arepas are Venezuela's everyday bread: crisp-crusted, soft-centred corn cakes made from precooked maize flour, split open and stuffed here with perico (scrambled eggs with tomato and onion), cheese and avocado. Searing on a griddle then finishing in the oven cooks them through so they sound hollow when tapped. Make the dough soft and a little damp.\n\n**Prep:** 12 min · **Cook:** 18 min\n\n### Equipment:\n\n* Large cast-iron pan or griddle (budare), ideally 2 pans\n* Baking tray\n* 24 cm frying pan\n\n### Ingredients:\n\n**For the arepas:**\n\n* 300 g precooked white maize flour (harina de maíz precocida, e.g. P.A.N.)\n* 480 ml warm water\n* 1 tsp (5 ml) salt\n* 1 tbsp (15 ml) neutral oil, plus extra for the pan\n\n**For the perico filling:**\n\n* 15 g butter\n* 1/2 onion (about 75 g), finely diced\n* 1/2 red pepper, finely diced\n* 1 large tomato (about 150 g), seeded and diced\n* 6 large eggs, beaten\n* Salt and black pepper\n\n**To serve:**\n\n* 150 g queso blanco, queso llanero or feta, grated or crumbled\n* 1 ripe avocado, sliced\n* 20 g butter, soft\n\n### Instructions:\n\n1. Preheat the oven to 180°C (160°C fan).\n2. Pour the warm water into a bowl and stir in the salt and oil. Gradually add the maize flour, mixing with your hand to break up lumps.\n3. Knead for 2 minutes until the dough is smooth and soft like play dough; rest for 3–5 minutes to hydrate. If it cracks at the edges when pressed, add a tablespoon of water.\n4. Divide the dough into 8 portions, roll each into a ball, then flatten between your palms into discs about 9–10 cm wide and 1.5 cm thick, smoothing any cracks.\n5. Heat a lightly oiled cast-iron pan or griddle over medium heat. Cook the arepas in batches for 4 minutes per side until a firm, golden crust forms with some darker spots.\n6. Transfer to a baking tray and bake for 10 minutes; they are ready when they sound hollow when tapped.\n7. Meanwhile, melt the butter in the frying pan over medium heat and cook the onion and pepper for 3 minutes until soft. Add the tomato and cook for 2 minutes.\n8. Pour in the eggs, season, and stir gently over low heat for 2 minutes until softly set.\n9. Split each hot arepa open with a knife about three-quarters of the way around, butter the inside, and stuff with perico, cheese and avocado.\n\n### Tips:\n\n* Use precooked maize flour only; regular cornmeal or masa harina won't form the right dough.\n* The dough should feel like soft play dough, not sticky. Wet your hands if it cracks.\n* Shaped, uncooked arepas keep refrigerated, wrapped, for a day.\n\n### Make ahead and storage:\n\n* Cooked arepas freeze for 2 months; reheat at 180°C (160°C fan) for 12–15 minutes.\n\n### Variations:\n\n* Fill with reina pepiada (chicken and avocado salad), carne mechada (shredded beef) or black beans with cheese (dominó).\n\n### To serve:\n\n* Serve right away while the crust is crisp. Arepas are also eaten plain, split and buttered, as a side to soups and grilled meats.\n\n### Troubleshooting:\n\n* Dough cracks at the edges: it is too dry. Knead in 1 tbsp of warm water at a time until it is smooth.\n* Dough sticks to your hands: it is too wet. Add 1 tbsp of maize flour and rest for 2 minutes.\n* Raw centres: the crust is browning too fast. Lower the pan heat and give the oven stage the full 10 minutes.",
    servings: 4,
    slug: "arepas",
    time: 30,
    prepTime: 12,
    cookTime: 18,
    cuisines: [17], // Venezuelan
    categories: [10, 31], // Sides, Vegetarian
  },
  {
    id: 92,
    title: "Ratatouille",
    description:
      "A French vegetable stew with tomatoes, zucchini, and eggplant.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/ratatouille.webp"),
    content:
      "Ratatouille is the vegetable stew of Provence, made from aubergine, courgette, peppers and tomatoes. Here each vegetable is browned separately before being combined, so they keep their shape and their own taste rather than turning to mush. It is good hot, warm or cold, and better the next day.\n\n**Prep:** 15 min · **Cook:** 35 min\n\n### Equipment:\n\n* Heavy 28 cm sauté pan or casserole with lid\n* Large frying pan\n\n### Ingredients:\n\n* 5 tbsp (75 ml) olive oil, divided\n* 2 medium aubergines (about 500 g), cut into 2.5 cm cubes\n* 3 medium courgettes (about 500 g), cut into 2 cm cubes\n* 2 red or yellow peppers (about 350 g), cut into 2.5 cm pieces\n* 1 large onion (about 200 g), sliced\n* 4 garlic cloves, sliced\n* 600 g ripe tomatoes, roughly chopped (or 400 g tinned chopped tomatoes)\n* 1 tbsp (15 g) tomato paste\n* 4 sprigs of thyme\n* 2 bay leaves\n* 1 tsp (5 ml) salt, plus more to taste\n* 1/2 tsp (2.5 ml) black pepper\n* 1 tsp (5 ml) red wine vinegar\n* Small handful of basil leaves, torn\n\n### Instructions:\n\n1. Salt the aubergine cubes with 1/2 tsp salt and leave in a colander for 10 minutes while you prep the other vegetables; pat dry.\n2. Heat 2 tbsp oil in the frying pan over medium-high heat. Brown the aubergine for 5 minutes until golden on most sides. Transfer to a bowl.\n3. Add 1 tbsp oil and fry the courgettes for 3 minutes until golden at the edges but still firm. Transfer to the bowl.\n4. Add 1 tbsp oil to the casserole over medium heat and cook the onion and peppers for 5 minutes until softened and lightly coloured. Stir in the garlic for 1 minute.\n5. Add the tomato paste and stir for 1 minute, then the tomatoes, thyme, bay leaves, salt and pepper. Simmer for 7 minutes until the tomatoes break down.\n6. Return the aubergine and courgette to the pot, stir gently, cover and cook over low heat for 8 minutes, then uncover and simmer for 4 minutes more until the sauce is thick and the vegetables are tender but not collapsed.\n7. Remove the bay leaves and thyme stalks. Stir in the vinegar, the remaining 1 tbsp oil and the basil. Taste and season.\n8. Serve warm or at room temperature, in the pot.\n\n### Tips:\n\n* Cooking the vegetables separately is slower but gives the best texture.\n* Summer tomatoes make a far better stew; use tinned in winter.\n* Don't stir too often after combining or the courgettes will break up.\n* Taste at the end: a splash of vinegar brightens it, and extra salt brings out the sweetness of the peppers.\n\n### Make ahead and storage:\n\n* Keeps 5 days in the fridge and tastes better after a day; freezes for 3 months.\n* Reheat gently or eat cold.\n\n### To serve:\n\n* With crusty bread, rice or grilled chicken; topped with a poached egg for a main meal.\n\n### Variations:\n\n* Roast the vegetables on two trays at 220°C (200°C fan) for 25 minutes instead of frying, then fold into the tomato sauce; this uses less oil.\n* For a tian-style presentation, slice the vegetables into thin rounds and bake them in overlapping rows over the sauce at 180°C (160°C fan) for 40 minutes.\n* Add a pinch of chilli flakes or a spoonful of olives for a sharper edge.",
    servings: 6,
    slug: "ratatouille",
    time: 50,
    prepTime: 15,
    cookTime: 35,
    cuisines: [7], // French
    categories: [10, 31], // Sides, Vegetarian
  },
  {
    id: 93,
    title: "Jollof Rice",
    description: "A West African rice dish cooked with tomatoes and spices.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/jollof-rice.webp"),
    content:
      'Nigerian-style jollof rice is cooked in a deeply fried, smoky base of blended tomatoes, red peppers and scotch bonnet until every grain turns brick-red and is full of flavour. The base must be fried and reduced until the oil floats, or the rice tastes sour and watery. A tight seal during steaming, plus a short scorch at the end, gives the famous "party jollof" smokiness.\n\n**Prep:** 10 min · **Cook:** 35 min\n\n### Equipment:\n\n* Blender\n* Heavy 28 cm pot with tight lid\n* Foil\n\n### Ingredients:\n\n**For the pepper base:**\n\n* 400 g ripe plum tomatoes (about 5)\n* 2 red peppers (about 300 g), deseeded\n* 1–2 scotch bonnet chillies, stems removed\n* 1 medium onion (about 150 g), quartered\n\n**For the rice:**\n\n* 100 ml vegetable oil\n* 1 medium onion (about 150 g), thinly sliced\n* 70 g tomato paste\n* 2 tsp (10 ml) curry powder\n* 1 tsp (5 ml) dried thyme\n* 2 bay leaves\n* 2 chicken stock cubes, crumbled\n* 1 tsp (5 ml) salt, or to taste\n* 500 g long-grain parboiled rice\n* 500 ml chicken stock, hot, plus up to 100 ml extra\n* 30 g butter\n* 1 tomato, sliced, and 1/2 onion in rings, to garnish (optional)\n\n### Instructions:\n\n1. Blend the tomatoes, peppers, scotch bonnet and quartered onion until completely smooth.\n2. Rinse the rice in several changes of water until it runs clear; drain well.\n3. Heat the oil in the pot over medium heat. Fry the sliced onion for 2 minutes until soft.\n4. Add the tomato paste and fry for 3 minutes, stirring constantly, until brick red and the raw taste is gone.\n5. Pour in the blended base with the curry powder, thyme, bay leaves, stock cubes and salt and cook uncovered over medium-high heat for 10 minutes, stirring often, until reduced by half and the oil floats on top.\n6. Stir in the rice until coated, then pour in 500 ml hot stock so it only just covers the rice.\n7. Cover with a sheet of foil, then the lid, to trap the steam. Reduce to the lowest heat and cook for 15 minutes without stirring.\n8. Check the rice. If it is still firm, sprinkle over 50–100 ml hot stock, cover and cook for 2 minutes more until the grains are tender but separate.\n9. Add the butter and, for a smoky flavour, turn the heat to medium for the last 2 minutes to lightly scorch the base without stirring. Fluff with a fork, discard the bay leaves, and garnish.\n\n### Tips:\n\n* Use long-grain parboiled rice; it stays separate. Basmati works but needs about 25% less liquid.\n* Reducing the pepper base properly is what prevents a sour, watery jollof.\n* Scotch bonnets are very hot; use one for medium heat.\n\n### Make ahead and storage:\n\n* Keeps 4 days in the fridge; reheat covered with a splash of water until steaming.\n* Freezes for 2 months.\n\n### To serve:\n\n* With fried plantain, grilled chicken and a simple salad.\n\n### Variations:\n\n* Cook the rice with chicken stock made from poached chicken thighs; serve the thighs on top, grilled for 5 minutes until charred.\n* For a vegetarian version, use vegetable stock and a handful of diced carrots and green beans stirred in with the rice.\n* Smoked jollof: finish the pot over a very low flame for an extra 5 minutes with the lid on for a deeper smoky crust.',
    servings: 6,
    slug: "jollof-rice",
    time: 45,
    prepTime: 10,
    cookTime: 35,
    cuisines: [18], // West African
    categories: [10], // Sides
  },
  {
    id: 94,
    title: "Pav Bhaji",
    description:
      "An Indian street food dish with spiced mashed vegetables and bread rolls.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/pav-bhaji.webp"),
    content:
      "Pav bhaji is Mumbai's street food: a buttery, spiced mash of vegetables cooked on a hot griddle and scooped up with soft bread rolls toasted in more butter. The vegetables are boiled until very soft, then mashed with the onion and tomato base on the pan so the bhaji is thick and rich but still textured. A squeeze of lemon and raw onion at the end lift it.\n\n**Prep:** 10 min · **Cook:** 30 min\n\n### Equipment:\n\n* Large heavy 28 cm frying pan or tawa\n* Potato masher\n* Pressure cooker (optional)\n\n### Ingredients:\n\n**For the bhaji:**\n\n* 3 medium potatoes (about 400 g), peeled and cubed\n* 150 g cauliflower florets\n* 100 g green peas, fresh or frozen\n* 1 carrot (about 100 g), chopped\n* 80 g butter, divided\n* 1 large onion (about 180 g), finely chopped\n* 1 green pepper (about 150 g), finely chopped\n* 1 tbsp (15 g) ginger-garlic paste\n* 3 medium tomatoes (about 300 g), finely chopped\n* 2–3 tbsp (15–20 g) pav bhaji masala\n* 1 tsp (5 ml) Kashmiri chilli powder\n* 1/2 tsp (2.5 ml) turmeric\n* 1 tsp (5 ml) salt, or to taste\n* 200–300 ml hot water\n* 1 lemon, juiced\n\n**To serve:**\n\n* 8 pav (soft bread rolls)\n* 40 g butter, plus a pinch of pav bhaji masala\n* 1 red onion, finely chopped\n* 3 tbsp (45 ml) chopped fresh coriander\n* 1 lemon, cut into wedges\n\n### Instructions:\n\n1. Boil the potatoes, cauliflower, peas and carrot in salted water for 12–15 minutes until very soft (or pressure-cook for 3 whistles). Drain and mash roughly.\n2. Meanwhile, melt 50 g butter in the pan over medium heat. Fry the onion for 4–5 minutes until translucent.\n3. Add the ginger-garlic paste and cook for 1 minute, then add the pepper and cook for 3 minutes until softened.\n4. Add the tomatoes and cook for 5 minutes, mashing with the masher, until they break down completely.\n5. Stir in the pav bhaji masala, chilli powder, turmeric and salt and cook for 1 minute until fragrant.\n6. Add the mashed vegetables and 200 ml hot water and mash everything together firmly for 3 minutes until fairly smooth.\n7. Simmer for 6–8 minutes, stirring and mashing, adding more water if needed, until thick and spoonable. Finish with the remaining 30 g butter, lemon juice and half the coriander.\n8. Slice the pav horizontally, leaving one side hinged. Melt the 40 g butter on a griddle with a pinch of masala and toast the pav for 30–60 seconds per side until golden and crisp.\n9. Serve the bhaji hot with a knob of butter, chopped onion, coriander, lemon wedges and the toasted pav.\n\n### Tips:\n\n* Mash on the pan rather than blending, which makes it gluey.\n* A good packaged pav bhaji masala (e.g. Everest or MDH) is the backbone of the flavour.\n* Beetroot (about 50 g, boiled) gives the traditional red colour.\n\n### Make ahead and storage:\n\n* Bhaji keeps 3 days in the fridge and freezes for a month; loosen with hot water when reheating.\n\n### Variations:\n\n* Add 100 g paneer, cubed and pan-fried until golden, for a heartier version (paneer pav bhaji).\n* Make a cheese pav bhaji by finishing each serving with 20 g grated cheese melted on top.\n* For a milder dish, halve the chilli powder and use only 2 tbsp masala.\n\n### To serve:\n\n* Serve the bhaji in wide bowls, with the toasted pav alongside for dipping, and a cold lassi or masala soda.",
    servings: 4,
    slug: "pav-bhaji",
    time: 40,
    prepTime: 10,
    cookTime: 30,
    cuisines: [4], // Indian
    categories: [3, 31], // Dinner, Vegetarian
  },
  {
    id: 95,
    title: "Tteokbokki",
    description: "Korean spicy rice cakes in a sweet and spicy sauce.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/tteokbokki.webp"),
    content:
      "Tteokbokki is Korea's favourite street snack: chewy cylinder rice cakes and fish cakes simmered in a glossy, sweet and fiery gochujang sauce. A proper anchovy and kelp stock gives the sauce depth that water alone can't. The sauce reduces until it coats the rice cakes like a glaze, so stir often and don't wander off.\n\n**Prep:** 5 min · **Cook:** 25 min\n\n### Equipment:\n\n* 28 cm wide, shallow pan or sauté pan\n* Small saucepan for the stock\n* Wooden spoon or spatula\n\n### Ingredients:\n\n**For the stock:**\n\n* 10 x 10 cm piece of dried kelp (dashima)\n* 8 large dried anchovies, heads and guts removed\n* 700 ml water\n\n**For the tteokbokki:**\n\n* 500 g garae-tteok (cylinder rice cakes)\n* 200 g Korean fish cakes (eomuk), cut into triangles or strips\n* 2 hard-boiled eggs, peeled (optional)\n* 3 spring onions, cut into 5 cm lengths\n* 1 tsp (3 g) toasted sesame seeds\n\n**For the sauce:**\n\n* 3 tbsp (about 50 g) gochujang\n* 1 tbsp (7 g) gochugaru (Korean chilli flakes)\n* 1 1/2 tbsp (20 g) sugar\n* 1 tbsp (15 ml) rice or corn syrup (or honey)\n* 1 tbsp (15 ml) soy sauce\n* 2 garlic cloves, minced\n\n### Instructions:\n\n1. If the rice cakes are refrigerated or frozen and hard, soak them in warm water for 10 minutes while you make the stock; separate any that are stuck together.\n2. Simmer the kelp and anchovies in the 700 ml water in a small pan for 10 minutes, then strain; you need about 600 ml.\n3. Mix the sauce ingredients together in a small bowl.\n4. Pour the stock into the wide pan and bring to the boil over medium-high heat. Stir in the sauce until it dissolves.\n5. Add the drained rice cakes and simmer for 5 minutes, stirring frequently so they don't stick to the bottom.\n6. Add the fish cakes and eggs and simmer for 5–7 minutes, stirring and spooning sauce over the eggs, until the rice cakes are soft and chewy all the way through and the sauce has reduced to a thick glaze.\n7. Stir in the spring onions and cook for 1 minute until just wilted.\n8. Scatter with sesame seeds and serve immediately, while the rice cakes are at their softest.\n\n### Tips:\n\n* Fish cakes vary in saltiness; taste the sauce before adding more soy sauce.\n* Fresh rice cakes only need 2–3 minutes less cooking; frozen ones need soaking.\n* The sauce thickens fast as the starch releases from the rice cakes. Add 50 ml water if it gets too thick.\n* To cut the heat, use 2 tbsp gochujang and skip the gochugaru; for more, add another tablespoon of gochugaru.\n* In a rush, use 600 ml water with 1 tsp dashi powder in place of the anchovy stock.\n\n### Make ahead and storage:\n\n* Best eaten immediately; rice cakes harden in the fridge. Keep leftovers 2 days and reheat with a splash of water until soft again.\n\n### Variations:\n\n* Rabokki: add a block of instant ramen noodles for the last 4 minutes of simmering.\n* Cheese tteokbokki: top with grated mozzarella and cover for 1 minute to melt.\n* Add cabbage wedges and sliced onion with the fish cakes for extra sweetness.\n\n### To serve:\n\n* Eat hot, straight from the pan, with kimchi, fried dumplings (mandu) or a fried egg on the side.",
    servings: 4,
    slug: "tteokbokki",
    time: 30,
    prepTime: 5,
    cookTime: 25,
    cuisines: [10], // Korean
    categories: [11], // Snacks
  },
  {
    id: 96,
    title: "Empanadas",
    description: "Savory pastries filled with meat, cheese, or vegetables.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/empanadas.webp"),
    content:
      "These Argentine baked empanadas hold a juicy, cumin- and paprika-spiced beef filling with onion, green olives and hard-boiled egg, sealed with the traditional braided repulgue edge. Buying ready-made baking discs keeps this to 45 minutes, and the filling is cooled before wrapping so the pastry stays crisp. The filling should be moist but never runny.\n\n**Prep:** 8 min · **Cook:** 27 min · **Rest:** 10 min\n\n### Equipment:\n\n* 28 cm frying pan\n* Baking tray lined with baking paper\n* Pastry brush\n\n### Ingredients:\n\n* 12 empanada pastry discs (tapas para empanadas, about 12–13 cm, for baking), thawed if frozen\n* 2 eggs, for hard-boiling\n* 1 egg, beaten, with 1 tbsp (15 ml) milk, for egg wash\n\n**For the filling:**\n\n* 2 tbsp (30 ml) olive oil or 30 g lard\n* 2 medium onions (about 300 g), finely chopped\n* 1/2 red pepper (about 75 g), finely chopped\n* 500 g minced beef (or hand-cut beef in 5 mm dice)\n* 1 tbsp (15 ml) sweet paprika\n* 1 tsp (5 ml) ground cumin\n* 1 tsp (5 ml) dried oregano\n* 1/2 tsp (2.5 ml) chilli flakes (ají molido)\n* 1 tsp (5 ml) salt\n* 1/2 tsp (2.5 ml) black pepper\n* 4 spring onions, green parts sliced\n* 60 g pitted green olives, chopped\n\n### Instructions:\n\n1. Put the eggs in boiling water for 10 minutes, cool in cold water, peel and chop. Take the discs out of the fridge so they don't crack.\n2. Heat the oil in the frying pan over medium heat and cook the onions and red pepper for 5 minutes until soft and translucent.\n3. Add the beef, raise the heat to high and cook for 5 minutes, breaking it up, until no longer pink and the juices have evaporated.\n4. Stir in the paprika, cumin, oregano, chilli, salt and pepper and cook for 2 minutes. The filling should be moist but not runny; spoon off excess fat.\n5. Remove from the heat, stir in the spring onions, then spread on a tray and cool for 10 minutes (warm filling softens the pastry). Preheat the oven to 200°C (180°C fan).\n6. Place a disc in your palm, add about 2 tbsp of filling, a spoonful of chopped egg and a few olives, and moisten the edge with a wet finger.\n7. Fold in half and press the edges firmly together. Make the repulgue by folding the edge over itself in small, overlapping braids, working from one corner to the other.\n8. Arrange on the lined tray, 3 cm apart, and brush with egg wash.\n9. Bake for 15 minutes until deep golden and crisp, turning the tray after 8 minutes. Cool for 3 minutes before eating, as the filling is very hot.\n\n### Tips:\n\n* Cool the filling completely, or the steam makes the pastry soggy and the empanadas leak.\n* Don't overfill; leave a 1 cm border to seal.\n* Use pastry discs labelled \"for baking\" (para horno), which are thicker than the ones for frying.\n\n### Make ahead and storage:\n\n* Assembled, unbaked empanadas freeze for 2 months; bake from frozen at 200°C (180°C fan) for 22 minutes.\n* Baked ones keep 3 days in the fridge; reheat at 180°C (160°C fan) for 10 minutes.\n\n### Variations:\n\n* Add 1 tsp sugar and a few raisins for a sweet-savoury filling.\n* Make chicken (pollo) empanadas with shredded chicken, onion and cheese.",
    servings: 6,
    slug: "empanadas",
    time: 45,
    prepTime: 8,
    cookTime: 27,
    cuisines: [25], // Argentine
    categories: [7, 32], // Appetisers, Dumplings
  },
  {
    id: 97,
    title: "Hummus",
    description: "A creamy dip made from blended chickpeas, tahini, and lemon.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/hummus.webp"),
    content:
      "This Levantine-style hummus is extra smooth because the chickpeas are briefly simmered with bicarbonate of soda, and the tahini is whipped with lemon juice and ice water before the chickpeas go in. The result is pale, airy and fluffy rather than dense. A good tahini and a long blend are what make the difference.\n\n**Prep:** 5 min · **Cook:** 10 min\n\n### Equipment:\n\n* Food processor\n* Saucepan\n* Rubber spatula\n\n### Ingredients:\n\n* 2 tins (400 g each) chickpeas, drained and rinsed (about 480 g drained)\n* 1/2 tsp (2.5 g) bicarbonate of soda\n* 120 g good-quality tahini, well stirred\n* 60 ml fresh lemon juice (about 1 1/2 lemons)\n* 1 garlic clove, peeled\n* 1 tsp (6 g) salt\n* 1/2 tsp (2.5 ml) ground cumin\n* 80–100 ml ice-cold water\n\n**To serve:**\n\n* 2 tbsp (30 ml) extra-virgin olive oil\n* 1/2 tsp (2.5 ml) sweet paprika or sumac\n* 1 tbsp (15 ml) chopped parsley\n* Warm pitta bread\n\n### Instructions:\n\n1. Put the chickpeas and bicarbonate of soda in a saucepan, cover with water by 3 cm and simmer for 8 minutes until very soft and the skins start to float. Drain and rinse under cold water.\n2. Meanwhile, blend the lemon juice, garlic and salt in the food processor for 30 seconds and leave for 2 minutes to mellow the garlic.\n3. Add the tahini and cumin and process for 30 seconds; it will thicken and seize.\n4. With the motor running, drizzle in 2–3 tbsp ice water until the tahini mixture is smooth, pale and creamy.\n5. Add the drained chickpeas (set aside a few for garnish) and process for 3–4 minutes, scraping down the sides halfway, until completely smooth.\n6. With the motor running, add more ice water a tablespoon at a time until the hummus is light and fluffy. Taste and adjust salt and lemon.\n7. Spread in a shallow bowl and swirl a well in the centre with the back of a spoon. Drizzle with olive oil, dust with paprika, scatter with parsley and the reserved chickpeas, and serve with warm pitta.\n\n### Tips:\n\n* Ice-cold water is the secret to a pale, fluffy texture; keep it in the freezer for 10 minutes before using.\n* If you have time, peel the chickpeas by pinching off the skins for an even silkier result.\n* Use fresh tahini; old tahini tastes bitter and makes the hummus gritty.\n\n### Make ahead and storage:\n\n* Keeps 5 days in a covered container in the fridge, with a thin layer of oil on top. Stir and let it come up to room temperature before serving.\n* Freezes for 2 months; thaw in the fridge and stir in a splash of water.\n\n### Variations:\n\n* Blend in 1 roasted red pepper or 1 roasted beetroot for colour.\n* Top with spiced minced lamb, pine nuts or whole chickpeas warmed in cumin and olive oil.\n\n### To serve:\n\n* Serve at room temperature, with warm pitta, raw vegetables, olives and pickles as part of a mezze spread.\n* For a more rustic version, skip the final blending time and leave some texture.\n\n### Troubleshooting:\n\n* Grainy hummus: the chickpeas were under-cooked or the processor ran too briefly. Blend for 2 minutes longer, adding a tablespoon of ice water.\n* Too thick: add ice water a tablespoon at a time with the motor running.\n* Bitter or harsh: reduce the garlic or use a milder tahini.",
    servings: 6,
    slug: "hummus",
    time: 15,
    prepTime: 5,
    cookTime: 10,
    cuisines: [12], // Lebanese
    categories: [10, 29, 31, 34], // Sides, Dips and Sauces, Vegetarian, Beans and Lentils
  },
  {
    id: 98,
    title: "Coconut Curry",
    description:
      "A rich and flavorful curry made with coconut milk and spices.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/coconut-curry.webp"),
    content:
      "This Thai red coconut curry simmers tender chicken and vegetables in a fragrant sauce of red curry paste, coconut milk, fish sauce and palm sugar, finished with lime and Thai basil. Frying the paste in the separated coconut cream is the key technique: it cooks out the raw edge of the chillies and lets the oil carry the flavour. Balance salty, sweet, sour and hot at the end.\n\n**Prep:** 15 min · **Cook:** 30 min\n\n### Equipment:\n\n* 28 cm wok or deep frying pan\n* Rice cooker or saucepan for the rice\n\n### Ingredients:\n\n* 600 g boneless, skinless chicken thighs, cut into 3 cm pieces\n* 2 x 400 ml tins full-fat coconut milk (do not shake)\n* 50–60 g Thai red curry paste\n* 1 tbsp (15 ml) neutral oil\n* 2 tbsp (30 ml) fish sauce\n* 15 g palm sugar or light brown sugar\n* 4 makrut lime leaves, torn\n* 1 red pepper (about 150 g), cut into strips\n* 150 g green beans, cut into 4 cm lengths\n* 1 small courgette (about 150 g) or 100 g bamboo shoots, sliced\n* 150 ml chicken stock or water\n* 1 tbsp (15 ml) lime juice\n* A large handful (about 15 g) Thai basil leaves\n* 1 red chilli, sliced, to garnish (optional)\n* 300 g jasmine rice, to serve\n\n### Instructions:\n\n1. Start the rice: rinse 300 g jasmine rice, cover with 450 ml water, bring to the boil, cover and cook on the lowest heat for 12 minutes, then rest for 10 minutes off the heat.\n2. Open the coconut milk without shaking and spoon about 150 ml of the thick cream from the top into a bowl; set the rest aside.\n3. Heat the oil and coconut cream in the wok over medium-high heat. Simmer, stirring, for 3–4 minutes until the cream thickens and small droplets of oil separate.\n4. Add the curry paste and fry for 2 minutes, pressing it into the oil, until it darkens and smells very fragrant.\n5. Add the chicken and stir to coat in the paste. Cook for 3–4 minutes until the outside is no longer pink.\n6. Pour in the remaining coconut milk and the stock, add the lime leaves, fish sauce and sugar, and bring to a gentle simmer. Cook for 8 minutes, stirring now and then.\n7. Add the pepper, beans and courgette and simmer for 5–6 minutes until the vegetables are just tender and the chicken is cooked through (75°C in the centre).\n8. Remove from the heat and stir in the lime juice and half the basil. Taste and adjust: more fish sauce for salt, sugar for sweetness, lime for sourness.\n9. Serve over the jasmine rice, scattered with the remaining basil and chilli.\n\n### Tips:\n\n* Don't shake the tins; the thick cream on top is needed for frying the paste.\n* Curry pastes vary hugely in heat and saltiness. Start with 50 g and add more at the end.\n* Keep the simmer gentle; boiling hard can split the coconut milk.\n\n### Make ahead and storage:\n\n* Keeps 3 days in the fridge; the flavour deepens overnight. Reheat gently and add the lime and basil fresh.\n* Freezes for 2 months without the vegetables.\n\n### Variations:\n\n* Replace the chicken with raw prawns (add for the last 3 minutes), firm tofu or aubergine.\n* For a green curry, use green curry paste and add a few Thai aubergines.\n\n### To serve:\n\n* With steamed jasmine rice and wedges of lime; a cucumber salad cuts the richness well.",
    servings: 4,
    slug: "coconut-curry",
    time: 45,
    prepTime: 15,
    cookTime: 30,
    cuisines: [6], // Thai
    categories: [3], // Dinner
  },
  {
    id: 99,
    title: "Japchae",
    description: "A stir-fried Korean noodle dish with vegetables and beef.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/japchae.webp"),
    content:
      "Japchae is the glossy Korean celebration dish of chewy sweet potato starch noodles tossed with stir-fried beef and colourful vegetables in a sweet soy and sesame dressing. Each vegetable is cooked on its own so its colour and texture stay distinct, and the noodles are seasoned while hot so they absorb the sauce. It is served warm or at room temperature.\n\n**Prep:** 15 min · **Cook:** 20 min\n\n### Equipment:\n\n* Large pot for the noodles\n* 30 cm non-stick frying pan or wok\n* Kitchen scissors\n\n### Ingredients:\n\n* 250 g dangmyeon (Korean sweet potato starch noodles)\n* 200 g beef sirloin or ribeye, cut into thin 5 cm strips\n* 150 g fresh shiitake mushrooms, sliced\n* 1 medium onion (about 150 g), thinly sliced\n* 1 carrot (about 120 g), julienned\n* 1 red pepper (about 150 g), thinly sliced\n* 200 g spinach\n* 4 spring onions, cut into 5 cm lengths\n* 3 tbsp (45 ml) neutral oil, divided\n* 1 tbsp (8 g) toasted sesame seeds\n* Salt\n\n**For the beef marinade:**\n\n* 1 tbsp (15 ml) soy sauce\n* 1 tsp (4 g) sugar\n* 1 tsp (5 ml) sesame oil\n* 1 garlic clove, minced\n\n**For the sauce:**\n\n* 5 tbsp (75 ml) soy sauce\n* 2 1/2 tbsp (30 g) sugar\n* 2 tbsp (30 ml) toasted sesame oil\n* 2 garlic cloves, minced\n* 1/4 tsp (1 ml) black pepper\n\n### Instructions:\n\n1. Toss the beef with the marinade ingredients and set aside. Mix the sauce ingredients in a small bowl, stirring until the sugar dissolves.\n2. Bring a large pot of water to the boil. Blanch the spinach for 30 seconds, lift out, rinse under cold water, squeeze dry and season with a pinch of salt and 1/2 tsp of the sauce.\n3. Add the noodles to the same water and boil for 6–7 minutes until soft and chewy but not mushy. Drain, rinse briefly, and snip 2–3 times with scissors into manageable lengths.\n4. Toss the hot noodles with 2 tbsp of the sauce and set aside.\n5. Heat 1 tbsp oil in the frying pan over medium-high heat. Stir-fry the onion and carrot together with a pinch of salt for 2–3 minutes until just tender; transfer to a large bowl.\n6. Cook the pepper for 1 minute with a pinch of salt, then the mushrooms for 2–3 minutes until golden. Add both to the bowl.\n7. Add 1 tbsp oil and stir-fry the beef for 2 minutes over high heat until just cooked through; add to the bowl.\n8. Add the noodles to the pan with the remaining oil and 3 tbsp of sauce and stir-fry for 2 minutes until glossy and hot.\n9. Return everything to the pan with the spinach and spring onions, toss for 1 minute, taste and add sauce if needed. Sprinkle with sesame seeds.\n\n### Tips:\n\n* Cook the vegetables separately for even colour; they are mixed at the end.\n* Sweet potato noodles stay chewy and don't clump. Do not overcook them or they turn soft.\n* Season the noodles while still hot; they absorb flavour best then.\n\n### Make ahead and storage:\n\n* Keeps 3 days in the fridge. Reheat in a pan with a splash of water; the noodles firm up when cold.\n\n### Variations:\n\n* For a vegetarian version, omit the beef and double the mushrooms, adding fried tofu.\n* Top with a thin egg strip (jidan) made from 2 beaten eggs fried in a thin sheet and sliced.",
    servings: 4,
    slug: "japchae",
    time: 35,
    prepTime: 15,
    cookTime: 20,
    cuisines: [10], // Korean
    categories: [3, 27], // Dinner, Noodles
  },
  {
    id: 100,
    title: "Jjajangmyeon",
    description:
      "Korean-Chinese noodles topped with a savory black bean sauce.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/jjajangmyeon.webp"),
    content:
      "Jjajangmyeon is the Korean-Chinese noodle classic of thick wheat noodles smothered in a savoury-sweet black bean sauce of fried chunjang paste, pork belly, onion, courgette and potato. Frying the chunjang in oil first removes its bitterness and gives the sauce its glossy depth. Eat it hot with cucumber and pickled radish to cut the richness.\n\n**Prep:** 15 min · **Cook:** 25 min\n\n### Equipment:\n\n* 28–30 cm wok or deep frying pan\n* Small frying pan\n* Large pot for the noodles\n\n### Ingredients:\n\n* 600 g fresh jjajangmyeon noodles (or fresh udon or thick wheat noodles)\n* 100 g chunjang (Korean black bean paste)\n* 5 tbsp (75 ml) neutral oil, divided\n* 300 g pork belly or shoulder, cut into 1.5 cm cubes\n* 1 tsp (3 g) grated ginger\n* 2 garlic cloves, minced\n* 2 large onions (about 400 g), cut into 1.5 cm dice\n* 1 courgette (about 250 g), cut into 1.5 cm dice\n* 1 medium potato (about 200 g), peeled and cut into 1.5 cm dice\n* 150 g white cabbage, cut into 1.5 cm pieces (optional)\n* 1 tbsp (15 ml) oyster sauce\n* 1 tbsp (12 g) sugar\n* 500 ml water or chicken stock\n* 2 tbsp (16 g) potato starch mixed with 4 tbsp (60 ml) cold water\n* 1 tsp (5 ml) sesame oil\n\n**To serve:**\n\n* 1/2 cucumber, julienned\n* Danmuji (yellow pickled radish) or kimchi\n\n### Instructions:\n\n1. Heat 3 tbsp oil in the small frying pan over medium-low heat. Add the chunjang and fry for 3 minutes, stirring constantly, until it loosens, smells nutty and the oil turns glossy. Transfer to a bowl, leaving the oil behind.\n2. Heat the remaining 2 tbsp oil in the wok over medium-high heat. Add the pork and cook for 4 minutes until golden and some fat has rendered.\n3. Add the ginger and garlic for 30 seconds, then the potato and cook for 3 minutes.\n4. Add the onions, courgette and cabbage and stir-fry for 4 minutes until the onion softens and turns translucent.\n5. Push the vegetables aside, add the fried chunjang and its oil, and stir for 1 minute to coat everything.\n6. Add the oyster sauce, sugar and water, bring to the boil, reduce the heat and simmer for 6 minutes until the potato is tender.\n7. Meanwhile, boil the noodles in a large pot following the packet (usually 3–4 minutes) until chewy, drain and rinse briefly.\n8. Stir the starch slurry, pour it into the sauce and stir for 1 minute until glossy and thickened. Stir in the sesame oil.\n9. Divide the noodles among 4 bowls, ladle over the sauce and top with cucumber. Mix at the table and eat with danmuji.\n\n### Tips:\n\n* Fry the chunjang properly; skipping this step leaves the sauce bitter.\n* Cut the vegetables to a uniform size so they cook evenly.\n* Stir the starch slurry just before adding as it settles.\n\n### Make ahead and storage:\n\n* The sauce keeps 4 days in the fridge and freezes for 2 months; reheat and cook fresh noodles.\n\n### Variations:\n\n* Use seafood (squid and prawns) in place of pork for jjajang with seafood.\n* Serve the sauce over rice (jjajangbap) with a fried egg on top.\n\n### To serve:\n\n* Serve in wide bowls with the sauce on top, so each diner can mix at the table. Pickled yellow radish and raw onion dipped in extra chunjang are the traditional sides.",
    servings: 4,
    slug: "jjajangmyeon",
    time: 40,
    prepTime: 15,
    cookTime: 25,
    cuisines: [10], // Korean
    categories: [3, 27], // Dinner, Noodles
  },
  {
    id: 101,
    title: "Rice Waffles with Ketchup",
    description:
      "Crunchy rice waffles topped with ketchup and fresh toppings for a quick, light snack.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/rice-waffles-with-ketchup.webp"),
    content:
      "These rice waffles with ketchup are a no-cook snack ready in 5 minutes, for when you want something crunchy and savoury and light. Plain puffed rice waffles stay crisp only for a few minutes once topped, so assemble them just before eating. Sliced cucumber adds freshness and a little cheese makes them more filling.\n\n**Prep:** 5 min\n\n### Equipment:\n\n* Chopping board and sharp knife\n* Baking tray (only for the warm version)\n\n### Ingredients:\n\n* 4 plain rice waffles (about 40 g in total)\n* 60 g ketchup\n* 40 g mild cheese such as Gouda or Cheddar, thinly sliced or grated (optional)\n* 1/2 small cucumber (about 80 g), thinly sliced\n* 1 tbsp (15 ml) chopped chives or spring onion\n* Pinch of black pepper or dried oregano\n\n### Instructions:\n\n1. Lay the rice waffles in a single layer on a plate or board. Slice the cucumber as thinly as you can, about 2 mm, so it sits flat and doesn't make the base slide.\n2. Spread about 15 g of ketchup evenly over each waffle with the back of a spoon, leaving a 5 mm border so it doesn't drip.\n3. If using cheese, lay it on top of the ketchup in a thin, even layer. For a warm version, preheat the oven to 180°C (160°C fan), put the waffles on a baking tray and bake for 3–4 minutes until the cheese melts and just starts to bubble at the edges.\n4. Arrange the cucumber slices on top, slightly overlapping, in a single layer.\n5. Scatter with the chives and finish with a pinch of black pepper or oregano.\n6. Serve immediately, before the waffles soften, within 2 minutes of assembling.\n\n### Tips:\n\n* Use thick ketchup, not a runny one, or the waffles go soft quickly.\n* A thin smear of cream cheese or hummus under the ketchup acts as a moisture barrier if you need to assemble 10 minutes ahead.\n* Pat the cucumber slices dry with kitchen paper so they don't add water to the waffle.\n* Choose unsalted or lightly salted waffles, as ketchup and cheese already bring salt.\n\n### Make ahead and storage:\n\n* Not suited to storing once topped. Keep prepared toppings (sliced cucumber, grated cheese, chopped chives) separate in the fridge for up to a day and assemble when needed.\n* Unopened rice waffles keep for months, but once opened, close the bag tightly so they stay crisp.\n\n### Variations:\n\n* Swap the cucumber for sliced cherry tomatoes, radishes or avocado.\n* Add a few slices of turkey or ham for a more filling lunchtime snack.\n* Spread with a thin layer of cottage cheese before the ketchup, and sprinkle with paprika instead of pepper.\n* For kids, cut the waffles in half and let them add their own toppings.\n\n### To serve:\n\n* Serve on a board as a light lunch or after-school snack, with a handful of cherry tomatoes or carrot sticks on the side.\n* For a fuller plate, serve two waffles per person alongside a bowl of soup.\n\n### Troubleshooting:\n\n* Waffles go soft quickly: the ketchup layer is too thick or they were topped too early. Spread it thin and assemble at the last minute.\n* Cheese doesn't melt: use a thinner slice or grated cheese and bake for 1 minute longer.",
    servings: 2,
    slug: "rice-waffles-with-ketchup",
    time: 5,
    prepTime: 5,
    cookTime: 0,
    cuisines: [23], // Polish
    categories: [11], // Snacks
  },
  {
    id: 102,
    title: "Full English Breakfast",
    description:
      "A hearty British fry-up of sausages, bacon, eggs, black pudding, beans, mushrooms, tomatoes and toast.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/full-english-breakfast.webp"),
    content:
      "A full English is the classic British cooked breakfast: sausages, bacon, eggs, tomatoes, mushrooms, baked beans and toast, often with black pudding. The secret is timing and doing the slow items first: sausages go in the oven, everything else is cooked in the pan in the order of how long it takes. Everything should reach the plate hot at the same moment.\n\n**Prep:** 5 min · **Cook:** 30 min\n\n### Equipment:\n\n* Large baking tray\n* 28 cm frying pan\n* Small saucepan\n* Warm plates and a low oven to hold food\n\n### Ingredients:\n\n* 4 good-quality pork sausages (about 240 g)\n* 4 rashers of back bacon (about 120 g)\n* 4 slices of black pudding (about 100 g), optional\n* 2 large tomatoes (about 200 g), halved\n* 150 g button or chestnut mushrooms, halved or thickly sliced\n* 200 g tin baked beans\n* 2 large eggs\n* 2 slices of white or sourdough bread\n* 2 tbsp (30 ml) neutral oil or 1 tbsp oil plus 1 tbsp butter\n* 20 g butter, for the toast and mushrooms\n* Salt and black pepper\n* Brown sauce or ketchup, to serve\n\n### Instructions:\n\n1. Preheat the oven to 200°C (180°C fan) and put the plates in to warm at the bottom. Line the baking tray with foil.\n2. Prick the sausages, lay them on the tray with the tomato halves cut side up, drizzle with 1 tbsp oil, season the tomatoes and bake for 20 minutes, turning the sausages halfway, until golden and cooked through (72°C inside). Add the black pudding for the last 8 minutes.\n3. While they cook, heat 1 tbsp oil in the frying pan over medium-high heat. Fry the bacon for 3–4 minutes per side until the fat is golden and the edges crisp. Move to the oven to keep warm.\n4. In the same pan, add a knob of butter and the mushrooms and fry for 5 minutes over high heat until golden and any liquid has evaporated. Season and move them to the plates.\n5. Tip the baked beans into the small saucepan and warm over low heat for 4–5 minutes, stirring now and then until bubbling.\n6. Wipe the pan, heat a little oil over medium heat and fry the eggs for 2–3 minutes, spooning hot fat over the whites, until set with a runny yolk.\n7. Toast the bread, then butter it while hot.\n8. Divide everything between the warm plates, and serve with brown sauce or ketchup.\n\n### Tips:\n\n* Start the sausages first; they take the longest. Cook them gently so the skins don't split.\n* Keep the oven low (about 100°C) to hold the cooked bacon and eggs if you need to wait.\n* For crisper bacon, bake it on a tray at 200°C (180°C fan) for 12 minutes instead.\n* Don't salt mushrooms until the end, or they release water and steam instead of browning.\n\n### Variations:\n\n* Add fried bread, hash browns or bubble and squeak.\n* Poach the eggs instead of frying; simmer for 3 minutes in barely moving water with a splash of vinegar.\n* For a vegetarian version, use vegetarian sausages, add halloumi or a field mushroom, and skip the bacon and black pudding.\n\n### Make ahead and storage:\n\n* Cooked sausages and bacon keep for 2 days in the fridge and reheat well in a hot oven for 8 minutes.\n* Cooked eggs and toast are best fresh; baked beans keep 3 days.\n\n### To serve:\n\n* On warm plates with a mug of strong tea, and brown sauce or ketchup on the side.",
    servings: 2,
    slug: "full-english-breakfast",
    time: 35,
    prepTime: 5,
    cookTime: 30,
    cuisines: [20], // British
    categories: [1, 23], // Breakfast, Sausages
  },
  {
    id: 103,
    title: "Beef Wellington",
    description:
      "Beef fillet wrapped in mushroom duxelles, prosciutto and golden puff pastry, roasted until rosy pink inside.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/beef-wellington.webp"),
    content:
      "Beef Wellington is a centre-cut fillet of beef coated in mustard, a dry mushroom duxelles and prosciutto, then wrapped in golden puff pastry. It is a showpiece for a special occasion, and success depends on two things: cooking the duxelles until it is completely dry, and chilling well at each stage so the pastry bakes crisp, not soggy. Use a thermometer so the beef is cooked exactly as you like it.\n\n**Prep:** 45 min · **Cook:** 65 min · **Rest:** 50 min\n\n### Equipment:\n\n* Large heavy frying pan\n* Food processor\n* Baking tray lined with baking paper\n* Cling film\n* Probe or instant-read thermometer\n\n### Ingredients:\n\n**For the beef:**\n\n* 800 g centre-cut beef fillet (chateaubriand), trimmed and tied at 3 points with string\n* 1 tbsp (15 ml) neutral oil\n* 2 tbsp (30 g) English or Dijon mustard\n* Salt and black pepper\n\n**For the duxelles:**\n\n* 500 g chestnut mushrooms, trimmed\n* 25 g butter\n* 2 shallots (about 80 g), finely chopped\n* 2 garlic cloves, finely chopped\n* 4 sprigs of thyme, leaves picked\n* 50 ml dry sherry or white wine\n* 1/2 tsp (3 g) salt\n\n**For the wrap:**\n\n* 8 slices of prosciutto\n* 500 g ready-rolled all-butter puff pastry, chilled\n* 2 egg yolks, beaten with 1 tsp (5 ml) milk\n* Flaky sea salt\n\n### Instructions:\n\n1. Season the fillet all over with salt and pepper. Heat the oil in the frying pan over high heat until smoking and sear the beef for 6 minutes in total, turning, until deep brown on every side including the ends. Remove, brush all over with the mustard while hot, and cool completely for 15 minutes.\n2. Pulse the mushrooms in the food processor in two batches until finely chopped like coarse crumbs.\n3. Melt the butter in the same pan over medium-high heat, add the shallots, garlic and thyme and cook for 2 minutes. Add the mushrooms and salt and cook for 15 minutes, stirring often, until all the liquid has gone and the paste looks dry and starts to stick. Add the sherry and cook for 2 minutes until absorbed. Spread on a plate and cool for 15 minutes.\n4. Lay a large piece of cling film on the worktop. Overlap the prosciutto slices into a rectangle slightly bigger than the beef. Spread the duxelles evenly over the ham, leaving a 2 cm border.\n5. Remove the string from the beef, place it at the near edge, and roll up using the cling film to make a tight cylinder; twist the ends tight. Chill for 30 minutes.\n6. Unroll the pastry on a floured sheet of baking paper. Unwrap the beef, place in the middle, brush the edges of the pastry with egg yolk, and fold the pastry over to enclose, trimming the excess and pressing the seam closed. Turn seam side down on the lined tray and chill for 5 minutes more.\n7. Preheat the oven to 220°C (200°C fan). Brush with egg wash, score a light crisscross pattern without cutting through, and sprinkle with flaky salt.\n8. Bake for 35–40 minutes until the pastry is deep golden and the beef reaches 48°C for medium-rare in the centre (52°C for medium).\n9. Rest the Wellington on the tray for 15 minutes; the temperature will rise by about 5°C. Slice with a long serrated knife into thick slices and serve.\n\n### Tips:\n\n* Dry the duxelles thoroughly. Any moisture left makes the pastry soggy.\n* Make sure the beef is cold before wrapping, or the pastry will melt and tear.\n* If the pastry browns before the beef is ready, cover loosely with foil.\n* Use a probe thermometer; guessing is the most common cause of an overcooked fillet.\n\n### Make ahead and storage:\n\n* Assemble up to the egg-wash stage up to 24 hours ahead and keep it chilled, uncovered on a tray for the pastry to dry slightly; brush with egg wash just before baking and add 5 minutes to the cooking time.\n* Leftovers keep for 2 days in the fridge; reheat slices on a rack at 160°C (140°C fan) for 10 minutes.\n\n### To serve:\n\n* With a red wine jus, roasted potatoes and buttered greens.",
    servings: 6,
    slug: "beef-wellington",
    time: 160,
    prepTime: 45,
    cookTime: 65,
    cuisines: [20], // British
    categories: [3, 24], // Dinner, Beef
  },
  {
    id: 104,
    title: "Sticky Toffee Pudding",
    description:
      "A moist British date sponge soaked in a rich, glossy toffee sauce, served warm with cream or custard.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/sticky-toffee-pudding.webp"),
    content:
      "Sticky toffee pudding is the British classic of a moist date sponge drenched in a hot butterscotch sauce. Soaking the chopped dates in boiling water with bicarbonate of soda breaks them down so the sponge is dark, tender and almost molten. Pour over some of the sauce while the pudding is still hot so it soaks in, and serve the rest at the table.\n\n**Prep:** 20 min · **Cook:** 40 min · **Rest:** 10 min\n\n### Equipment:\n\n* 20 cm square baking tin (or 23 cm round), greased and lined\n* Medium saucepan for the sauce\n* Skewer\n\n### Ingredients:\n\n**For the pudding:**\n\n* 200 g pitted dates, roughly chopped\n* 250 ml boiling water\n* 1 tsp (5 g) bicarbonate of soda\n* 75 g unsalted butter, softened, plus extra for the tin\n* 150 g soft dark brown sugar\n* 2 large eggs\n* 175 g self-raising flour\n* 1 tsp (5 ml) vanilla extract\n* 1 tbsp (15 ml) black treacle\n* 1/4 tsp (1.5 g) salt\n\n**For the toffee sauce:**\n\n* 150 g soft dark brown sugar\n* 100 g unsalted butter\n* 200 ml double cream\n* 1 tbsp (15 ml) black treacle\n* Pinch of flaky salt\n\n### Instructions:\n\n1. Preheat the oven to 180°C (160°C fan). Grease and line the tin with baking paper.\n2. Put the dates in a bowl, pour over the boiling water, stir in the bicarbonate of soda and leave for 10 minutes until the dates are soft and the water has turned dark and foamy.\n3. Beat the butter and sugar for 3 minutes with an electric whisk until pale and fluffy. Beat in the eggs one at a time, adding a spoonful of flour if it starts to curdle.\n4. Fold in the flour and salt, then the vanilla and treacle, then the dates with their soaking liquid, until the batter is loose and well combined; it will be quite wet.\n5. Pour into the tin and bake for 30–35 minutes until risen and a skewer comes out clean.\n6. While it bakes, make the sauce: melt the butter and sugar in the saucepan over medium heat, stirring, for 2 minutes. Add the cream and treacle, bring to a gentle boil and simmer for 3–4 minutes until slightly thickened and glossy. Add the salt.\n7. Remove the pudding from the oven and prick all over with a skewer. Pour over about a third of the sauce and let it soak in for 5 minutes.\n8. Cut into 8 squares and serve warm with the remaining sauce poured on top.\n\n### Tips:\n\n* Don't skip the bicarbonate of soda; it softens the dates and gives the pudding its dark colour.\n* The batter is wet and that is correct.\n* Don't boil the sauce hard, or it can turn grainy; keep it at a gentle simmer.\n\n### Make ahead and storage:\n\n* The pudding keeps 3 days in an airtight tin, or can be frozen for 2 months. Reheat portions with sauce in the microwave for 1 minute or in the oven at 160°C (140°C fan) for 15 minutes.\n* The sauce keeps 1 week in the fridge; reheat gently with a splash of cream.\n\n### To serve:\n\n* With vanilla ice cream, clotted cream or custard.\n\n### Variations:\n\n* Make individual puddings in a greased 12-hole muffin tin and bake for 18–20 minutes.\n* Add 50 g chopped pecans to the batter or 1 tbsp whisky or brandy to the sauce.\n* Replace 50 g of the dates with prunes for a deeper flavour.",
    servings: 8,
    slug: "sticky-toffee-pudding",
    time: 70,
    prepTime: 20,
    cookTime: 40,
    cuisines: [20], // British
    categories: [15, 31], // Desserts, Vegetarian
  },
  {
    id: 105,
    title: "Scones",
    description:
      "Light, tall British scones with a soft crumb, served warm with clotted cream and strawberry jam.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/scones.webp"),
    content:
      "Scones are the English teatime classic: tall, tender, slightly crumbly rounds, best split and filled with jam and clotted cream. The key is cold butter rubbed in lightly, a soft damp dough handled as little as possible, and a very hot oven. Press the cutter straight down without twisting so the sides rise evenly.\n\n**Prep:** 15 min · **Cook:** 15 min · **Rest:** 5 min\n\n### Equipment:\n\n* 6–7 cm plain round cutter\n* Baking tray lined with baking paper\n* Pastry brush\n\n### Ingredients:\n\n* 350 g self-raising flour, plus extra for dusting\n* 1 tsp (5 g) baking powder\n* 1/4 tsp (1.5 g) salt\n* 60 g cold unsalted butter, cubed\n* 40 g caster sugar\n* 175 ml cold whole milk, plus 1 tbsp (15 ml) for brushing\n* 1 large egg, beaten, for the glaze\n* 1 tsp (5 ml) vanilla extract (optional)\n\n**To serve:**\n\n* Strawberry jam\n* Clotted cream or whipped double cream\n\n### Instructions:\n\n1. Preheat the oven to 220°C (200°C fan) and put the lined tray into the oven to heat; a hot tray helps the scones rise.\n2. Sift the flour, baking powder and salt into a large bowl. Rub in the cold butter with your fingertips for 2 minutes until the mixture looks like fine breadcrumbs. Stir in the sugar.\n3. Make a well, add the milk (and vanilla), and mix with a knife until it just comes together in a soft, slightly sticky dough. Don't overmix.\n4. Turn onto a floured surface and fold gently once or twice to bring together. Pat out to 3 cm thick; don't roll.\n5. Stamp out rounds with the floured cutter, pushing straight down without twisting. Gather the trimmings once, pat and cut again to make 8 scones in total.\n6. Place on the hot tray, upside down so the clean cut edge faces up, and rest for 5 minutes. Brush the tops with beaten egg and milk, taking care not to let it drip down the sides.\n7. Bake for 12–15 minutes until well risen and deep golden. They should sound hollow when tapped on the base.\n8. Cool on a wire rack for 5 minutes and serve warm, split, with jam and cream.\n\n### Tips:\n\n* Keep everything cold and handle the dough as little as possible for light scones.\n* A wetter dough rises better than a dry one; add 1 tbsp more milk if it feels stiff.\n* Cut straight down; twisting seals the edges and stops them rising.\n* Jam first or cream first? Devon puts cream first, Cornwall jam first; both are correct.\n\n### Make ahead and storage:\n\n* Best on the day. Keep for 2 days in an airtight tin and refresh at 160°C (140°C fan) for 5 minutes.\n* Freeze baked scones for 2 months, or freeze cut raw rounds and bake from frozen, adding 3–4 minutes.\n\n### Variations:\n\n* Fruit scones: add 75 g sultanas to the rubbed-in mix.\n* Cheese scones: omit the sugar, add 100 g grated mature Cheddar and 1/2 tsp mustard powder.\n\n### Troubleshooting:\n\n* Flat scones: the dough was too wet, the raising agent was old, or the oven was not hot enough. Check that the baking powder is fresh.\n* Tough scones: the dough was overworked. Mix only until it comes together.\n* Lopsided scones: the cutter was twisted. Press straight down and lift cleanly.",
    servings: 8,
    slug: "scones",
    time: 35,
    prepTime: 15,
    cookTime: 15,
    cuisines: [20], // British
    categories: [11, 25, 31], // Snacks, Bread, Vegetarian
  },
  {
    id: 106,
    title: "Chicken Paprikash",
    description:
      "A comforting Hungarian chicken stew in a creamy, paprika-rich sauce, traditionally served with nokedli.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/chicken-paprikash.webp"),
    content:
      "Chicken paprikash (csirkepaprikás) is Hungary's national comfort dish: chicken braised with a mountain of onion and sweet paprika, finished with sour cream to make a rosy, velvety sauce. The paprika must be added off the heat and cooked only briefly, because it burns and turns bitter quickly. Traditionally it is served with nokedli, small Hungarian dumplings, though rice or egg noodles work.\n\n**Prep:** 15 min · **Cook:** 60 min\n\n### Equipment:\n\n* Heavy 28 cm casserole or deep sauté pan with lid\n* Wooden spoon\n\n### Ingredients:\n\n* 1.2 kg bone-in, skin-on chicken thighs and drumsticks\n* 2 tbsp (30 ml) lard or sunflower oil\n* 2 large onions (about 400 g), finely diced\n* 1 green or yellow pepper (about 150 g), diced\n* 2 medium tomatoes (about 200 g), chopped\n* 3 garlic cloves, minced\n* 2 tbsp (16 g) sweet Hungarian paprika\n* 1 tsp (3 g) hot paprika (optional)\n* 400 ml chicken stock\n* 1 tsp (6 g) salt, plus more to taste\n* 1/2 tsp (2.5 ml) black pepper\n* 200 g full-fat sour cream, at room temperature\n* 1 tbsp (8 g) plain flour\n* Small handful of chopped flat-leaf parsley\n\n**To serve:**\n\n* 400 g cooked nokedli, egg noodles or rice\n\n### Instructions:\n\n1. Pat the chicken dry and season with 1 tsp salt and the pepper. Heat the lard in the casserole over medium-high heat and brown the chicken, skin side down, for 6–8 minutes until golden; turn and brown for 3 minutes. Remove to a plate, leaving the fat.\n2. Reduce the heat to medium and add the onions with a pinch of salt. Cook for 12 minutes, stirring, until very soft, translucent and pale gold; don't brown them.\n3. Add the pepper and garlic and cook for 2 minutes. Take the pot off the heat, stir in the paprika for 30 seconds, then immediately add the tomatoes and a splash of stock to stop the paprika scorching.\n4. Return to the heat, pour in the stock and scrape up any browned bits. Nestle the chicken back into the sauce, skin side up, and bring to a simmer.\n5. Cover and cook gently for 30 minutes until the chicken is tender and cooked through (75°C at the bone).\n6. Whisk the flour into the sour cream in a bowl, then stir in a ladle of hot sauce to temper it.\n7. Remove the chicken to a plate. Stir the sour cream mixture into the pot over low heat and simmer gently for 3–4 minutes without boiling until the sauce is silky and pink-orange.\n8. Return the chicken to the pot, warm for 2 minutes, taste and adjust the salt. Sprinkle with parsley and serve over the nokedli.\n\n### Tips:\n\n* Use real Hungarian sweet paprika, which is sweet and fruity, not smoked paprika.\n* Temper the sour cream and don't let the sauce boil afterwards, or it can curdle.\n* Cook the onions slowly; they thicken the sauce and provide its sweetness.\n\n### Make ahead and storage:\n\n* Keeps 3 days in the fridge; reheat gently over low heat without boiling.\n* Freeze the braise before adding the sour cream for up to 2 months.\n\n### Variations:\n\n* Use 800 g boneless chicken thighs and cut the simmering time to 20 minutes.\n* Stir in a spoonful of tomato purée for a deeper colour.",
    servings: 4,
    slug: "chicken-paprikash",
    time: 75,
    prepTime: 15,
    cookTime: 60,
    cuisines: [21], // Hungarian
    categories: [3, 18, 26], // Dinner, Chicken, Stews
  },
  {
    id: 107,
    title: "Lángos",
    description:
      "Hungarian deep-fried yeasted flatbread brushed with garlic and topped with sour cream and grated cheese.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/langos.webp"),
    content:
      "Lángos is Hungary's favourite street food: a puffy, crisp-edged fried dough rubbed with garlic water and piled with tejföl (sour cream) and cheese. A little mashed potato in the dough keeps the crumb soft and light, and the thin centre with a thicker rim gives a mix of crunchy and pillowy. Fry at a steady temperature and serve straight from the pan.\n\n**Prep:** 20 min · **Rest:** 70 min · **Cook:** 30 min\n\n### Equipment:\n\n* Large mixing bowl or stand mixer with dough hook\n* 26 cm deep frying pan or wok\n* Cooking thermometer\n* Slotted spoon or spider\n\n### Ingredients:\n\n**For the dough:**\n\n* 500 g strong white bread flour, plus extra for dusting\n* 150 g floury potato (such as Maris Piper), peeled, boiled until soft and finely mashed or riced\n* 7 g instant dried yeast\n* 1 tsp (4 g) sugar\n* 10 g fine salt\n* 300 ml lukewarm whole milk (about 37°C)\n* 2 tbsp (30 ml) sunflower oil, plus extra for oiling hands and tray\n* 1 litre sunflower oil, for frying\n\n**For the topping:**\n\n* 4 garlic cloves, crushed\n* 60 ml water\n* 1 pinch of salt\n* 300 g full-fat sour cream\n* 150 g Trappista or Gouda cheese, finely grated\n\n### Instructions:\n\n1. Boil the peeled, chopped potato for 12–15 minutes until soft, then mash until completely smooth and let it cool to lukewarm.\n2. Mix the flour, potato, yeast and sugar in a large bowl, then add the salt on the opposite side so it doesn't touch the yeast.\n3. Pour in the milk and 2 tbsp oil and knead for 8–10 minutes by hand (or 6 minutes in a mixer) until smooth, soft and elastic; the dough should be slightly sticky.\n4. Cover the bowl and leave in a warm place for 1 hour until doubled in size.\n5. Divide the dough into 6 pieces, shape each into a ball on an oiled tray and rest under a cloth for 10 minutes.\n6. Mix the garlic with the water and a pinch of salt and set aside to infuse.\n7. Heat the frying oil in the pan to 175–180°C. Line a tray with kitchen paper.\n8. With oiled hands, stretch one ball into a 20 cm round, thinner in the middle and thicker at the edges; don't use a rolling pin or it knocks out the air.\n9. Lower into the oil and fry for 1–2 minutes per side until puffed and deep golden brown. Drain on kitchen paper and repeat, keeping finished ones in a low oven.\n10. Brush each hot lángos with garlic water, spread with sour cream and scatter with cheese. Eat immediately.\n\n### Tips:\n\n* Keep the oil at a steady 175–180°C: cooler oil makes the bread greasy and heavy, hotter oil burns it before the centre cooks.\n* Leave out the potato for a chewier, more bread-like lángos.\n* Fry one at a time so the temperature doesn't drop.\n* Popular extra toppings include ham, sliced red onion or a dusting of paprika.\n\n### Make ahead and storage:\n\n* The dough can be made the day before and left to rise slowly in the fridge overnight; bring to room temperature for 30 minutes before shaping.\n* Lángos is best eaten the moment it is fried. Fried plain lángos can be reheated at 200°C (180°C fan) for 5 minutes.\n\n### Variations:\n\n* Sweet version: top with icing sugar and jam, or sugar and cinnamon.\n* Try garlic oil in place of garlic water for a richer flavour.",
    servings: 6,
    slug: "langos",
    time: 120,
    prepTime: 20,
    cookTime: 30,
    cuisines: [21], // Hungarian
    categories: [25, 11, 31], // Bread, Snacks, Vegetarian
  },
  {
    id: 108,
    title: "Käsespätzle",
    description:
      "Swabian egg noodles layered with melted mountain cheese and topped with crisp, sweet fried onions.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/kasespatzle.webp"),
    content:
      "Käsespätzle is the Swabian and Alpine comfort dish of soft egg noodles layered with melting cheese and crowned with crisp, caramelised onions. The batter is beaten until it develops bubbles, which gives springy noodles, and they are layered hot with cheese so it melts evenly. Use a strong Alpine cheese such as Emmentaler and Bergkäse for the best flavour.\n\n**Prep:** 15 min · **Rest:** 15 min · **Cook:** 30 min\n\n### Equipment:\n\n* Spätzle press, spätzle board or large-holed colander\n* Large pot for boiling\n* Ovenproof dish or large frying pan\n* Slotted spoon\n\n### Ingredients:\n\n**For the spätzle:**\n\n* 400 g plain flour\n* 4 large eggs\n* 200 ml cold water or milk, plus more if needed\n* 1 tsp (6 g) salt\n* Pinch of freshly grated nutmeg\n\n**For the cheese and onions:**\n\n* 300 g Emmentaler, Bergkäse or Gruyère, coarsely grated\n* 3 large onions (about 600 g), thinly sliced\n* 40 g butter\n* 1 tbsp (15 ml) neutral oil\n* Salt and black pepper\n* 2 tbsp (6 g) chopped chives\n\n### Instructions:\n\n1. Mix the flour, salt and nutmeg in a large bowl. Add the eggs and water and beat with a wooden spoon for 3–4 minutes until the batter is smooth, elastic and bubbles form. It should drop thickly from the spoon. Rest for 15 minutes.\n2. Meanwhile, melt the butter with the oil in the frying pan over medium heat. Add the onions with a pinch of salt and cook for 18–20 minutes, stirring often, until deeply golden and sweet. Keep warm.\n3. Preheat the oven to 120°C (100°C fan) and put the ovenproof dish in to warm. Bring a large pot of salted water to a gentle boil.\n4. Press or scrape the batter through the press directly into the simmering water in 3 batches, so the pot doesn't cool.\n5. Cook each batch for 2 minutes until they float, then lift out with a slotted spoon, drain well and tip into the warm dish.\n6. Sprinkle some cheese over each batch as you go, layering spätzle and cheese until it is all used; the heat melts the cheese. Cover loosely with foil.\n7. Return to the oven for 5 minutes, until the cheese is fully melted and stringy.\n8. Pile the onions over the top, scatter with chives and black pepper and serve straight from the dish.\n\n### Tips:\n\n* If the batter is too thick it won't pass through the holes; thin with 1–2 tbsp of water. If too thin, add 2 tbsp flour.\n* Don't skimp on the beating; the bubbles make the spätzle light.\n* Use a mix of cheeses: Emmentaler for stretch and a stronger Bergkäse for flavour.\n* Cook the onions slowly; high heat burns rather than caramelises them.\n\n### Make ahead and storage:\n\n* Cooked, plain spätzle keep 2 days in the fridge, or freeze for 2 months. Toss in hot butter, then layer with cheese.\n* Leftover käsespätzle keeps 2 days and reheats in a frying pan with a splash of water.\n\n### To serve:\n\n* With a crisp green salad dressed with vinegar, and a mug of cold lager.\n\n### Variations:\n\n* Add 150 g diced smoked bacon, fried with the onions.\n* Use half Emmentaler and half Appenzeller or Raclette cheese for a stronger flavour.\n* Top with extra grated cheese and grill for 2 minutes until bubbling.",
    servings: 4,
    slug: "kasespatzle",
    time: 60,
    prepTime: 15,
    cookTime: 30,
    cuisines: [22], // German
    categories: [3, 21], // Dinner, Pasta
  },
  {
    id: 109,
    title: "Black Forest Cake",
    description:
      "A German chocolate sponge layered with kirsch, sour cherries and whipped cream, finished with chocolate shavings.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/black-forest-cake.webp"),
    content:
      "Black Forest cake (Schwarzwälder Kirschtorte) is the German classic of chocolate sponge, kirsch-soaked sour cherries and whipped cream. The sponge is light and cocoa-rich, brushed with cherry syrup spiked with kirsch, and the cake is chilled so the layers set neatly. Use real sour cherries (morello) in a jar, not sweet or glacé cherries.\n\n**Prep:** 40 min · **Cook:** 35 min · **Rest:** 3 hours 15 min (cooling and chilling)\n\n### Equipment:\n\n* 23 cm springform tin, greased and lined\n* Electric whisk or stand mixer\n* Serrated knife\n* Palette knife and piping bag with star nozzle\n* Vegetable peeler for chocolate curls\n\n### Ingredients:\n\n**For the sponge:**\n\n* 6 large eggs, at room temperature\n* 180 g caster sugar\n* 100 g plain flour\n* 50 g cocoa powder\n* 1 tsp (5 g) baking powder\n* 1/4 tsp (1.5 g) salt\n* 50 g unsalted butter, melted and cooled\n\n**For the cherry filling:**\n\n* 680 g jar sour (morello) cherries, drained, 150 ml of the juice reserved\n* 2 tbsp (25 g) caster sugar\n* 1 tbsp (8 g) cornflour\n* 4 tbsp (60 ml) kirsch\n\n**For the cream and decoration:**\n\n* 600 ml double cream, cold\n* 3 tbsp (30 g) icing sugar\n* 1 tsp (5 ml) vanilla extract\n* 100 g dark chocolate (at least 70%), at room temperature, for curls\n* 12 fresh or drained sour cherries, to decorate\n\n### Instructions:\n\n1. Preheat the oven to 180°C (160°C fan). Grease and line the tin. Sift the flour, cocoa, baking powder and salt together twice.\n2. Whisk the eggs and sugar for 8 minutes until pale, tripled in volume and a ribbon trail stays on the surface.\n3. Fold in the dry ingredients in three additions with a large spatula, then fold in the melted butter, keeping as much air as possible.\n4. Pour into the tin and bake for 28–30 minutes until risen and springy and a skewer comes out clean. Cool in the tin for 10 minutes, then turn out and cool completely, about 45 minutes more.\n5. For the filling, simmer the reserved juice with the sugar and cornflour in a small pan for 2 minutes until thick. Add the cherries and 1 tbsp kirsch and cool.\n6. Slice the sponge into 3 even layers with the serrated knife. Mix the remaining kirsch with 4 tbsp of the cherry syrup left in the jar for brushing.\n7. Whip 400 ml cream with the icing sugar and vanilla to soft, firm peaks. Place the first sponge layer on a plate, brush with syrup, spread with a third of the cream and half the cherry filling. Repeat with the second layer; top with the final sponge, brushed with syrup.\n8. Cover the cake with a thin layer of cream and chill for 20 minutes. Use the vegetable peeler to shave curls from the chocolate, slightly warmed in your hand.\n9. Whip the remaining 200 ml cream, spread over the top and sides and pipe 12 rosettes on top. Top each with a cherry and cover the top and sides with chocolate curls.\n10. Chill for at least 2 hours, until the layers are firm, before slicing with a hot, clean knife.\n\n### Tips:\n\n* The sponge relies on air from whisking the eggs, so don't open the oven door in the first 20 minutes.\n* The cooled sponge is easier to slice if chilled for 30 minutes first.\n* Use a non-alcoholic option by replacing kirsch with cherry juice.\n* Whip the cream only to soft peaks; over-whipped cream turns grainy.\n\n### Make ahead and storage:\n\n* Bake the sponge a day ahead, wrapped tightly. The finished cake keeps 3 days in the fridge, covered.\n* Freeze unfilled sponge layers for 2 months.\n\n### Variations:\n\n* Replace the cornflour filling with kirsch-soaked cherry compote; add a layer of chocolate ganache between the layers.",
    servings: 12,
    slug: "black-forest-cake",
    time: 270,
    prepTime: 40,
    cookTime: 35,
    cuisines: [22], // German
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
  {
    id: 110,
    title: "Bratwurst with Sauerkraut",
    description:
      "Golden pan-fried German bratwurst served on a bed of sauerkraut braised with apple, onion and juniper.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/bratwurst-with-sauerkraut.webp"),
    content:
      "Bratwurst with sauerkraut is a German pub staple: pan-browned sausages served on a bed of sauerkraut braised until soft and mellow with onion, apple and juniper. Rinsing and slowly braising the kraut tones down the sharpness and brings out a gentle sweetness. Serve with grainy mustard, boiled or mashed potatoes and a cold beer.\n\n**Prep:** 10 min · **Cook:** 50 min\n\n### Equipment:\n\n* Wide, heavy saucepan or casserole with lid\n* 28 cm frying pan\n\n### Ingredients:\n\n**For the sauerkraut:**\n\n* 1 tbsp (15 ml) neutral oil or 15 g lard\n* 1 large onion (about 200 g), thinly sliced\n* 1 apple (about 150 g), peeled, cored and grated\n* 500 g sauerkraut (fresh or jarred), drained and lightly squeezed\n* 4 juniper berries, crushed\n* 2 bay leaves\n* 1 tsp (4 g) caraway seeds\n* 1 tsp (4 g) sugar\n* 150 ml dry white wine (such as Riesling) or chicken stock\n* 100 ml water\n\n**For the bratwurst:**\n\n* 4 raw bratwurst (about 400 g)\n* 1 tbsp (15 ml) neutral oil\n* 100 ml water, for the pan\n\n**To serve:**\n\n* 600 g potatoes, boiled or mashed\n* Grainy German mustard\n* Crusty bread\n\n### Instructions:\n\n1. Put the potatoes on to boil if serving with them: peel, halve, cover with salted cold water and cook for 20 minutes until tender.\n2. Heat the oil in the saucepan over medium heat and cook the onion for 5 minutes until soft and translucent. Add the apple and cook for 2 minutes.\n3. Add the sauerkraut, juniper, bay leaves, caraway and sugar and stir for 2 minutes. Pour in the wine and water.\n4. Bring to a simmer, cover and cook on low heat for 35 minutes, stirring now and then, until the kraut is soft and the liquid has almost gone. Add a splash of water if it dries out.\n5. About 20 minutes before the kraut is ready, put the sausages in the frying pan with the 100 ml water and bring to a simmer over medium heat for 5 minutes, covered, until plump.\n6. Pour off any remaining water, add the oil and brown the sausages over medium heat for 8–10 minutes, turning, until deep golden and cooked through (72°C inside).\n7. Remove the bay leaves from the sauerkraut and taste; add a pinch of sugar if it is too sharp.\n8. Serve the sausages on the kraut with potatoes, mustard and bread.\n\n### Tips:\n\n* Pre-simmering the sausages in water keeps them juicy and stops the skins from splitting.\n* Rinse jarred sauerkraut if you prefer a milder flavour.\n* A grated potato added to the kraut thickens the liquid and softens the flavour.\n\n### Make ahead and storage:\n\n* The sauerkraut tastes even better the next day and keeps 5 days in the fridge or 3 months in the freezer.\n* Cooked sausages keep 2 days; reheat in a pan.\n\n### Variations:\n\n* Replace the wine with a pale lager or apple juice, or add a few cubes of smoked bacon with the onion.\n\n### Troubleshooting:\n\n* Kraut too sour: add an extra pinch of sugar and a splash of stock, or rinse it before cooking next time.\n* Sausages split: the pan was too hot. Always simmer them first, then brown over medium heat.\n* Kraut too wet: remove the lid for the last 5 minutes to let the liquid reduce.",
    servings: 4,
    slug: "bratwurst-with-sauerkraut",
    time: 60,
    prepTime: 10,
    cookTime: 50,
    cuisines: [22], // German
    categories: [3, 23, 22], // Dinner, Sausages, Pork
  },
  {
    id: 111,
    title: "Bigos",
    description:
      "Polish hunter's stew of sauerkraut, fresh cabbage, pork, kiełbasa, wild mushrooms and prunes, slowly simmered.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/bigos.webp"),
    content:
      "Bigos is Poland's hunter's stew of sauerkraut, fresh cabbage and several kinds of meat, slow-cooked until dark, rich and tangy. It is traditionally made over several days and improves each time it is reheated. This version gets close to that depth in about 3 and a half hours, using smoked kielbasa, bacon, pork shoulder, dried mushrooms and prunes.\n\n**Prep:** 30 min · **Cook:** 3 hours\n\n### Equipment:\n\n* Large heavy 5-litre pot or Dutch oven with lid\n* Wooden spoon\n\n### Ingredients:\n\n* 30 g dried porcini or other dried mushrooms\n* 400 ml boiling water\n* 2 tbsp (30 ml) lard or oil\n* 300 g pork shoulder, cut into 3 cm cubes\n* 200 g smoked streaky bacon, diced\n* 300 g kielbasa (smoked Polish sausage), sliced into 1 cm rounds\n* 2 large onions (about 400 g), diced\n* 500 g sauerkraut, drained and roughly chopped\n* 500 g white cabbage, shredded\n* 150 g pitted prunes, halved\n* 2 tbsp (30 g) tomato paste\n* 2 tbsp (30 ml) dry red wine (optional)\n* 2 bay leaves\n* 5 allspice berries\n* 1 tsp (3 g) caraway seeds\n* 1 tsp (5 ml) sweet paprika\n* 1 tbsp (15 g) honey or sugar\n* Salt and black pepper\n\n### Instructions:\n\n1. Soak the dried mushrooms in the boiling water for 20 minutes, then lift out, chop finely and strain the liquid through a fine sieve, keeping both.\n2. Heat the lard in the pot over medium-high heat. Brown the pork in two batches for 5 minutes each until deep golden, then remove.\n3. Add the bacon and cook for 5 minutes until the fat renders, then add the kielbasa and cook for 4 minutes. Remove with a slotted spoon and add to the pork.\n4. Add the onions to the fat and cook for 8 minutes until golden. Stir in the tomato paste and paprika for 1 minute.\n5. Add the sauerkraut and cabbage, the mushrooms with their strained liquid, the wine, bay leaves, allspice, caraway and honey. Return the meat.\n6. Bring to a simmer, cover and cook on very low heat for 2 hours, stirring every 30 minutes, until the meat is tender.\n7. Add the prunes and cook, uncovered, for 30 minutes more until the stew is thick and dark. Taste and season with salt, pepper and a little more honey.\n8. Remove the bay leaves and serve hot.\n\n### Tips:\n\n* Bigos is better made a day ahead; cool it and chill overnight so the flavours meld, then reheat.\n* The sauerkraut gives the sourness; rinse it first if yours is very sharp.\n* Brown the meat well in step 2; the colour of the stew comes from it.\n* Taste near the end: sourness, sweetness and smokiness should be in balance, so adjust with honey or a splash of sauerkraut juice.\n* Add water, 50 ml at a time, if the stew gets dry during cooking.\n\n### Make ahead and storage:\n\n* Keeps up to 5 days in the fridge and freezes well for 3 months; reheat slowly with a splash of water.\n\n### To serve:\n\n* With rye bread or boiled potatoes and a small glass of cold vodka or dark beer.\n\n### Variations:\n\n* Add 200 g leftover roast meat (venison, beef or duck) in place of some of the pork.\n* For a lighter version, use fewer prunes and replace the bacon with extra kielbasa.\n* Stir in a spoonful of grated apple at the start for a gentle sweetness.",
    servings: 8,
    slug: "bigos",
    time: 210,
    prepTime: 30,
    cookTime: 180,
    cuisines: [23], // Polish
    categories: [26, 22], // Stews, Pork
  },
  {
    id: 112,
    title: "Żurek",
    description:
      "A tangy Polish sour rye soup with white sausage, smoked bacon, potatoes, marjoram and halved boiled eggs.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/zurek.webp"),
    content:
      "Żurek is Poland's sour rye soup: a tangy, smoky broth made from fermented rye starter (zakwas), smoked bacon, marjoram and garlic, finished with white sausage and halved boiled eggs. It is traditionally eaten at Easter, often served in a bread bowl. Use a good bottled zakwas from a Polish shop, and add it off the boil so the flavour stays bright.\n\n**Prep:** 15 min · **Cook:** 60 min\n\n### Equipment:\n\n* Large 4-litre soup pot with lid\n* Small saucepan for the eggs\n\n### Ingredients:\n\n* 150 g smoked bacon or smoked ribs, diced\n* 1 tbsp (15 ml) neutral oil\n* 1 large carrot (about 120 g), diced\n* 1 parsnip (about 100 g), diced\n* 1/4 celeriac or 1 celery stick (about 100 g), diced\n* 1 onion (about 150 g), halved\n* 1.5 litres chicken or pork stock\n* 400 g potatoes, peeled and cut into 2 cm cubes\n* 300 g white sausage (biała kiełbasa), whole\n* 400 ml zakwas na żurek (sour rye starter), well shaken\n* 100 ml double cream or 150 g sour cream\n* 1 tbsp (8 g) plain flour\n* 4 garlic cloves, crushed\n* 2 tsp (2 g) dried marjoram\n* 3 bay leaves\n* 5 allspice berries\n* Salt and black pepper\n* 6 eggs, for boiling\n* 2 tbsp (6 g) chopped fresh dill or parsley\n\n### Instructions:\n\n1. Heat the oil in the pot over medium heat and cook the bacon for 5 minutes until the fat renders and the edges colour.\n2. Add the carrot, parsnip, celeriac and onion and cook for 5 minutes, stirring, until they start to soften.\n3. Pour in the stock, add the bay leaves, allspice and half the marjoram and bring to a boil. Reduce to a simmer and cook for 15 minutes.\n4. Add the potatoes and whole sausage and simmer for 15 minutes until the potatoes are tender and the sausage is cooked through. Lift out the sausage, slice it into 1 cm rounds and set aside.\n5. Meanwhile, boil the eggs for 8 minutes (for a just-set yolk), cool in cold water and peel.\n6. Whisk the flour into the zakwas until smooth. Take the soup off the heat, then stir in the zakwas mixture slowly and return to the heat. Simmer gently for 10 minutes, stirring, until thickened.\n7. Stir in the garlic, the rest of the marjoram and the cream (tempered with a ladle of hot soup first). Taste and season with salt, pepper and more zakwas if you want it sourer.\n8. Discard the bay leaves and allspice, return the sausage to the pot and heat for 2 minutes.\n9. Ladle into bowls, add halved eggs and scatter with dill.\n\n### Tips:\n\n* Don't boil the soup after adding the zakwas and cream, or it may curdle.\n* Taste for sourness; some zakwas are stronger than others, so add it in 100 ml stages.\n* Use the best smoked bacon you can; it gives the soup its character.\n* Raw white sausage is traditional; use a smoked kielbasa if it is not available.\n\n### Make ahead and storage:\n\n* Tastes better the next day. Keeps 4 days in the fridge; reheat gently and don't boil. Add fresh eggs when serving.\n\n### To serve:\n\n* In hollowed-out bread rolls or with rye bread, and with a spoon of grated horseradish.\n\n### Variations:\n\n* Use smoked pork ribs in place of bacon for a heartier broth, simmering them for the full 30 minutes with the vegetables.\n* Add a handful of dried porcini, soaked in 200 ml hot water, and use the strained liquid as part of the stock.",
    servings: 6,
    slug: "zurek",
    time: 75,
    prepTime: 15,
    cookTime: 60,
    cuisines: [23], // Polish
    categories: [8, 23], // Soups, Sausages
  },
  {
    id: 113,
    title: "Lomo Saltado",
    description:
      "A Peruvian-Chinese stir-fry of soy-marinated beef, onion, tomato and ají amarillo, served with fries and rice.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/lomo-saltado.webp"),
    content:
      "Lomo saltado is Peru's best-known stir-fry: strips of beef seared in a very hot wok with red onion, tomatoes and ají amarillo, flavoured with soy sauce and vinegar, and served over chips with rice. It is a product of chifa, Peruvian-Chinese cooking. The two keys are a wok at maximum heat and cooking the beef in batches so it sears, not steams.\n\n**Prep:** 20 min · **Cook:** 25 min\n\n### Equipment:\n\n* Large wok or 30 cm frying pan\n* Baking tray (for the chips)\n* Saucepan with lid for the rice\n\n### Ingredients:\n\n**For the beef:**\n\n* 600 g beef sirloin or rump, cut into 1 cm thick strips\n* 2 tbsp (30 ml) soy sauce\n* 1 tbsp (15 ml) red wine vinegar\n* 3 garlic cloves, minced\n* 1/2 tsp (2.5 ml) ground cumin\n* 1/2 tsp (2.5 ml) black pepper\n\n**For the stir-fry:**\n\n* 3 tbsp (45 ml) vegetable oil, divided\n* 1 large red onion (about 200 g), cut into thick wedges\n* 3 tomatoes (about 300 g), cut into thick wedges\n* 1–2 tbsp (15–30 g) ají amarillo paste\n* 2 tbsp (30 ml) soy sauce\n* 1 tbsp (15 ml) red wine vinegar\n* 1 tbsp (15 ml) oyster sauce (optional)\n* 1 tbsp (15 ml) pisco (optional)\n* 1 handful (about 15 g) coriander, chopped\n* 2 spring onions, sliced\n\n**To serve:**\n\n* 700 g frozen thick-cut chips or fresh potato fries\n* 300 g long-grain rice\n\n### Instructions:\n\n1. Preheat the oven to 220°C (200°C fan) and put the chips on a tray; bake for 25 minutes, turning once. Rinse 300 g rice, cover with 450 ml water, bring to the boil, cover and cook on low for 12 minutes, then rest off the heat.\n2. Toss the beef with the first quantity of soy sauce, vinegar, garlic, cumin and pepper and leave for 10 minutes while you cut the vegetables.\n3. Heat the wok over the highest heat for 2 minutes until smoking. Add 1 tbsp oil and half the beef in a single layer. Sear for 1–2 minutes without moving, then toss for 30 seconds until browned but still pink. Remove and repeat with the second batch.\n4. Add 1 tbsp oil to the wok, add the onion and stir-fry for 2 minutes until charred at the edges but still crisp.\n5. Add the ají amarillo paste for 30 seconds, then add the tomatoes and stir-fry for 1–2 minutes until just warmed and starting to soften.\n6. Return the beef with its juices, add the second quantity of soy sauce, vinegar, oyster sauce and pisco and toss for 1 minute until the sauce is glossy and coats the meat.\n7. Fold in the chips and the coriander just before serving, so they stay slightly crisp, or pile them alongside.\n8. Serve straight away over rice, topped with spring onions.\n\n### Tips:\n\n* A very hot wok is essential. If your hob is weak, cook the beef in 3 small batches.\n* Don't salt the beef beforehand beyond the marinade; soy sauce provides enough salt.\n* Cut the vegetables into large wedges so they stay crisp and juicy.\n* Ají amarillo paste is available from Latin shops; substitute 1 tbsp mild chilli paste plus 1 tsp turmeric in a pinch.\n\n### Make ahead and storage:\n\n* Best eaten immediately. The beef and sauce keep 2 days in the fridge, but the chips will go soft.\n\n### Variations:\n\n* Use chicken thighs for pollo saltado, or portobello mushrooms for a vegetarian version.",
    servings: 4,
    slug: "lomo-saltado",
    time: 45,
    prepTime: 20,
    cookTime: 25,
    cuisines: [24], // Peruvian
    categories: [3, 24], // Dinner, Beef
  },
  {
    id: 114,
    title: "Ají de Gallina",
    description:
      "A creamy Peruvian shredded chicken stew in a mild ají amarillo, walnut and cheese sauce, served with rice.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/aji-de-gallina.webp"),
    content:
      "Ají de gallina is a Peruvian comfort dish of shredded chicken in a creamy, mildly spicy sauce of ají amarillo, bread soaked in milk, walnuts and Parmesan. The sauce is bright yellow and rich but not hot. It is traditionally served over boiled yellow potatoes with rice, a hard-boiled egg and black olives.\n\n**Prep:** 20 min · **Cook:** 55 min\n\n### Equipment:\n\n* Large saucepan for poaching\n* Blender or food processor\n* 28 cm deep frying pan or casserole\n\n### Ingredients:\n\n**For the chicken:**\n\n* 800 g boneless, skinless chicken breasts\n* 1 small onion, halved\n* 1 carrot, halved\n* 1 celery stick\n* 2 bay leaves\n* 1 litre water\n* 1 tsp (6 g) salt\n\n**For the sauce:**\n\n* 4 slices (about 100 g) white bread, crusts removed\n* 250 ml evaporated milk\n* 2 tbsp (30 ml) vegetable oil\n* 1 large onion (about 200 g), finely chopped\n* 3 garlic cloves, minced\n* 3–4 tbsp (50–60 g) ají amarillo paste\n* 1/2 tsp (2.5 ml) ground turmeric\n* 1/2 tsp (2.5 ml) ground cumin\n* 50 g walnuts, toasted\n* 40 g Parmesan, finely grated\n* 250 ml reserved chicken broth\n* Salt and black pepper\n\n**To serve:**\n\n* 800 g yellow or waxy potatoes\n* 300 g long-grain rice, cooked\n* 3 hard-boiled eggs, quartered\n* 12 black olives\n\n### Instructions:\n\n1. Put the chicken, onion, carrot, celery, bay leaves and salt in the pan with 1 litre water and bring to the boil. Reduce to a gentle simmer, cover and poach for 18–20 minutes until cooked through (75°C). Reserve 500 ml of the broth.\n2. Meanwhile, boil the potatoes in salted water for 20 minutes until tender, peel and halve them, and put the eggs in the same pot for the last 9 minutes.\n3. Soak the bread in the evaporated milk for 10 minutes until it falls apart.\n4. Lift the chicken out, cool for 5 minutes, then shred into thin strips with two forks.\n5. Heat the oil in the frying pan over medium heat and cook the onion for 8 minutes until soft and translucent. Add the garlic, ají amarillo, turmeric and cumin and cook for 5 minutes, stirring, until it darkens and loses its raw smell.\n6. Blend the soaked bread and milk with the walnuts and 250 ml of the broth until smooth, then stir into the pan.\n7. Simmer on low heat for 10 minutes, stirring often so it doesn't catch, until thick and creamy. Add more broth if too thick.\n8. Add the shredded chicken and Parmesan and cook for 3 minutes until hot. Season with salt and pepper.\n9. Serve over potato halves and rice, with egg quarters and olives.\n\n### Tips:\n\n* The sauce should coat the back of a spoon. Loosen with broth if it thickens.\n* Frozen ají amarillo paste or whole peppers blended work too. Don't use fresh chillies as a substitute.\n* Taste before adding salt; the Parmesan and olives bring salt.\n\n### Make ahead and storage:\n\n* Keeps 3 days in the fridge; reheat gently with a splash of broth. Freezes for 2 months without the potatoes and eggs.\n\n### Variations:\n\n* Use cooked turkey or leftover roast chicken to save time.\n\n### To serve:\n\n* Serve hot, in wide shallow bowls, with extra boiled potato and a few slices of fresh chilli on the side.",
    servings: 6,
    slug: "aji-de-gallina",
    time: 75,
    prepTime: 20,
    cookTime: 55,
    cuisines: [24], // Peruvian
    categories: [3, 18, 26], // Dinner, Chicken, Stews
  },
  {
    id: 115,
    title: "Steak with Chimichurri",
    description:
      "Argentine grilled sirloin steaks served with a bright, garlicky parsley, oregano and vinegar chimichurri.",
    difficulty: "easy",
    budget: "pricey",
    image: seedImage("recipes/steak-with-chimichurri.webp"),
    content:
      "Steak with chimichurri is Argentina's national pairing: well-seared beef served with a punchy, uncooked sauce of parsley, garlic, oregano, chilli and red wine vinegar. The sauce needs time to infuse so the vinegar softens the garlic, and the steak needs to come up from fridge temperature so it cooks evenly. Rest the steak after cooking; that is what keeps it juicy.\n\n**Prep:** 15 min · **Rest:** 30 min · **Cook:** 15 min\n\n### Equipment:\n\n* Cast-iron or heavy frying pan\n* Meat thermometer\n* Sharp knife\n\n### Ingredients:\n\n**For the chimichurri:**\n\n* 1 large bunch (about 60 g) flat-leaf parsley, leaves and tender stems, finely chopped\n* 4 garlic cloves, finely minced\n* 1 tbsp (3 g) fresh oregano leaves, chopped (or 1 tsp dried)\n* 1/2 tsp (2.5 ml) chilli flakes\n* 80 ml extra-virgin olive oil\n* 3 tbsp (45 ml) red wine vinegar\n* 1/2 tsp (3 g) salt\n* 1/4 tsp (1 ml) black pepper\n\n**For the steak:**\n\n* 2 ribeye or sirloin steaks (about 400 g each, 3 cm thick)\n* 1 tsp (6 g) flaky salt per steak\n* 1/2 tsp (2.5 ml) black pepper\n* 1 tbsp (15 ml) neutral oil\n* 20 g butter\n* 2 garlic cloves, lightly crushed\n* 2 sprigs of thyme\n\n### Instructions:\n\n1. Mix the parsley, garlic, oregano, chilli, vinegar, salt and pepper in a bowl and stir in the olive oil. Leave at room temperature for 30 minutes so the flavours mingle.\n2. Take the steaks out of the fridge 30 minutes before cooking, pat completely dry with kitchen paper and season generously with salt and pepper on both sides.\n3. Heat the pan over high heat for 3 minutes until smoking, add the oil and lay the steaks away from you.\n4. Sear for 3 minutes without moving until a deep brown crust forms. Flip and cook for 3 minutes more for medium-rare.\n5. Add the butter, garlic and thyme and, tilting the pan, baste the steaks for 1 minute. Cook to 52°C for rare, 55°C for medium-rare or 60°C for medium.\n6. Rest on a board, loosely covered with foil, for 8–10 minutes; the temperature will climb by about 3–5°C.\n7. Slice against the grain into 1 cm slices, spoon over any juices and serve with the chimichurri.\n\n### Tips:\n\n* Pat the steaks completely dry; moisture stops the crust forming.\n* Don't use a food processor for the sauce. It purées the parsley and makes it dull and bitter.\n* Use a steak with a good fat cap, which self-bastes and adds flavour.\n* Finish with a sprinkle of flaky salt after slicing.\n\n### Make ahead and storage:\n\n* The chimichurri keeps 5 days in the fridge in a jar with a thin layer of oil on top; bring to room temperature before serving. It also freezes for 2 months.\n\n### Variations:\n\n* Grill the steaks over charcoal for authentic smoky flavour, cooking for 4 minutes per side over direct heat.\n* Spoon the chimichurri over grilled chicken, lamb chops, fish or roast vegetables.\n\n### To serve:\n\n* With crisp roast potatoes or chips and a simple tomato and red onion salad dressed with olive oil and a pinch of salt.\n\n### Troubleshooting:\n\n* No crust: the pan was not hot enough or the steak was wet. Dry it well and wait for the oil to shimmer.\n* Grey band under the crust: too much time on the heat. Cook thick steaks for 2 minutes less per side and finish in a 180°C (160°C fan) oven.",
    servings: 4,
    slug: "steak-with-chimichurri",
    time: 60,
    prepTime: 15,
    cookTime: 15,
    cuisines: [25], // Argentine
    categories: [3, 24, 29, 33], // Dinner, Beef, Dips and Sauces, Grill and Barbecue
  },
  {
    id: 116,
    title: "Alfajores",
    description:
      "Tender Argentine cornflour biscuits sandwiched with dulce de leche and rolled in desiccated coconut.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/alfajores.webp"),
    content:
      "Alfajores are South America's favourite sandwich cookies: two crumbly, melt-in-the-mouth shortbread rounds made with cornflour, filled with dulce de leche and rolled in desiccated coconut. The dough is tender and fragile, so it needs chilling, gentle handling and a short bake that keeps the biscuits pale. Cool them fully before filling.\n\n**Prep:** 20 min · **Cook:** 20 min · **Rest:** 50 min\n\n### Equipment:\n\n* Electric whisk or stand mixer\n* 5 cm round cutter\n* 2 baking trays lined with baking paper\n* Rolling pin\n* Piping bag or small spoon\n\n### Ingredients:\n\n**For the biscuits:**\n\n* 250 g unsalted butter, softened\n* 150 g icing sugar, sifted\n* 3 egg yolks\n* 1 tsp (5 ml) vanilla extract\n* 1 tbsp (15 ml) pisco or brandy (optional)\n* Zest of 1 lemon\n* 250 g cornflour\n* 200 g plain flour, plus extra for rolling\n* 1 tsp (5 g) baking powder\n* 1/4 tsp (1.5 g) salt\n\n**For the filling:**\n\n* 400 g dulce de leche (thick, firm kind for pastry)\n* 50 g desiccated coconut, for rolling\n\n### Instructions:\n\n1. Beat the butter and icing sugar together for 3 minutes until pale and creamy. Beat in the egg yolks one at a time, then the vanilla, pisco and lemon zest.\n2. Sift the cornflour, plain flour, baking powder and salt over the butter mixture and mix gently with a spatula until a soft, smooth dough forms; don't overwork.\n3. Divide into 2 flat discs, wrap in cling film and chill for 30 minutes until firm enough to roll.\n4. Preheat the oven to 170°C (150°C fan) and line 2 baking trays.\n5. Roll each disc on a lightly floured surface to 5 mm thick and cut out 40 rounds, re-rolling the trimmings once.\n6. Place 2 cm apart on the trays and prick each with a fork. Bake one tray at a time for 10 minutes until set and barely coloured; they should stay pale with only a hint of gold at the base.\n7. Cool on the tray for 5 minutes, then move to a wire rack and cool completely, about 20 minutes, as they are fragile when warm.\n8. Spoon or pipe about 1 tbsp (15 g) dulce de leche onto the flat side of half the biscuits and press a second biscuit on top.\n9. Roll the exposed edges of the filling in desiccated coconut and serve.\n\n### Tips:\n\n* Don't let the biscuits colour; browned alfajores lose their delicate texture.\n* The dough is soft; if it softens while rolling, return it to the fridge for 10 minutes.\n* Use a firm dulce de leche (repostero); runny ones squeeze out the sides and make the biscuits soggy.\n* For neat edges, dip the cutter in flour between cuts, and press it straight down without twisting.\n\n### Make ahead and storage:\n\n* Unfilled biscuits keep 1 week in an airtight tin. Fill them up to a day ahead, as they soften as they sit.\n* Filled alfajores keep 5 days at room temperature in a sealed container.\n\n### Variations:\n\n* Dip half of each alfajor in melted dark chocolate and allow to set for 20 minutes.\n* Replace the coconut with chopped pistachios or icing sugar.\n\n### To serve:\n\n* With strong coffee or mate. For a softer cookie, store filled alfajores in a sealed tin for a day before serving, as the dulce de leche moistens the biscuits.",
    servings: 20,
    slug: "alfajores",
    time: 90,
    prepTime: 20,
    cookTime: 20,
    cuisines: [25], // Argentine
    categories: [4, 15, 31], // Biscuits and Cookies, Desserts, Vegetarian
  },
  {
    id: 117,
    title: "Chicken Tagine with Preserved Lemons",
    description:
      "A fragrant Moroccan braise of chicken with ginger, saffron, preserved lemons and green olives.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/chicken-tagine-with-preserved-lemons.webp"),
    content:
      "This Moroccan chicken tagine is the classic combination of chicken with preserved lemons and green olives, in a golden sauce of onion, ginger, saffron and turmeric. The onions melt into the sauce, and the preserved lemon rind adds a mellow, floral sourness. A heavy casserole works as well as a clay tagine.\n\n**Prep:** 15 min · **Cook:** 85 min\n\n### Equipment:\n\n* Tagine or heavy 28 cm casserole with a tight lid\n* Mortar and pestle for the saffron\n\n### Ingredients:\n\n* 1.2 kg bone-in, skin-on chicken thighs and drumsticks\n* 3 tbsp (45 ml) olive oil\n* 2 large onions (about 400 g), grated or very finely chopped\n* 4 garlic cloves, minced\n* 1 tsp (5 ml) ground ginger\n* 1 tsp (5 ml) ground turmeric\n* 1 tsp (5 ml) ground cumin\n* 1/2 tsp (2.5 ml) ground cinnamon\n* 1/2 tsp (2.5 ml) black pepper\n* Large pinch (about 0.3 g) of saffron threads, crushed and soaked in 2 tbsp warm water\n* 1 tsp (6 g) salt\n* 300 ml chicken stock or water\n* 2 preserved lemons, flesh removed and rind rinsed and sliced into strips\n* 100 g green olives (such as Moroccan cracked olives), rinsed\n* Small bunch (about 20 g) of fresh coriander and flat-leaf parsley, tied or chopped\n* 1 tbsp (15 ml) lemon juice\n\n### Instructions:\n\n1. Season the chicken with the ginger, turmeric, cumin, cinnamon, pepper and salt, rubbing it in. Leave while you prepare the onions.\n2. Heat the oil in the tagine over medium-high heat and brown the chicken for 4 minutes per side until golden. Remove to a plate.\n3. Reduce the heat to medium, add the onions and cook for 10 minutes, stirring, until soft and translucent but not coloured. Add the garlic for 1 minute.\n4. Pour in the stock and the saffron with its soaking water, scraping up any sticky bits.\n5. Return the chicken to the pot, nestle in the herb bundle, cover and bring to a simmer. Reduce the heat to low and cook for 40 minutes.\n6. Add the preserved lemon rind and olives, then cover and cook for 15 minutes more until the chicken is very tender and pulling from the bone (75°C at the bone).\n7. Remove the lid, lift out the chicken and keep warm. Boil the sauce for 4 minutes until thickened and glossy; discard the herb bundle.\n8. Stir in the lemon juice, taste and adjust the salt (the preserved lemons and olives add salt). Return the chicken to the sauce.\n9. Serve scattered with fresh herbs, with bread or couscous.\n\n### Tips:\n\n* Rinse preserved lemons well and use only the rind; the pulp is too salty and bitter.\n* Don't add extra water; the onions and chicken release liquid and the sauce should be concentrated.\n* Add the olives late, or they turn bitter.\n* Use a low flame on a diffuser if cooking in a clay tagine.\n\n### Make ahead and storage:\n\n* Better the next day. Keeps 3 days in the fridge; reheat gently in a covered pan. Freezes for 2 months.\n\n### To serve:\n\n* With fluffy couscous or warm khobz (Moroccan flatbread) to mop up the sauce.\n\n### Variations:\n\n* Swap the chicken for lamb shanks and cook for 2 hours, or use 800 g chicken thighs without the bone and cut the simmering time to 30 minutes.\n* Add a handful of green olives and a few slices of fresh lemon for a brighter flavour.",
    servings: 4,
    slug: "chicken-tagine-with-preserved-lemons",
    time: 100,
    prepTime: 15,
    cookTime: 85,
    cuisines: [26], // Moroccan
    categories: [3, 18, 26], // Dinner, Chicken, Stews
  },
  {
    id: 118,
    title: "Harira",
    description:
      "A hearty Moroccan tomato soup with lamb, chickpeas, lentils, fresh herbs and warm spices, thickened with flour.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/harira.webp"),
    content:
      "Harira is Morocco's famous soup of tomatoes, lentils, chickpeas and fragrant spices, traditionally served to break the fast at Ramadan. It is thickened with a flour and water slurry called tadouira and finished with vermicelli, eggs and lemon. Plenty of fresh herbs and a slow simmer make it rich enough to be a meal.\n\n**Prep:** 20 min · **Cook:** 100 min\n\n### Equipment:\n\n* Large 5-litre heavy pot with lid\n* Blender or stick blender (optional)\n* Whisk for the slurry\n\n### Ingredients:\n\n* 2 tbsp (30 ml) olive oil\n* 300 g lamb shoulder or beef, cut into 2 cm cubes (optional)\n* 2 large onions (about 400 g), finely chopped\n* 2 celery sticks (about 100 g), finely chopped\n* 1 tsp (5 ml) ground ginger\n* 1 tsp (5 ml) ground turmeric\n* 1 tsp (5 ml) ground cinnamon\n* 1/2 tsp (2.5 ml) black pepper\n* Pinch of saffron threads\n* 800 g ripe tomatoes, grated or puréed (or 2 x 400 g tins chopped tomatoes)\n* 2 tbsp (30 g) tomato paste\n* 150 g brown or green lentils, rinsed\n* 400 g tin chickpeas, drained\n* 2 litres water or stock\n* 40 g flat-leaf parsley, finely chopped\n* 40 g coriander, finely chopped\n* 60 g vermicelli or broken thin spaghetti\n* 3 tbsp (25 g) plain flour mixed with 150 ml cold water\n* 2 eggs, beaten (optional)\n* 1 tsp (6 g) salt, or to taste\n* Lemon wedges and dates, to serve\n\n### Instructions:\n\n1. Heat the oil in the pot over medium heat and brown the lamb, if using, for 6 minutes. Add the onions and celery and cook for 8 minutes until soft.\n2. Stir in the ginger, turmeric, cinnamon, pepper and saffron for 1 minute until fragrant.\n3. Add the tomatoes, tomato paste, lentils and the water. Bring to the boil, reduce the heat, cover and simmer for 50 minutes (30 minutes if you are not using meat) until the lentils and meat are tender.\n4. Add the chickpeas, half the parsley and half the coriander and simmer for 15 minutes more.\n5. Use a stick blender to briefly purée about a third of the soup for body, if you like. Add the vermicelli and cook for 6 minutes until tender.\n6. Whisk the flour slurry well. Pour it into the soup slowly while stirring continuously, and simmer for 10 minutes, stirring, until the soup thickens to a velvety consistency.\n7. Reduce the heat to low. Pour in the beaten eggs in a thin stream, stirring gently to make ribbons, and cook for 2 minutes.\n8. Stir in the remaining herbs, add salt, and serve with lemon wedges and dates.\n\n### Tips:\n\n* Pour the tadouira in slowly, stirring, or it will lump.\n* Harira thickens as it stands; thin with hot water when reheating.\n* Rinse the lentils well, and skip soaking; they cook in 40 minutes.\n* A squeeze of lemon at the end brightens the whole pot.\n\n### Make ahead and storage:\n\n* Keeps 5 days in the fridge and freezes for 3 months (without the vermicelli and eggs, which are best added fresh).\n\n### To serve:\n\n* With dates, chebakia (sesame honey pastries) and hard-boiled eggs, as it is eaten at Ramadan; or with crusty bread.\n\n### Variations:\n\n* Vegetarian harira: omit the lamb and use vegetable stock, adding a diced carrot with the onions.\n* For a fuller flavour, add a spoonful of smen (preserved butter) or a knob of butter at the end.",
    servings: 8,
    slug: "harira",
    time: 120,
    prepTime: 20,
    cookTime: 100,
    cuisines: [26], // Moroccan
    categories: [8, 34], // Soups, Beans and Lentils
  },
  {
    id: 119,
    title: "Vegetable Couscous",
    description:
      "Fluffy steamed Moroccan couscous topped with seven vegetables and chickpeas in a saffron-scented broth.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/vegetable-couscous.webp"),
    content:
      "Vegetable couscous is the Moroccan Friday dish: a fragrant stew of seven or so vegetables and chickpeas, served over fluffy, steamed couscous. The vegetables go in at staggered times so each is tender but holds its shape, and the couscous is steamed above the stew so it takes up the aroma. A spoonful of harissa-spiked broth on the side adds heat.\n\n**Prep:** 25 min · **Cook:** 75 min\n\n### Equipment:\n\n* Large 6-litre pot (or couscoussier) with lid\n* Steamer basket or fine-mesh sieve that fits over the pot\n* Large wide bowl for the couscous\n\n### Ingredients:\n\n**For the stew:**\n\n* 3 tbsp (45 ml) olive oil\n* 2 large onions (about 400 g), cut into wedges\n* 4 garlic cloves, sliced\n* 1 tsp (5 ml) ground ginger\n* 1 tsp (5 ml) ground turmeric\n* 1 tsp (5 ml) ground cinnamon\n* 1 tsp (5 ml) ground cumin\n* 1/2 tsp (2.5 ml) black pepper\n* Pinch of saffron threads\n* 2 tbsp (30 g) tomato paste\n* 400 g tin chopped tomatoes\n* 1.5 litres vegetable stock or water\n* 3 carrots (about 300 g), cut into 5 cm chunks\n* 2 turnips (about 250 g), peeled and quartered\n* 300 g butternut squash, peeled and cut into 4 cm chunks\n* 3 courgettes (about 450 g), cut into 5 cm chunks\n* 400 g tin chickpeas, drained\n* 1 small white cabbage (about 300 g), cut into 6 wedges\n* 1 tsp (6 g) salt, or to taste\n* Small bunch (about 20 g) coriander and parsley, tied together\n* 1 tbsp (15 g) harissa, to serve\n\n**For the couscous:**\n\n* 500 g medium couscous\n* 500 ml boiling water, plus extra\n* 2 tsp (12 g) salt\n* 3 tbsp (45 ml) olive oil\n* 30 g butter\n\n### Instructions:\n\n1. Heat the oil in the large pot over medium heat, add the onions and cook for 6 minutes until golden. Stir in the garlic and all the spices for 1 minute.\n2. Stir in the tomato paste, tomatoes, stock, salt and the herb bundle and bring to the boil.\n3. Add the carrots and turnips, cover and simmer for 20 minutes.\n4. Add the squash, chickpeas and cabbage and simmer for 25 minutes more. Add the courgettes for the last 10 minutes; all the vegetables should be tender when pierced but not collapsing.\n5. Meanwhile, put the couscous in the wide bowl with the salt, drizzle in 2 tbsp oil and rub with your fingers for 1 minute. Pour over the boiling water, cover and stand for 10 minutes until the water is absorbed.\n6. Fluff the couscous with a fork and break up lumps. Put it in the steamer basket over the stew, uncovered, and steam for 10 minutes until hot and fluffy, covering the pot loosely. Return it to the bowl, and mix in the butter and the remaining oil.\n7. Taste the broth and adjust the salt. Ladle some into a small bowl and stir in the harissa.\n8. Mound the couscous on a large platter, make a well, and arrange the vegetables and chickpeas on top. Moisten with several ladles of broth and serve the rest, and the harissa broth, on the side.\n\n### Tips:\n\n* Cut the vegetables in large, even pieces so they hold their shape during the long simmer.\n* Add the delicate vegetables, such as the courgettes, last.\n* Hydrate couscous with salted water and rub in oil for separate grains.\n* Fish the herb bundle out before serving.\n\n### Make ahead and storage:\n\n* The stew keeps 4 days in the fridge; reheat gently. Couscous keeps 3 days; sprinkle with a little water and microwave or steam until hot.\n\n### Variations:\n\n* Add raisins and a few tablespoons of caramelised onion (tfaya) for a sweet, traditional topping.\n* Add harissa to the broth for heat, or include lamb for a meat version, simmering it for 1 hour before the vegetables.",
    servings: 6,
    slug: "vegetable-couscous",
    time: 100,
    prepTime: 25,
    cookTime: 75,
    cuisines: [26], // Moroccan
    categories: [3, 10, 31], // Dinner, Sides, Vegetarian
  },
  {
    id: 120,
    title: "Doro Wat",
    description:
      "Ethiopian chicken stew slow-cooked with caramelised red onions, berbere and spiced butter, served with eggs.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/doro-wat.webp"),
    content:
      "Doro wat is Ethiopia's national dish: chicken and hard-boiled eggs simmered in a deep red stew of slow-cooked onions, berbere spice and spiced clarified butter (niter kibbeh). The onions are cooked dry for a long time first, which builds the sweet, thick base of the sauce. It is traditionally scooped up with injera, and it tastes better the day after it is made.\n\n**Prep:** 20 min · **Cook:** 2 hours 10 min\n\n### Equipment:\n\n* Large heavy 5-litre pot or Dutch oven with lid\n* Wooden spoon\n\n### Ingredients:\n\n* 1.5 kg bone-in chicken legs, skinned and slashed (drumsticks and thighs)\n* Juice of 1 lemon (about 40 ml)\n* 1 tsp (6 g) salt, plus more to taste\n* 1 kg red onions, finely chopped or blitzed in a food processor\n* 4 garlic cloves, minced\n* 1 tbsp (10 g) grated fresh ginger\n* 80 g niter kibbeh (Ethiopian spiced clarified butter), or ghee\n* 4 tbsp (30 g) berbere spice blend\n* 2 tbsp (30 g) tomato paste\n* 100 ml dry red wine or tej (honey wine)\n* 500 ml chicken stock or water\n* 1/2 tsp (1.5 g) ground cardamom\n* 6 hard-boiled eggs, peeled and lightly scored with a knife\n* 1 tsp (5 ml) honey (optional)\n* Injera or rice, to serve\n\n### Instructions:\n\n1. Toss the chicken with the lemon juice and 1 tsp salt in a bowl and leave for 20 minutes while you chop the onions.\n2. Put the chopped onions in the dry pot over medium heat and cook for 25 minutes, stirring often, until they have released their liquid and reduced by half. Don't add fat yet and don't let them brown.\n3. Add the niter kibbeh and cook for 20 minutes, stirring, until the onions are jammy and deep golden.\n4. Stir in the garlic and ginger for 2 minutes, then the berbere and tomato paste. Cook for 12 minutes, stirring often and adding a splash of water if it sticks, until the paste is dark red and the oil separates.\n5. Pour in the wine, scrape the pot and simmer for 3 minutes. Add the stock and cardamom and bring to a simmer.\n6. Add the chicken, turn it in the sauce, cover and cook on low heat for 50 minutes, stirring every 15 minutes, until the chicken is tender and falling from the bone (75°C at the bone).\n7. Add the eggs and simmer uncovered for 15 minutes more, spooning the sauce over them until the sauce is thick and glossy. Add the honey, taste and adjust the salt.\n8. Serve hot with injera, with the eggs, a leg of chicken and plenty of sauce on each plate.\n\n### Tips:\n\n* The long, slow onion stage is the foundation of the dish. Don't rush it by turning up the heat, or the berbere will scorch.\n* Berbere varies in strength; start with 3 tbsp and add more at the end.\n* Cut slashes into the chicken so the sauce penetrates.\n* Make niter kibbeh by simmering butter with garlic, ginger, cardamom, cumin and fenugreek for 30 minutes, then straining.\n\n### Make ahead and storage:\n\n* Keeps 5 days in the fridge and tastes better each day. Freezes for 2 months without the eggs; reheat gently with a splash of water.\n\n### To serve:\n\n* On injera, with a side of ayib (fresh cheese) or lentils to cool the heat.",
    servings: 6,
    slug: "doro-wat",
    time: 150,
    prepTime: 20,
    cookTime: 130,
    cuisines: [27], // Ethiopian
    categories: [18, 26], // Chicken, Stews
  },
  {
    id: 121,
    title: "Misir Wot",
    description:
      "Ethiopian spiced red lentil stew simmered with berbere, red onion, garlic, ginger and niter kibbeh.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/misir-wot.webp"),
    content:
      "Misir wot is one of Ethiopia's best-loved stews, a fixture of fasting days and of the vegetarian beyaynetu platter. Red lentils collapse into a thick, glossy sauce built on slowly softened onions and a generous amount of berbere. Cooking the onions in a dry pan first, before any fat goes in, is the traditional way to get a deep, sweet base.\n\n**Prep:** 10 min · **Cook:** 40 min\n\n### Equipment:\n\n* Heavy 26 cm saucepan or wide casserole with a lid\n* Wooden spoon\n* Fine sieve\n\n### Ingredients:\n\n**For the stew:**\n\n* 400 g split red lentils\n* 2 large red onions (about 300 g), very finely chopped\n* 60 ml niter kibbeh (spiced clarified butter), or vegetable oil for a vegan version\n* 3 tbsp (22 g) berbere\n* 2 tbsp (30 g) tomato paste\n* 4 garlic cloves (about 20 g), crushed\n* 15 g fresh ginger, finely grated\n* 1 litre hot water, plus a little extra if needed\n* 1 tsp (6 g) fine salt, plus more to taste\n\n**To serve:**\n\n* Injera, or steamed basmati rice\n* 1 lemon, cut into wedges (optional)\n\n### Instructions:\n\n1. Put the lentils in a sieve and rinse under cold running water for 1 minute, until the water runs mostly clear. Drain well. Chop the onions as finely as you can, almost to a pulp, so they melt into the sauce.\n2. Set the saucepan over medium-low heat and add the onions with no fat. Cook for 7–8 minutes, stirring often, until they are soft, translucent and have released their moisture. If they catch, add a splash of water.\n3. Add the niter kibbeh and stir for 2 minutes, until the onions look glossy and smell buttery and sweet.\n4. Stir in the berbere and cook for 2–3 minutes, stirring constantly, until the fat turns deep red and the spices smell fragrant. Lower the heat if the spices stick or darken too much, as burnt berbere turns bitter.\n5. Add the tomato paste, garlic and ginger. Cook for 2 minutes, stirring, until the paste darkens slightly and the raw garlic smell has gone.\n6. Tip in the drained lentils and stir for 1 minute so every grain is coated in the spice paste. Pour in 750 ml of the hot water and bring to the boil over medium-high heat.\n7. Reduce the heat to low, partly cover and simmer for 25 minutes, stirring every few minutes and scraping the base so nothing sticks. The lentils should fall apart and thicken to a texture like loose porridge.\n8. If the stew gets too thick before the lentils are soft, add the remaining hot water 100 ml at a time. It should hold a soft mound on the spoon but still ripple when shaken.\n9. Stir in the salt and simmer for 3 minutes more. Taste and adjust the salt and heat. Take off the heat and leave for 2 minutes to settle before serving.\n10. Spoon onto injera or rice, with lemon wedges if you like a sharp finish.\n\n### Tips:\n\n* Berbere varies a lot in heat and saltiness between brands. Start with 2 tbsp if yours is new to you, taste after step 7, and add more if you want it fiercer.\n* Use oil instead of niter kibbeh to keep it vegan, as is traditional on Ethiopian fasting days.\n* Do not skip rinsing the lentils; it removes surface starch and prevents scum and a gluey texture.\n* The stew thickens as it cools, so loosen it with a splash of hot water when reheating.\n\n### Make ahead and storage:\n\n* Cool, then keep in an airtight container in the fridge for up to 4 days.\n* Freeze for up to 3 months. Thaw overnight in the fridge.\n* Reheat in a saucepan over low heat with 2–3 tbsp water, stirring, for 5–8 minutes until steaming hot.\n\n### To serve:\n\n* Pair with a salad of tomato and red onion, or collard greens (gomen), as part of a vegetarian platter.",
    servings: 6,
    slug: "misir-wot",
    time: 50,
    prepTime: 10,
    cookTime: 40,
    cuisines: [27], // Ethiopian
    categories: [3, 26, 31, 34], // Dinner, Stews, Vegetarian, Beans and Lentils
  },
  {
    id: 122,
    title: "Jerk Chicken",
    description:
      "Fiery Jamaican chicken marinated in Scotch bonnet, allspice and thyme, then grilled until smoky and charred.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/jerk-chicken.webp"),
    content:
      "Jerk is Jamaica's signature way of cooking meat: a fiery paste of Scotch bonnet, allspice (pimento), thyme and spring onion, traditionally cooked slowly over smouldering pimento wood. This version marinates the chicken for 4 hours so the flavour reaches the bone, then roasts it at a moderate heat and finishes it under a hot grill for a charred, sticky skin. The result is smoky, hot and aromatic without needing a barbecue.\n\n**Prep:** 20 min · **Cook:** 50 min · **Rest:** 240 min (marinating)\n\n### Equipment:\n\n* Blender or small food processor\n* Large non-reactive bowl or zip-top bag\n* Roasting tin with a wire rack\n* Instant-read thermometer\n* Disposable gloves for handling the chillies\n\n### Ingredients:\n\n**For the jerk marinade:**\n\n* 3–4 Scotch bonnet chillies (about 40 g), stalks removed, seeds left in for full heat\n* 6 spring onions (about 90 g), roughly chopped\n* 4 garlic cloves (about 20 g), peeled\n* 20 g fresh ginger, peeled and roughly chopped\n* 1 tbsp fresh thyme leaves (about 6 g)\n* 1 tbsp (6 g) ground allspice\n* 1 tsp (2 g) freshly grated nutmeg\n* 1 tsp (2 g) ground cinnamon\n* 1 tsp (2 g) freshly ground black pepper\n* 3 tbsp (45 ml) soy sauce\n* 2 tbsp (30 ml) white wine vinegar\n* Juice of 1 lime (about 30 ml)\n* 2 tbsp (30 ml) vegetable oil\n* 1 tbsp (15 g) soft dark brown sugar\n* 1 tsp (6 g) fine salt\n\n**For the chicken:**\n\n* 4 whole chicken legs (thigh and drumstick, about 1.5 kg total), skin on, drumsticks and thighs separated\n* 1 tbsp (15 ml) vegetable oil, for the rack\n\n**To serve:**\n\n* Lime wedges\n* Rice and peas, or flatbread (festival), and a crunchy slaw\n\n### Instructions:\n\n1. Wearing gloves, put all the marinade ingredients in a blender and blitz for 1–2 minutes into a thick, slightly coarse paste. Scrape down the sides once. Taste a tiny dab: it should be hot, salty and fragrant.\n2. Pat the chicken dry. Cut 2–3 deep slashes through the thickest part of each piece, down to the bone, so the paste can get in.\n3. Rub the marinade over the chicken, working it into the slashes and under the skin. Cover and refrigerate for 4 hours, or up to 24 hours for a deeper flavour.\n4. About 45 minutes before cooking, take the chicken out of the fridge to lose its chill. Heat the oven to 200°C (180°C fan) and position a rack in the middle.\n5. Set a wire rack over a roasting tin lined with foil and brush the rack with the oil. Arrange the chicken skin-side up, leaving gaps between the pieces, and scrape any leftover marinade on top.\n6. Roast for 40 minutes, until the skin is browned and the juices run clear. A thermometer in the thickest part of a thigh, not touching bone, should read at least 75°C.\n7. Switch the oven to a high grill. Grill the chicken 15 cm from the element for 5–8 minutes, turning once, until the skin is blistered and charred at the edges. Watch closely as the sugar in the marinade burns fast.\n8. Rest the chicken, loosely covered with foil, for 5 minutes. Serve with lime wedges for squeezing.\n\n### Tips:\n\n* Scotch bonnets are very hot. Wear gloves, and do not touch your eyes. For a milder dish use 2 chillies and remove the seeds.\n* Do not skip the slashes; a thick marinade on skin alone will not season the meat.\n* A barbecue works too: cook over indirect medium heat with the lid on for 40 minutes, then move over direct heat for 5 minutes, turning, to char.\n* Add a handful of soaked pimento or hickory chips to the coals for a smokier flavour.\n\n### Make ahead and storage:\n\n* The marinade keeps in a jar in the fridge for up to 5 days, or freezes for 3 months.\n* Cooked chicken keeps for 3 days in the fridge. Reheat at 180°C (160°C fan) for 15 minutes, or eat cold.\n\n### Variations:\n\n* Use bone-in chicken breasts, cut into halves; they will need 35 minutes in the oven, until 74°C inside.\n* Swap in pork shoulder steaks, cooked for 55 minutes.",
    servings: 4,
    slug: "jerk-chicken",
    time: 310,
    prepTime: 20,
    cookTime: 50,
    cuisines: [28], // Jamaican
    categories: [3, 18, 33], // Dinner, Chicken, Grill and Barbecue
  },
  {
    id: 123,
    title: "Rice and Peas",
    description:
      "Jamaican rice cooked with red kidney beans, coconut milk, thyme, allspice and a whole Scotch bonnet.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/rice-and-peas.webp"),
    content:
      'Rice and peas is the Jamaican Sunday staple, and the "peas" are red kidney beans. The rice is cooked in the bean cooking liquid with coconut milk, thyme, allspice and a whole Scotch bonnet, giving a rosy, creamy, fragrant pot. Using dried beans and keeping the chilli intact means you get the aroma without the burn.\n\n**Prep:** 10 min · **Cook:** 90 min\n\n### Equipment:\n\n* Medium saucepan for the beans\n* Heavy 3 litre saucepan with a tight-fitting lid\n* Fork for fluffing\n\n### Ingredients:\n\n**For the beans:**\n\n* 200 g dried red kidney beans, soaked overnight in plenty of cold water and drained\n* 1 litre cold water\n* 1 tsp (3 g) ground allspice, or 6 whole allspice berries (pimento)\n\n**For the rice:**\n\n* 400 g long-grain white rice\n* 400 ml tin full-fat coconut milk\n* 3 spring onions (about 45 g), bruised with the back of a knife\n* 3 sprigs fresh thyme (about 6 g)\n* 4 garlic cloves (about 20 g), crushed\n* 1 whole Scotch bonnet chilli (about 10 g), unpierced\n* 1 tsp (6 g) fine salt\n* 1 tsp (2 g) freshly ground black pepper\n\n### Instructions:\n\n1. Drain the soaked kidney beans and put them in the medium saucepan with the 1 litre of cold water and the allspice. Bring to a rolling boil and boil hard for 10 minutes. This destroys the toxin in raw kidney beans and is not optional.\n2. Reduce the heat to low, partly cover and simmer for 45–50 minutes, until the beans are tender and easily crushed between your fingers but still hold their shape.\n3. Meanwhile, rinse the rice under cold running water for 1 minute, until the water runs nearly clear. Drain well.\n4. Strain the beans over a jug, keeping the liquid. Measure it and top up with water, if needed, to 500 ml.\n5. Return the beans and the 500 ml liquid to the heavy saucepan. Stir in the coconut milk, spring onions, thyme, garlic, salt and pepper, then lay the whole Scotch bonnet on top. Bring to a gentle boil over medium heat.\n6. Add the rice and stir once to level it. The liquid should sit about 1 cm above the rice. Return to the boil, then immediately turn the heat down to the lowest setting.\n7. Cover tightly (put a sheet of foil under the lid if it does not seal) and cook for 20–25 minutes without lifting the lid, until the liquid is absorbed and small steam holes appear on the surface.\n8. Turn off the heat and leave covered for 10 minutes to finish steaming.\n9. Remove the Scotch bonnet carefully, without bursting it, along with the thyme stalks and spring onions. Fluff the rice with a fork, folding gently so the beans do not break up. Serve hot.\n\n### Tips:\n\n* If the Scotch bonnet bursts, the dish becomes extremely hot. Fish out any pieces of skin and taste before serving.\n* Stir the rice only once. Stirring releases starch and gives a sticky result.\n* Short on time? Use two 400 g tins of kidney beans, drained, with 500 ml water in place of the bean liquid, and skip steps 1, 2 and 4. The flavour is slightly less deep.\n* Salt the beans only once they are tender, as it can toughen the skins if added too early.\n\n### Make ahead and storage:\n\n* Cool within 1 hour and keep in a sealed container in the fridge for up to 3 days.\n* Freeze in portions for up to 2 months.\n* Reheat with 1–2 tbsp water in a covered pan over low heat for 6–8 minutes, until steaming hot throughout.\n\n### To serve:\n\n* Serve with jerk chicken, curry goat or fried plantain.',
    servings: 6,
    slug: "rice-and-peas",
    time: 100,
    prepTime: 10,
    cookTime: 90,
    cuisines: [28], // Jamaican
    categories: [10, 20, 31, 34], // Sides, Rice, Vegetarian, Beans and Lentils
  },
  {
    id: 124,
    title: "Curry Goat",
    description:
      "Tender Jamaican goat slowly braised in a spicy curry sauce with Scotch bonnet, thyme, allspice and potatoes.",
    difficulty: "medium",
    budget: "pricey",
    image: seedImage("recipes/curry-goat.webp"),
    content:
      "Curry goat is a celebration dish across Jamaica, brought by Indian indentured workers and made Caribbean with Scotch bonnet, allspice and thyme. Goat is lean and tough, so it needs a brief marinade and a long, gentle braise on the bone to turn silky. Frying the curry powder in oil before the meat goes in is the step that removes the raw, dusty taste and gives the sauce its depth.\n\n**Prep:** 20 min · **Cook:** 240 min · **Rest:** 40 min (marinating)\n\n### Equipment:\n\n* Large heavy casserole or Dutch oven with a lid, about 4 litres\n* Large mixing bowl\n* Wooden spoon\n\n### Ingredients:\n\n**For the marinade:**\n\n* 1.2 kg bone-in goat shoulder or leg, cut into 4 cm chunks (ask the butcher)\n* 3 tbsp (about 20 g) Jamaican curry powder\n* 1 tsp (3 g) ground allspice\n* 1 tsp (6 g) fine salt\n* 1 tsp (2 g) freshly ground black pepper\n* 4 garlic cloves (about 20 g), crushed\n* 20 g fresh ginger, grated\n* 1 Scotch bonnet chilli (about 10 g), pierced once with a knife tip (left whole)\n\n**For the curry:**\n\n* 3 tbsp (45 ml) vegetable oil\n* 1 large onion (about 200 g), finely chopped\n* 4 spring onions (about 60 g), sliced\n* 4 sprigs fresh thyme (about 8 g)\n* 1 tbsp (15 g) tomato paste\n* 600 ml hot water, plus extra as needed\n* 500 g waxy potatoes, peeled and cut into 3 cm chunks\n* 1 tsp (6 g) fine salt, to finish\n\n**To serve:**\n\n* Rice and peas or plain white rice\n* Fried plantain\n\n### Instructions:\n\n1. In the large bowl, toss the goat with 2 tbsp of the curry powder, the allspice, salt, pepper, garlic and ginger until every piece is coated. Cover and leave in the fridge for 40 minutes, or up to overnight.\n2. Heat the oil in the casserole over medium-high heat for 2 minutes. Add the remaining 1 tbsp curry powder and stir for 30–40 seconds, until it smells toasted and darkens slightly.\n3. Add the goat in two batches, leaving the marinade clinging to the meat. Brown for 6–8 minutes per batch, turning occasionally, until the surface is deep golden. Return all the meat to the pot.\n4. Add the onion, spring onions, thyme and the whole Scotch bonnet. Cook for 5 minutes, stirring, until the onion softens, then stir in the tomato paste for 1 minute.\n5. Pour in the hot water and scrape up anything stuck to the base. Bring to the boil, then lower the heat to the gentlest simmer, cover with the lid slightly ajar and cook for 2 hours.\n6. Stir every 30 minutes, adding a splash of hot water if the liquid drops below the meat.\n7. Add the potatoes and push them into the sauce. Cover and simmer for 30–40 minutes more, until the potatoes are tender and the goat comes away from the bone easily.\n8. If the sauce is thin, uncover and simmer for 10 minutes to thicken to a gravy that coats a spoon. Taste, add the final salt, and remove the thyme stalks and the Scotch bonnet.\n9. Rest off the heat for 10 minutes before serving; the sauce will thicken slightly and the flavour settles.\n\n### Tips:\n\n* Keep the Scotch bonnet whole for fragrance and a warm background heat. Burst it only if you want fierce heat.\n* Goat varies in age; an older animal can need an extra 30 minutes. It is ready when a chunk collapses under a spoon.\n* Leave the bones in. They add gelatine and flavour to the sauce.\n* Jamaican curry powder is more turmeric and allspice-forward than Indian blends. Madras powder works as a substitute.\n\n### Make ahead and storage:\n\n* The curry tastes better the next day. Cool and refrigerate for up to 4 days.\n* Freeze for up to 3 months and thaw overnight in the fridge.\n* Reheat gently on the hob with a splash of water for 15 minutes, until bubbling hot throughout.\n\n### Variations:\n\n* Use bone-in lamb shoulder, which needs about 1 hour 30 minutes of simmering before adding the potatoes.\n* Replace the potatoes with chunks of pumpkin, added 20 minutes before the end.",
    servings: 6,
    slug: "curry-goat",
    time: 300,
    prepTime: 20,
    cookTime: 240,
    cuisines: [28], // Jamaican
    categories: [3, 26], // Dinner, Stews
  },
  {
    id: 125,
    title: "Chicken Adobo",
    description:
      "Filipino chicken braised in vinegar, soy sauce, garlic, bay leaves and peppercorns until tender and glossy.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/chicken-adobo.webp"),
    content:
      "Adobo is the unofficial national dish of the Philippines: meat braised in vinegar, soy sauce, garlic, bay leaves and whole peppercorns. The vinegar both tenderises the chicken and preserves it, which is why adobo keeps so well. This version browns the chicken first, so the skin is rendered and the sauce reduces to a glossy, tangy-salty glaze.\n\n**Prep:** 10 min · **Cook:** 45 min · **Rest:** 20 min (marinating)\n\n### Equipment:\n\n* Wide 28 cm deep frying pan or sauté pan with a lid\n* Tongs\n\n### Ingredients:\n\n**For the marinade:**\n\n* 1 kg bone-in, skin-on chicken thighs and drumsticks (about 8 pieces)\n* 80 ml soy sauce\n* 80 ml cane vinegar or white wine vinegar\n* 8 garlic cloves (about 40 g), smashed\n* 1 tsp (3 g) whole black peppercorns, lightly cracked\n* 3 dried bay leaves\n\n**For cooking:**\n\n* 1 tbsp (15 ml) vegetable oil\n* 150 ml water\n* 1 tbsp (15 g) light brown sugar (optional, to soften the sourness)\n* Steamed jasmine rice, to serve\n* 2 spring onions, sliced, to garnish\n\n### Instructions:\n\n1. Combine the chicken, soy sauce, vinegar, garlic, peppercorns and bay leaves in a bowl. Turn to coat and marinate for 20 minutes at room temperature.\n2. Lift the chicken out of the marinade, shaking off the excess, and pat the skin dry with kitchen paper. Keep the marinade.\n3. Heat the oil in the frying pan over medium-high heat for 1–2 minutes, until shimmering. Add the chicken skin-side down, in a single layer, and cook for 5–6 minutes without moving, until the skin is deep golden. Turn and brown the other side for 3 minutes. Work in two batches if the pan is crowded.\n4. Return all the chicken to the pan, skin-side up. Pour in the marinade with the garlic and bay leaves, then add the water.\n5. Bring to the boil over high heat for 1 minute, then lower to medium-low. Cover and simmer for 20 minutes, until the chicken is tender and a thermometer in the thickest thigh reads 75°C or the juices run clear.\n6. Do not stir for the first 5 minutes of simmering, so the vinegar cooks off its sharp edge without making the sauce harsh.\n7. Uncover, turn the chicken skin-side up, and raise the heat to medium-high. Boil the sauce for 6–8 minutes, spooning it over the chicken, until it reduces by about half and turns syrupy and glossy.\n8. Stir in the sugar, if using, and taste. Adjust with a splash of water if it is too salty, or a little vinegar if it needs more tang.\n9. Serve straight from the pan over rice, spooning the sauce on top and scattering over the spring onions.\n\n### Tips:\n\n* Use Filipino cane or coconut vinegar if you can find it; it is milder than distilled white vinegar. If using plain white vinegar, add 1 tbsp of sugar.\n* Peppercorns should be whole or cracked, not ground, so they perfume the sauce without making it gritty.\n* Do not use dark soy; the sauce will become too salty and black.\n* For crispier skin, grill the cooked chicken for 3–4 minutes under a hot grill before serving.\n\n### Make ahead and storage:\n\n* Adobo keeps for 5 days in the fridge, and the flavour improves on the second day.\n* Freeze for up to 3 months. Thaw overnight and reheat in a covered pan over low heat for 10–12 minutes, until steaming.\n\n### Variations:\n\n* Replace half the water with 100 ml coconut milk for adobo sa gata.\n* Use pork belly, cut into 4 cm cubes, simmered for 50 minutes before reducing.",
    servings: 4,
    slug: "chicken-adobo",
    time: 75,
    prepTime: 10,
    cookTime: 45,
    cuisines: [29], // Filipino
    categories: [3, 18], // Dinner, Chicken
  },
  {
    id: 126,
    title: "Pancit Canton",
    description:
      "Filipino stir-fried egg noodles with chicken, shrimp, Chinese sausage and crunchy vegetables in a savoury sauce.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/pancit-canton.webp"),
    content:
      "Pancit canton is the Filipino party noodle, stir-fried egg noodles served at birthdays because long noodles stand for long life. Chicken, prawns and Chinese sausage (lap cheong) season the noodles from within, while a quick stock-based sauce keeps everything moist. Cooking in stages and having every ingredient chopped before the heat goes on is what makes this work in a home kitchen.\n\n**Prep:** 20 min · **Cook:** 25 min\n\n### Equipment:\n\n* Large wok or 32 cm deep frying pan\n* Wok spoon or tongs\n* Large bowl for soaking the noodles\n\n### Ingredients:\n\n**For the noodles:**\n\n* 250 g dried flour sticks (pancit canton) or dried egg noodles\n* 300 g boneless, skinless chicken breast, thinly sliced\n* 200 g raw peeled king prawns\n* 2 Chinese sausages (lap cheong, about 100 g), thinly sliced on the diagonal\n* 3 tbsp (45 ml) vegetable oil, divided\n* 1 medium onion (about 150 g), thinly sliced\n* 4 garlic cloves (about 20 g), minced\n* 2 medium carrots (about 200 g), cut into thin matchsticks\n* 200 g green beans, trimmed and sliced into 4 cm lengths\n* 300 g Chinese or savoy cabbage, shredded\n* 1 small celery stick (about 40 g), thinly sliced\n\n**For the sauce:**\n\n* 500 ml chicken stock\n* 3 tbsp (45 ml) soy sauce\n* 2 tbsp (30 ml) oyster sauce\n* 1 tsp (2 g) freshly ground black pepper\n\n**To finish:**\n\n* 3 spring onions, sliced\n* 1 lemon or calamansi, cut into wedges\n\n### Instructions:\n\n1. Whisk the stock, soy sauce, oyster sauce and pepper together in a jug. Soak the dried noodles in a bowl of hot tap water for 5 minutes until just pliable, then drain. They should still be firm in the centre.\n2. Heat 1 tbsp oil in the wok over high heat until it shimmers. Stir-fry the chicken for 3–4 minutes, until browned and opaque throughout. Remove to a plate.\n3. Add the prawns to the hot wok and stir-fry for 1–2 minutes, until pink and curled, then remove and set with the chicken.\n4. Add another 1 tbsp oil. Fry the sausage for 1–2 minutes until it releases its red fat and starts to caramelise at the edges.\n5. Add the onion and garlic and stir-fry for 1 minute, until fragrant. Add the carrots and green beans and stir-fry for 2 minutes, until bright and barely tender.\n6. Add the remaining 1 tbsp oil if the pan looks dry, then toss in the cabbage and celery. Stir-fry for 1 minute until the cabbage starts to wilt.\n7. Pour in the sauce and bring to a boil. Add the soaked noodles, pushing them under the liquid, and cook for 4–5 minutes, tossing often, until the noodles have absorbed most of the sauce and are tender but not mushy.\n8. Return the chicken and prawns to the wok and toss for 1 minute until heated through and the sauce has all but disappeared.\n9. Taste and add more soy or pepper if needed. Scatter with spring onions and serve at once with the citrus wedges for squeezing.\n\n### Tips:\n\n* Slice every ingredient thin and small so it cooks in the wok's short window, and keep the heat high.\n* Do not boil the noodles beforehand. They finish cooking in the sauce and soak up the flavour.\n* Lap cheong brings sweetness and saltiness. If you cannot find it, use 100 g diced smoked bacon, and reduce the soy sauce by 1 tbsp.\n* Adding the sauce slowly, at first, prevents the noodles from clumping. If they seem dry, add a splash of hot stock.\n\n### Make ahead and storage:\n\n* Best eaten immediately. Leftovers keep for 2 days in the fridge in a sealed container.\n* Reheat in a hot pan with 2–3 tbsp water for 3–4 minutes, tossing. Do not freeze.\n\n### Variations:\n\n* Leave out the prawns for a chicken-only version, or use sliced pork loin instead.\n* Add 100 g sliced shiitake mushrooms with the onions.",
    servings: 6,
    slug: "pancit-canton",
    time: 45,
    prepTime: 20,
    cookTime: 25,
    cuisines: [29], // Filipino
    categories: [3, 27], // Dinner, Noodles
  },
  {
    id: 127,
    title: "Lumpia Shanghai",
    description:
      "Crispy Filipino spring rolls filled with seasoned ground pork and vegetables, served with sweet chilli sauce.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/lumpia-shanghai.webp"),
    content:
      "Lumpia Shanghai are the thin, crisp, cigar-shaped Filipino spring rolls that disappear first at every party. A well-seasoned filling of pork, carrot and onion is rolled tightly in paper-thin wrappers, then fried until blistered and golden. Rolling them slim and tight, and chilling them before frying, keeps the wrappers crisp rather than greasy.\n\n**Prep:** 40 min · **Cook:** 20 min · **Rest:** 15 min\n\n### Equipment:\n\n* Large bowl for mixing\n* Heavy 24 cm saucepan or wok for deep-frying\n* Frying thermometer\n* Slotted spoon or spider\n* Baking tray lined with baking paper\n\n### Ingredients:\n\n**For the filling:**\n\n* 500 g minced pork (20% fat)\n* 1 medium carrot (about 100 g), finely grated\n* 1 small onion (about 100 g), very finely chopped\n* 3 garlic cloves (about 15 g), minced\n* 2 spring onions (about 30 g), finely chopped\n* 1 egg\n* 2 tbsp (30 ml) soy sauce\n* 1 tsp (6 g) fine salt\n* 1 tsp (2 g) freshly ground black pepper\n\n**For the rolls:**\n\n* 30 square lumpia or spring roll wrappers (about 20 cm), thawed if frozen\n* 1 egg white, lightly beaten, for sealing\n* About 1 litre vegetable oil, for deep-frying\n\n**For the sweet chilli sauce:**\n\n* 120 ml sweet chilli sauce\n* 1 tbsp (15 ml) rice vinegar\n\n### Instructions:\n\n1. In the large bowl, combine the pork, carrot, onion, garlic, spring onions, egg, soy sauce, salt and pepper. Mix with your hands for 1–2 minutes, until the mixture is sticky and evenly blended.\n2. Fry a teaspoon of the filling in a small pan for 1 minute, then taste and adjust the seasoning.\n3. Keep the wrappers covered with a damp cloth. Lay one wrapper on the work surface with a corner pointing towards you. Place 1 tbsp (about 20 g) of filling in a thin 8 cm line across the lower third.\n4. Fold the bottom corner over the filling, fold in the sides, then roll tightly away from you. Seal the final corner with a dab of egg white. The roll should be about 1.5 cm thick and 10 cm long. Repeat with the remaining wrappers and filling.\n5. Put the rolls on the tray, seam-side down, not touching, and refrigerate uncovered for 15 minutes to firm them up.\n6. Pour oil to a depth of 5 cm into the saucepan and heat over medium heat to 170°C. Check with the thermometer. A wrapper crumb should sizzle gently, not violently.\n7. Fry 6–8 rolls at a time for 4–5 minutes, turning occasionally, until deep golden and the filling is cooked through. Lift out and drain on a wire rack or kitchen paper. Let the oil return to 170°C between batches.\n8. Cut one roll open to check: the pork should be opaque with no pink, which is 71°C inside.\n9. Mix the sweet chilli sauce and rice vinegar together for dipping. Serve the lumpia hot, straight after frying.\n\n### Tips:\n\n* Squeeze the grated carrot in a clean tea towel before mixing; excess moisture makes the filling wet and the wrappers tear.\n* Oil that is too hot browns the wrapper before the pork cooks. Oil that is too cool makes them greasy.\n* Keep wrappers covered. Dried-out edges crack when rolled.\n* Do not overfill, or the rolls will split in the oil.\n\n### Make ahead and storage:\n\n* Freeze uncooked rolls on the tray for 1 hour, then bag them for up to 3 months. Fry from frozen at 160°C for 6–7 minutes.\n* Cooked lumpia keep for 2 days in the fridge. Re-crisp at 200°C (180°C fan) for 8 minutes.\n* Cool the used oil, strain it and discard it.\n\n### Variations:\n\n* Replace half the pork with finely chopped raw prawns.\n* Air-fry the rolls, brushed with oil, at 190°C for 10–12 minutes, turning once.",
    servings: 6,
    slug: "lumpia-shanghai",
    time: 75,
    prepTime: 40,
    cookTime: 20,
    cuisines: [29], // Filipino
    categories: [7, 6, 22], // Appetisers, Sandwiches, Wraps and Rolls, Pork
  },
  {
    id: 128,
    title: "Masala Chai",
    description:
      "A spiced Indian milk tea brewed with black tea, ginger, cardamom, cinnamon, and cloves.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/masala-chai.webp"),
    content:
      "Masala chai is the sweet, spiced milk tea sold in clay cups on every Indian railway platform. Unlike tea steeped in a mug, it is simmered: the spices and strong black tea boil together with milk so the flavours blend into one rounded, warming cup. Crushing the spices just before use and simmering patiently, rather than rushing, gives a chai that is fragrant but not harsh.\n\n**Prep:** 5 min · **Cook:** 10 min\n\n### Equipment:\n\n* Small saucepan (about 1.5 litres)\n* Pestle and mortar\n* Fine tea strainer\n* Jug for pouring\n\n### Ingredients:\n\n* 500 ml water\n* 20 g fresh ginger, thinly sliced or lightly crushed\n* 8 green cardamom pods, lightly crushed\n* 1 cinnamon stick (about 5 cm)\n* 4 whole cloves\n* 6 black peppercorns, lightly crushed\n* 4 heaped tsp (about 12 g) loose Assam tea leaves, or 4 strong black tea bags\n* 500 ml whole milk\n* 3–4 tbsp (40–50 g) sugar, to taste\n\n### Instructions:\n\n1. Crush the cardamom pods, cloves and peppercorns lightly in a mortar so the pods split and the seeds are exposed but not powdered.\n2. Pour the water into the saucepan and add the ginger, crushed spices and cinnamon stick. Bring to the boil over medium-high heat.\n3. Reduce to a steady simmer and cook for 3 minutes, until the water is pale gold and smells of ginger and cardamom.\n4. Add the tea leaves and simmer for 2 minutes, until the liquid turns dark amber.\n5. Pour in the milk and sugar and raise the heat to medium. Bring almost to the boil, watching closely; the milk will rise to the rim of the pan.\n6. As it climbs, lower the heat and stir, then let it settle. Repeat this rise-and-settle 2–3 times over 3 minutes, until the chai is a deep, creamy caramel colour. Do not walk away from the pan.\n7. Taste for sweetness and strength. If it is pale, simmer 1 minute more.\n8. Strain through a fine strainer into the jug, then pour into 4 cups. Serve piping hot.\n\n### Tips:\n\n* Use broken-leaf Assam or CTC tea; it stands up to milk. Delicate teas like Darjeeling will vanish.\n* Whole milk gives a rounder body, but semi-skimmed works.\n* Fresh ginger gives more fire than dry. Increase it to 30 g for a stronger kick on a cold day.\n* Add a few fresh mint leaves or a pinch of ground fennel for variety.\n\n### Make ahead and storage:\n\n* Mix a batch of the dry spices (10 cardamom pods, 1 cinnamon stick, 5 cloves, 10 peppercorns) and store in a sealed jar for 1 month. Crush and use 1 tbsp per pot.\n* Leftover chai keeps for 1 day in the fridge. Reheat gently without boiling, or pour over ice.\n\n### Variations:\n\n* Use oat milk in place of dairy; it froths up less, so reduce the heat to medium-low.\n* Add a pinch of saffron in step 5 for a festive cup.\n\n### To serve:\n\n* Pour into small glasses or cups while steaming hot, ideally with plain biscuits such as Marie or digestive, or with spiced savoury snacks like pakoras and samosas.\n* For a stronger, more robust cup, simmer for 1 extra minute at step 6; for a gentler cup, use 400 ml milk and 600 ml water.\n* Keep a mix of ground ginger and cardamom handy for mornings when fresh ginger has run out; use 1/2 tsp ginger and 1/4 tsp cardamom.",
    servings: 4,
    slug: "masala-chai",
    time: 15,
    prepTime: 5,
    cookTime: 10,
    cuisines: [4], // Indian
    categories: [28, 31], // Drinks, Vegetarian
  },
  {
    id: 129,
    title: "Mango Lassi",
    description:
      "A creamy chilled Indian yoghurt drink blended with ripe mango, cardamom, and a touch of sugar.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/mango-lassi.webp"),
    content:
      "Mango lassi is the thick, cooling yoghurt drink of Punjab, sweetened by ripe mango and scented with cardamom. It is as much a dessert as a drink, and just as good at the end of a spicy meal as at breakfast. The key is very ripe, sweet mango and full-fat yoghurt; chilled ingredients mean no ice is needed to dilute the flavour.\n\n**Prep:** 10 min\n\n### Equipment:\n\n* High-speed blender\n* Sharp knife and chopping board\n* 4 tall glasses\n\n### Ingredients:\n\n* 2 large ripe mangoes (about 700 g flesh), peeled, stoned and chopped, or 600 g tinned Alphonso mango pulp\n* 400 g full-fat natural yoghurt, chilled\n* 200 ml cold whole milk\n* 2–3 tbsp (25–40 g) caster sugar or honey, to taste\n* 1/2 tsp (1 g) ground cardamom, freshly ground if possible\n* A pinch of fine salt\n* 4–6 ice cubes (optional)\n* Chopped pistachios (about 2 tbsp), to garnish\n\n### Instructions:\n\n1. Cut the mangoes: slice the flesh from each side of the stone, score in a grid, and scoop out the cubes. Cut away the flesh clinging to the stone. Use fridge-cold fruit for a colder drink.\n2. Put the mango, yoghurt, milk, sugar, cardamom and salt into the blender.\n3. Blend on high for 45–60 seconds, until completely smooth with no fibres visible. Stop and scrape the sides once.\n4. Taste and adjust. Add more sugar if the mango is tart, or a squeeze of lime juice if it is cloying.\n5. For a thinner lassi, add 50–100 ml cold milk and blend for 10 seconds. For a thicker, spoonable drink, add ice and blend for 20 seconds.\n6. Pour into the glasses, scatter with pistachios and serve straight away.\n\n### Tips:\n\n* Choose mangoes that give slightly when pressed and smell sweet at the stem. Underripe mango makes a sharp, stringy lassi.\n* Tinned Alphonso pulp is a good year-round choice; reduce the sugar, since it is pre-sweetened.\n* Do not use low-fat yoghurt, which makes the drink watery and bland.\n* Frozen mango chunks work well; use them straight from the freezer and skip the ice.\n\n### Make ahead and storage:\n\n* Keep in a covered jug in the fridge for up to 1 day. Stir or shake before pouring, as it separates.\n* Freeze into ice cube trays for up to 2 months and re-blend with a splash of milk.\n\n### Variations:\n\n* Salted lassi: leave out the mango and sugar, add 1/2 tsp ground roasted cumin and 1/2 tsp salt.\n* Add 1/4 tsp rose water and a few saffron strands for a floral version.\n\n### To serve:\n\n* Serve very cold in tall glasses, with a spoon or wide straw, alongside a spicy curry or tandoori dishes to cool the palate.\n* Garnish with a few saffron strands steeped in 1 tbsp warm milk for a festive look.\n* If the blender struggles, add the milk first, then the mango and yoghurt, and blend in two stages.\n* Keep any leftover fruit pulp in the freezer in portions, ready for the next batch.\n* Add a handful of ice to the blender just before serving to chill an all-room-temperature batch.\n* The drink thickens on standing, so thin with a splash of cold milk before pouring.\n* A pinch of ground ginger is a good alternative to cardamom if you have none.",
    servings: 4,
    slug: "mango-lassi",
    time: 10,
    prepTime: 10,
    cookTime: 0,
    cuisines: [4], // Indian
    categories: [28, 31], // Drinks, Vegetarian
  },
  {
    id: 130,
    title: "Horchata",
    description:
      "A refreshing Mexican rice drink flavoured with cinnamon, vanilla, and sugar, served over ice.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/horchata.webp"),
    content:
      "Horchata de arroz is Mexico's milky rice drink, cold, sweet and lightly spiced with cinnamon. Rice is soaked until soft, blended with a cinnamon stick and strained twice, so it is smooth rather than gritty. A short soak in hot water saves hours compared with overnight, and a splash of vanilla rounds out the flavour.\n\n**Prep:** 20 min · **Rest:** 60 min (soaking)\n\n### Equipment:\n\n* High-speed blender\n* Fine-mesh sieve\n* Muslin cloth or nut milk bag\n* Large jug\n* Bowl for soaking\n\n### Ingredients:\n\n* 200 g long-grain white rice\n* 2 cinnamon sticks (about 8 cm each), broken into pieces\n* 500 ml boiling water, for soaking\n* 750 ml very cold water, plus extra to thin\n* 100 g granulated sugar, or to taste\n* 2 tsp (10 ml) pure vanilla extract\n* 1/2 tsp (1 g) ground cinnamon, plus extra to serve\n* A pinch of fine salt\n* Ice cubes, to serve\n* 240 ml cold whole milk (optional)\n\n### Instructions:\n\n1. Rinse the rice in a sieve under cold running water for 1 minute, until the water runs clear. Drain.\n2. Put the rice and broken cinnamon sticks in the bowl and pour over the boiling water. Cover and leave for 1 hour, until the rice is soft enough to crush between your fingers and the water is cloudy.\n3. Tip the rice, cinnamon and soaking water into the blender. Blend on high for 2 minutes, until the cinnamon sticks have fully broken down and the mixture looks like thick, chalky milk with no big grains.\n4. Add 250 ml of the cold water and blend for 30 seconds more.\n5. Line the sieve with a double layer of muslin and set it over the jug. Pour the blended mixture through in two batches, pressing and squeezing the cloth to extract all the liquid. Discard the gritty pulp.\n6. Strain the liquid once more through the clean sieve alone, removing any fine sediment.\n7. Stir in the remaining 500 ml cold water, sugar, vanilla, ground cinnamon and salt until the sugar dissolves. Taste: it should be gently sweet and cinnamon-scented.\n8. Stir well before serving, as the starch settles to the bottom. Use well-chilled water if you want it cold straight away, or serve over plenty of ice.\n9. Serve over plenty of ice in tall glasses, with a light dusting of cinnamon. Stir in milk for a creamier version, if you wish.\n\n### Tips:\n\n* Long-grain white rice gives the cleanest flavour. Avoid basmati or jasmine, whose perfume competes with the cinnamon.\n* Use Ceylon cinnamon sticks if you can; they are softer, blend more easily and taste more delicate than cassia.\n* Sweetness tastes lower when cold, so make it a little sweeter than you think you need.\n* For a richer drink, add 40 g blanched almonds to the soak.\n\n### Make ahead and storage:\n\n* Keep in a sealed jug or bottle in the fridge for up to 4 days. Shake or stir before each glass.\n* Freeze in ice cube trays and use to chill the drink without watering it down.\n\n### Variations:\n\n* Replace 100 ml of the water with a tin of evaporated milk for a more traditional, creamier version.\n* Add a handful of toasted sesame seeds to the blend for a nutty flavour.",
    servings: 6,
    slug: "horchata",
    time: 80,
    prepTime: 20,
    cookTime: 0,
    cuisines: [3], // Mexican
    categories: [28, 31], // Drinks, Vegetarian
  },
  {
    id: 131,
    title: "Thai Iced Tea",
    description:
      "A sweet, creamy Thai iced tea brewed strong with spiced black tea and finished with condensed milk.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/thai-iced-tea.webp"),
    content:
      "Thai iced tea, cha yen, is the orange-hued street drink made from strongly brewed spiced black tea, sweetened with sugar and condensed milk and finished with a pour of cold milk. It has to be brewed far stronger than normal, because ice will dilute it. Steeping the tea long and chilling it completely before pouring over ice keeps it bold and creamy to the last sip.\n\n**Prep:** 5 min · **Cook:** 10 min · **Rest:** 120 min (cooling and chilling)\n\n### Equipment:\n\n* Medium saucepan\n* Fine-mesh sieve or muslin\n* Large heatproof jug\n* 4 tall glasses\n\n### Ingredients:\n\n* 100 g Thai tea mix (such as ChaTraMue; it contains the spices and colouring)\n* 1 litre boiling water\n* 100 g granulated sugar\n* 120 ml sweetened condensed milk, plus extra to taste\n* 200 ml evaporated milk, or whole milk, chilled\n* Plenty of ice cubes (about 500 g)\n\n### Instructions:\n\n1. Bring the water to the boil in the saucepan, then take it off the heat. Stir in the tea mix, submerging all the leaves.\n2. Steep for 5 minutes, stirring once, until the liquid is deep amber-red and strongly aromatic with star anise and vanilla notes. Steeping longer than 8 minutes makes it bitter.\n3. Pour the tea through the fine sieve into the jug, pressing the leaves lightly. Discard the leaves.\n4. While the tea is still hot, stir in the sugar until it dissolves completely, about 30 seconds. Add the condensed milk and stir until fully blended.\n5. Leave to cool at room temperature for 30 minutes, then refrigerate for at least 90 minutes, until thoroughly cold.\n6. Taste the chilled tea. Add more condensed milk for sweetness if you like, since cold dulls sweetness.\n7. Fill the glasses to the top with ice. Pour the tea in until about 3/4 full.\n8. Slowly pour 50 ml of the evaporated milk over the top of each glass, so it swirls in marbled clouds. Stir just before drinking.\n\n### Tips:\n\n* Authentic Thai tea mix is essential for the colour and flavour. Substitute with strong Assam plus 1 star anise and a pinch of ground cardamom if you cannot find it.\n* If you are in a hurry, pour the hot tea over a full glass of ice, but the drink will be slightly weaker.\n* Use evaporated milk for a thicker, more authentic look; whole milk makes it paler and thinner.\n* For less sweetness, halve the sugar and rely on the condensed milk alone.\n\n### Make ahead and storage:\n\n* The sweetened tea concentrate keeps for 4 days in a covered jug in the fridge. Add milk and ice only when serving.\n* Freeze leftover tea in ice cube trays to avoid dilution next time.\n\n### Variations:\n\n* Use coconut milk in place of evaporated milk for a dairy-lighter version.\n* Blend with ice for a frozen slushy.\n\n### To serve:\n\n* Serve in tall glasses over lots of ice, with the evaporated milk poured on top so the layers swirl as people drink. A wide straw suits it best.\n* Pair with spicy Thai dishes such as pad kra pao, green curry or som tam; the sweetness balances chilli heat.\n* For a lighter drink, serve over ice with only 2 tbsp condensed milk and no extra evaporated milk.",
    servings: 4,
    slug: "thai-iced-tea",
    time: 135,
    prepTime: 5,
    cookTime: 10,
    cuisines: [6], // Thai
    categories: [28, 31], // Drinks, Vegetarian
  },
  {
    id: 132,
    title: "Guacamole",
    description:
      "A fresh Mexican avocado dip made with lime, onion, chilli, coriander, and salt, mashed by hand.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/guacamole.webp"),
    content:
      'Guacamole comes from the Aztec ahuacamolli, "avocado sauce", and in Mexico it is made with a few honest ingredients in a molcajete: avocado, lime, onion, chilli, coriander and salt. Grinding the onion, chilli and salt to a paste first spreads their flavour through every mouthful, and mashing the avocado by hand leaves the texture chunky and creamy. There is no tomato or garlic here, so the avocado stays the star.\n\n**Prep:** 15 min\n\n### Equipment:\n\n* Molcajete (stone mortar) or a sturdy bowl and fork\n* Sharp knife\n* Chopping board\n\n### Ingredients:\n\n* 4 ripe Hass avocados (about 700 g, or 450 g flesh)\n* 1/2 small white onion (about 50 g), very finely chopped\n* 1–2 green serrano or jalapeño chillies (about 15 g), finely chopped, seeds removed for less heat\n* 3 tbsp (about 10 g) fresh coriander leaves and tender stems, finely chopped\n* 2 tbsp (30 ml) fresh lime juice (from about 1–2 limes)\n* 3/4 tsp (4 g) fine sea salt, plus more to taste\n* 1 ripe plum tomato (about 80 g), deseeded and finely diced (optional)\n* Tortilla chips, to serve\n\n### Instructions:\n\n1. Put the onion, chilli, half the coriander and the salt in the molcajete or bowl. Grind or mash with the back of a fork for 1–2 minutes, until the mixture turns into a rough, wet, green paste.\n2. Halve each avocado, remove the stone and score the flesh in a grid while it is still in the skin. Scoop it into the bowl with a spoon.\n3. Add the lime juice and gently mash with the fork, turning and folding, for 1 minute. Stop while the mixture is still chunky, with some pieces about 1 cm across.\n4. Fold in the remaining coriander and the tomato, if using, with a few gentle strokes.\n5. Taste on a chip, as that is how it will be eaten. Add more salt or lime juice if it tastes flat; add chilli if you want heat.\n6. Serve within 20 minutes, straight from the bowl, with the chips.\n\n### Tips:\n\n* Pick avocados that yield to gentle pressure and have a pale green interior, with no brown streaks. If the avocados are not ripe, they will be bland and gummy.\n* Salt and acidity should always be tasted with a chip; plain avocado will mask the seasoning.\n* To keep leftovers green, smooth the surface, pour 1 cm of water over it, cover with cling film and refrigerate; drain the water before stirring.\n* Rinse the chopped onion under cold water for 20 seconds, if you find raw onion too sharp, then pat dry.\n\n### Make ahead and storage:\n\n* Best eaten within 30 minutes. Pressing cling film directly onto the surface keeps it green in the fridge for up to 1 day.\n* Do not freeze; the texture turns watery.\n\n### Variations:\n\n* Add 1 tbsp pomegranate seeds and a pinch of ground cumin.\n* Fold in 50 g crumbled queso fresco.\n* Swap the lime for a little lemon juice if limes are unavailable.\n\n### To serve:\n\n* With warm, salted corn tortilla chips, or alongside tacos, grilled meat, quesadillas and fajitas.\n* Spoon over tostadas with black beans, or use as a topping for huevos rancheros.\n* Make a double batch by mashing in the same ratio; keep the salt to 3/4 tsp per 4 avocados and taste as you go.',
    servings: 6,
    slug: "guacamole",
    time: 15,
    prepTime: 15,
    cookTime: 0,
    cuisines: [3], // Mexican
    categories: [29, 7, 31], // Dips and Sauces, Appetisers, Vegetarian
  },
  {
    id: 133,
    title: "Tzatziki",
    description:
      "A cool Greek dip of strained yoghurt, grated cucumber, garlic, olive oil, and dill or mint.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/tzatziki.webp"),
    content:
      "Tzatziki is Greece's cool yoghurt, cucumber and garlic dip, served with grilled meats, pitta and fried vegetables. The secret to a thick, spoonable result is removing water twice: from the cucumber with salt, and from the yoghurt by straining. A generous glug of olive oil and a little vinegar add richness and a bright edge.\n\n**Prep:** 15 min · **Rest:** 30 min\n\n### Equipment:\n\n* Coarse box grater\n* Fine sieve or colander\n* Clean tea towel or muslin\n* Medium bowl\n\n### Ingredients:\n\n* 1 large cucumber (about 350 g), unpeeled if thin-skinned, otherwise peeled\n* 1 tsp (6 g) fine sea salt, plus more to taste\n* 500 g full-fat Greek yoghurt (10% fat if possible)\n* 2 garlic cloves (about 10 g), finely grated or crushed to a paste\n* 3 tbsp (45 ml) extra virgin olive oil, plus extra for drizzling\n* 1 tbsp (15 ml) red wine vinegar, or lemon juice\n* 2 tbsp (about 6 g) fresh dill, finely chopped, or 1 tbsp mint\n* A few grinds of black pepper\n* Warm pitta or crudités, to serve\n\n### Instructions:\n\n1. Grate the cucumber on the coarse side of the grater into the sieve set over a bowl. Toss with the salt and leave for 20 minutes, until a pool of liquid has collected underneath.\n2. Meanwhile, line a second sieve with muslin, set it over a bowl and spoon in the yoghurt. Leave it to drain for the same 20 minutes if your yoghurt is thin; thick Greek yoghurt may not need it.\n3. Gather the cucumber in the tea towel and squeeze hard, over the sink, for about 30 seconds, until almost dry and no more liquid runs out. You should end up with about 200 g of dry shreds.\n4. In the medium bowl, mix the garlic, oil and vinegar into the yoghurt until smooth and glossy.\n5. Fold in the squeezed cucumber, the dill and pepper.\n6. Taste: it should be fresh, garlicky and tangy. Add a pinch more salt, but take care, as the cucumber was already salted.\n7. Cover and chill for 10 minutes, so the garlic mellows slightly and the flavours blend.\n8. Serve in a shallow bowl, swirled with extra olive oil and sprinkled with a little dill.\n\n### Tips:\n\n* Squeezing the cucumber is the most important step. Wet cucumber makes a thin, weeping dip.\n* Raw garlic grows stronger as it sits. Use 1 clove if you plan to keep it overnight.\n* Use sheep's milk or strained goat's yoghurt if you can find it; both add a tang.\n* Do not blend the cucumber; the texture should be crisp and visible.\n\n### Make ahead and storage:\n\n* Keeps for 3 days, covered, in the fridge. A little liquid will separate; stir it back in or pour it off.\n* Do not freeze.\n\n### To serve:\n\n* With souvlaki, gyros, grilled lamb or roasted vegetables, or as a meze with olives and warm bread.\n* Spoon into pitta with grilled chicken, lamb or pork souvlaki, tomato and red onion.\n* Serve beside roast lamb, keftedes (Greek meatballs), or crisp fried courgette or aubergine.\n* Thin with 1–2 tbsp cold water or lemon juice to turn it into a sauce for salads or baked potatoes.\n* Keep the dip well chilled until the last moment, as it tastes freshest cold.",
    servings: 6,
    slug: "tzatziki",
    time: 45,
    prepTime: 15,
    cookTime: 0,
    cuisines: [9], // Greek
    categories: [29, 31], // Dips and Sauces, Vegetarian
  },
  {
    id: 134,
    title: "Pesto alla Genovese",
    description:
      "A fragrant Ligurian basil sauce made with pine nuts, garlic, Parmigiano, Pecorino, and olive oil.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/pesto-alla-genovese.webp"),
    content:
      "Pesto alla Genovese is the raw basil sauce of Liguria, traditionally pounded in a marble mortar, from which it takes its name (pestare, to pound). Small-leaved Genoese basil, pine nuts, garlic, Parmigiano, Pecorino and mild olive oil are its only ingredients. A blender or food processor is quicker, but heat from the blades darkens basil, so the trick is to keep everything cold and pulse in short bursts.\n\n**Prep:** 17 min · **Cook:** 3 min\n\n### Equipment:\n\n* Marble mortar and wooden pestle, or a small food processor\n* Sharp knife\n* Small frying pan, for toasting the nuts\n\n### Ingredients:\n\n* 60 g fresh basil leaves (about 2 large bunches), stalks removed\n* 40 g pine nuts, lightly toasted and cooled\n* 1 small garlic clove (about 4 g), peeled\n* 50 g Parmigiano Reggiano, finely grated\n* 25 g Pecorino Sardo or Pecorino Romano, finely grated\n* 1/2 tsp (3 g) coarse sea salt\n* 100 ml mild extra virgin olive oil (Ligurian, if you can), chilled for 10 minutes\n* 320 g trofie or linguine, to serve (optional, for 4 portions)\n\n### Instructions:\n\n1. Toast the pine nuts in a dry frying pan over medium heat for 2–3 minutes, shaking constantly, until pale golden and fragrant. Tip onto a plate and cool completely.\n2. Wash the basil only if needed, then dry it thoroughly in a salad spinner and on a tea towel. Wet basil makes a watery pesto.\n3. If using a mortar, pound the garlic with the salt to a smooth paste. Add the pine nuts and crush. Add the basil in handfuls, grinding in a circular motion for about 5 minutes, until a bright green, creamy paste forms.\n4. If using a food processor, chill the bowl and blade for 10 minutes first. Pulse the garlic, salt and pine nuts for 10 seconds. Add the basil and pulse 5–6 times in short bursts, stopping to scrape down once.\n5. Stir in both cheeses by hand with a spoon.\n6. Pour in the olive oil in a thin stream, stirring until it is the consistency of a loose paste that falls off the spoon.\n7. Taste and adjust the salt. The pesto should be vibrant green and taste sweet, nutty and herby.\n8. To serve with pasta, cook 320 g trofie in well-salted boiling water according to the packet, until al dente. Reserve 100 ml of the cooking water, drain the pasta, and toss it off the heat with the pesto, loosening with 2–3 tbsp of the water until the sauce coats each piece.\n\n### Tips:\n\n* Never heat pesto. Stir it into hot pasta off the heat, or it will turn dark and bitter.\n* Use mild oil. A peppery oil will overpower the basil.\n* Real Genoese basil has small, tender leaves; if yours are large, use 70 g.\n* Blanching the basil for 5 seconds in boiling water, then plunging into iced water and drying, keeps the colour brighter in a processor.\n\n### Make ahead and storage:\n\n* Cover the surface with a thin layer of olive oil and refrigerate in a jar for up to 5 days.\n* Freeze in ice cube trays without the cheese for up to 3 months; stir the cheese in after thawing.\n\n### Variations:\n\n* Replace the pine nuts with blanched almonds or walnuts.\n* Add a handful of green beans and sliced potato to the pasta water for the Genoese classic.",
    servings: 4,
    slug: "pesto-alla-genovese",
    time: 20,
    prepTime: 17,
    cookTime: 3,
    cuisines: [1], // Italian
    categories: [29], // Dips and Sauces
  },
  {
    id: 135,
    title: "Muhammara",
    description:
      "A smoky Levantine dip of roasted red peppers, walnuts, pomegranate molasses, and Aleppo pepper.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/muhammara.webp"),
    content:
      "Muhammara is the smoky, sweet-and-sour red pepper and walnut dip of Aleppo, in northern Syria, now loved across the Levant. Roasting the peppers until blackened gives it a deep, barbecue-like sweetness, while pomegranate molasses adds tang and Aleppo pepper adds gentle, fruity heat. Toasted walnuts and breadcrumbs give it body, so it is thick enough to scoop.\n\n**Prep:** 10 min · **Cook:** 40 min · **Rest:** 10 min\n\n### Equipment:\n\n* Baking tray\n* Food processor\n* Frying pan for the walnuts\n* Bowl with a lid or cling film, for steaming the peppers\n\n### Ingredients:\n\n* 4 large red peppers (about 800 g)\n* 100 g walnut halves\n* 40 g fresh or dried breadcrumbs (about 1 slice of day-old bread, crumbed)\n* 2 garlic cloves (about 10 g), peeled\n* 2 tbsp (30 ml) pomegranate molasses\n* 1 tbsp (15 ml) fresh lemon juice\n* 2 tsp (4 g) Aleppo pepper (pul biber), or 1 tsp chilli flakes plus 1/2 tsp sweet paprika\n* 1 tsp (2 g) ground cumin\n* 3/4 tsp (4 g) fine salt\n* 4 tbsp (60 ml) extra virgin olive oil, plus extra to serve\n* A few walnut halves and a pinch of Aleppo pepper, to garnish\n\n### Instructions:\n\n1. Heat the oven to 240°C (220°C fan), or its highest setting, with a rack in the top third. Put the peppers on the baking tray.\n2. Roast the peppers for 30 minutes, turning them every 10 minutes, until the skins are blistered and charred black in places and the peppers have collapsed.\n3. Meanwhile, toast the walnuts in the dry frying pan over medium heat for 5–6 minutes, stirring often, until they smell nutty and darken slightly. Tip onto a plate to cool.\n4. Transfer the hot peppers to the bowl and cover tightly. Leave to steam for 10 minutes, which loosens the skins.\n5. Peel off the skins, then tear out the stalks and seeds. Do not rinse the peppers, as the juices carry the smoky flavour. Drain off excess liquid.\n6. Put the walnuts, breadcrumbs and garlic in the food processor and pulse for 10 seconds, until coarsely ground.\n7. Add the peppers, pomegranate molasses, lemon juice, Aleppo pepper, cumin and salt. Blend for 30 seconds, then, with the machine running, pour in the oil, until you have a thick, slightly textured paste.\n8. Taste and adjust. It should be sweet, tangy and smoky with a gentle warmth. Add salt, lemon or molasses as needed.\n9. Spoon into a bowl, swirl with oil, then top with whole walnuts and a pinch of Aleppo pepper.\n\n### Tips:\n\n* Jarred roasted peppers (about 400 g, drained and patted dry) will work in a hurry, but the flavour is milder. Skip steps 1, 2, 4 and 5 and add 1/2 tsp smoked paprika.\n* The breadcrumbs soak up excess moisture; add 1 tbsp more if the dip is runny.\n* Pomegranate molasses varies in sourness. Add it a little at a time.\n* A rustic, coarse texture is traditional; do not purée to smoothness.\n\n### Make ahead and storage:\n\n* The dip improves after a day. Keep covered in the fridge for up to 5 days.\n* Freeze for up to 2 months; thaw in the fridge and stir.\n\n### To serve:\n\n* At room temperature with warm flatbread, vegetable sticks or as a topping for grilled chicken or fish.",
    servings: 6,
    slug: "muhammara",
    time: 60,
    prepTime: 10,
    cookTime: 40,
    cuisines: [12], // Lebanese
    categories: [29, 7, 31], // Dips and Sauces, Appetisers, Vegetarian
  },
  {
    id: 136,
    title: "Dan Dan Noodles",
    description:
      "Sichuan street noodles tossed in chilli oil and sesame sauce, topped with crispy pork and preserved greens.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/dan-dan-noodles.webp"),
    content:
      "Dan dan mian is Sichuan's classic street noodle, named after the shoulder poles (dan dan) vendors once carried. A spoonful of chilli oil, sesame paste, soy and Sichuan pepper sits at the bottom of the bowl, and the noodles are tossed through it and topped with crisp, savoury pork and preserved vegetable. The dish is about layered contrasts: nutty, spicy, numbing, salty and sweet in each bite.\n\n**Prep:** 15 min · **Cook:** 25 min\n\n### Equipment:\n\n* Wok or large frying pan\n* Large pot for the noodles\n* Spice grinder or pestle and mortar\n* 4 deep bowls\n\n### Ingredients:\n\n**For the pork topping:**\n\n* 250 g minced pork (20% fat)\n* 2 tbsp (30 ml) vegetable oil\n* 3 tbsp (about 30 g) ya cai (Sichuan preserved mustard greens), rinsed and chopped\n* 2 tbsp (30 ml) Shaoxing wine\n* 1 tbsp (15 ml) light soy sauce\n* 1 tsp (4 g) sugar\n* 1/2 tsp (1 g) ground Sichuan pepper\n\n**For the sauce (divided between 4 bowls):**\n\n* 4 tbsp (60 g) Chinese sesame paste, or tahini\n* 4 tbsp (60 ml) light soy sauce\n* 2 tbsp (30 ml) Chinkiang black vinegar\n* 4 tbsp (60 ml) Sichuan chilli oil with sediment\n* 2 tsp (8 g) sugar\n* 1 tsp (2 g) ground toasted Sichuan pepper\n* 4 garlic cloves (about 20 g), grated\n* 8 tbsp (120 ml) hot noodle cooking water, or chicken stock\n\n**For the noodles:**\n\n* 400 g fresh thin wheat noodles, or 300 g dried\n* 200 g pak choi or choy sum, halved\n* 3 spring onions, finely sliced\n* 2 tbsp (about 15 g) roasted peanuts, crushed\n\n### Instructions:\n\n1. Mix the sesame paste with 3 tbsp warm water in a small bowl to loosen it to the consistency of double cream. Set out the 4 bowls and divide the soy sauce, vinegar, chilli oil, sugar, Sichuan pepper and garlic between them. Spoon in the sesame paste. Leave the bowls to one side.\n2. Heat the vegetable oil in the wok over high heat for 1 minute, until shimmering. Add the pork and break it up. Fry for 5–6 minutes without stirring too much, until the fat renders and the pork turns crisp and golden brown.\n3. Add the ya cai and fry for 2 minutes, until aromatic. Pour in the Shaoxing wine, soy sauce, sugar and Sichuan pepper. Cook for 2 minutes until the liquid has evaporated and the pork looks dry and glossy.\n4. Tip the pork into a bowl. Wipe the wok clean.\n5. Bring a large pot of water to a rolling boil. Blanch the pak choi for 1 minute until bright green but crunchy, lift out and set aside.\n6. Boil the noodles in the same water for 3–4 minutes if fresh, or 7–8 minutes if dried, until just tender with a little bite.\n7. Scoop 8 tbsp of the hot noodle water into the bowls, 2 tbsp each, and whisk in the sauce so it becomes smooth and emulsified.\n8. Drain the noodles well and divide among the bowls. Top with pak choi, the pork and ya cai mixture, spring onions and peanuts.\n9. Serve immediately, instructing everyone to toss thoroughly from the bottom before eating.\n\n### Tips:\n\n* Authentic ingredients matter. Look for ya cai, Chinkiang vinegar and Sichuan chilli oil at Asian grocers.\n* Toast whole Sichuan peppercorns in a dry pan for 1–2 minutes, then grind, for the freshest numbing sensation.\n* Tahini is not as nutty as Chinese sesame paste. Add 1/2 tsp toasted sesame oil per bowl if using it.\n* Keep the sauce in the bottom of the bowl; the noodles need to be hot to absorb it.\n\n### Make ahead and storage:\n\n* The pork topping keeps for 4 days in the fridge, or 2 months in the freezer. Reheat in a hot pan for 3–4 minutes.\n* The sauce base (without hot water) keeps for 5 days in the fridge. Assemble the noodles fresh.\n\n### Variations:\n\n* Use crumbled firm tofu or chopped shiitake mushrooms for a vegetarian version.\n* Reduce the chilli oil to 2 tbsp for milder bowls.",
    servings: 4,
    slug: "dan-dan-noodles",
    time: 40,
    prepTime: 15,
    cookTime: 25,
    cuisines: [2], // Chinese
    categories: [27, 22], // Noodles, Pork
  },
  {
    id: 137,
    title: "Yakisoba",
    description:
      "Japanese stir-fried wheat noodles with pork, cabbage, and vegetables in a tangy yakisoba sauce.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/yakisoba.webp"),
    content:
      "Yakisoba is Japan's favourite fast noodle dish, sold at festival stalls and in school canteens. Wheat noodles are stir-fried hot and fast with pork, cabbage and carrot, then coated in a tangy, fruity sauce much like Worcestershire. Loosening the noodles first and cooking in stages over high heat gives light, bouncy noodles rather than a soggy clump.\n\n**Prep:** 15 min · **Cook:** 15 min\n\n### Equipment:\n\n* Large wok or 32 cm frying pan\n* Long chopsticks or tongs\n* Small bowl for the sauce\n\n### Ingredients:\n\n**For the sauce:**\n\n* 3 tbsp (45 ml) Worcestershire sauce\n* 3 tbsp (45 ml) tomato ketchup\n* 2 tbsp (30 ml) oyster sauce\n* 1 tbsp (15 ml) soy sauce\n* 1 tbsp (15 g) light brown sugar\n\n**For the stir-fry:**\n\n* 3 packs (about 150 g each) fresh yakisoba noodles\n* 250 g pork belly or pork shoulder, thinly sliced into 3 cm strips\n* 3 tbsp (45 ml) vegetable oil, divided\n* 1/2 small white cabbage (about 300 g), cut into 3 cm pieces\n* 1 medium carrot (about 100 g), cut into thin matchsticks\n* 1 medium onion (about 150 g), thinly sliced\n* 100 g shiitake or button mushrooms, sliced\n* Salt and black pepper\n\n**To finish:**\n\n* 2 tbsp (about 8 g) aonori (dried seaweed flakes), or sliced spring onions\n* 2 tbsp (about 15 g) pickled red ginger (beni shoga)\n* Japanese mayonnaise, optional\n\n### Instructions:\n\n1. Whisk the Worcestershire sauce, ketchup, oyster sauce, soy sauce and sugar together in the small bowl until the sugar dissolves.\n2. Put the noodles in a heatproof bowl, pour over boiling water and leave for 1 minute. Gently separate the strands with chopsticks, drain well and set aside. Do not soak any longer.\n3. Heat 1 tbsp oil in the wok over high heat for 1 minute, until it begins to smoke. Add the pork, season with salt and pepper and stir-fry for 3–4 minutes, until browned and cooked through. Remove to a plate.\n4. Add 1 tbsp oil. Stir-fry the onion and carrot for 2 minutes, until they begin to soften. Add the mushrooms and cook for 2 minutes more, until golden.\n5. Add the cabbage and stir-fry for 2 minutes, until it wilts but still has a crisp edge.\n6. Push the vegetables to one side, add the remaining 1 tbsp oil and tip in the noodles. Fry for 2 minutes, tossing, until they heat through and start to take on some colour.\n7. Return the pork to the wok. Pour the sauce around the edge of the pan and toss everything for 1–2 minutes, until the noodles are glossy and evenly coated, and the sauce has been absorbed.\n8. Taste and season. Divide among 4 plates and top with aonori, pickled ginger and a drizzle of mayonnaise, if you like.\n\n### Tips:\n\n* Work over high heat the whole time. A crowded, cool pan will steam the noodles.\n* Cook in two batches if your wok is smaller than 32 cm.\n* Pork belly gives richness; use loin if you prefer leaner meat, but add 1 tsp extra oil.\n* Dried ramen noodles will work too: boil for 2 minutes less than the pack says, then rinse under cold water.\n\n### Make ahead and storage:\n\n* Eat straight away for best texture. Leftovers keep for 2 days in the fridge.\n* Reheat in a hot pan with a splash of water for 3 minutes. Do not freeze.\n\n### Variations:\n\n* Swap pork for 250 g raw prawns, cooked for 2 minutes until pink.\n* Top with a fried egg for a heartier meal.",
    servings: 4,
    slug: "yakisoba",
    time: 30,
    prepTime: 15,
    cookTime: 15,
    cuisines: [5], // Japanese
    categories: [3, 27], // Dinner, Noodles
  },
  {
    id: 138,
    title: "Khao Soi",
    description:
      "A northern Thai curry noodle soup with coconut milk, braised chicken, egg noodles, and crispy noodles.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/khao-soi.webp"),
    content:
      "Khao soi is the signature dish of Chiang Mai: a rich, golden coconut curry broth over soft egg noodles, topped with a nest of crisp fried noodles. The curry paste leans on Burmese and Muslim Yunnanese influences, with turmeric, curry powder and dried chilli. Frying the paste in the thick top of the coconut milk until it splits is what gives the broth its depth and its glossy red oil.\n\n**Prep:** 20 min · **Cook:** 70 min\n\n### Equipment:\n\n* Food processor or pestle and mortar\n* Large heavy saucepan or casserole\n* Pot for boiling the noodles\n* Small pan for frying the crispy noodles\n\n### Ingredients:\n\n**For the curry paste:**\n\n* 6 dried long red chillies (about 10 g), deseeded and soaked in hot water for 15 minutes\n* 4 shallots (about 100 g), peeled and chopped\n* 4 garlic cloves (about 20 g), peeled\n* 25 g fresh ginger, peeled and chopped\n* 25 g fresh turmeric, peeled and chopped, or 1 tsp ground turmeric\n* 1 tbsp (6 g) coriander seeds, toasted and ground\n* 1 tsp (2 g) ground cumin\n* 1 tbsp (7 g) Madras curry powder\n* 1 stalk lemongrass, tender white part only (about 15 g), sliced\n* 1 tsp (6 g) shrimp paste (optional)\n* 1 tsp (6 g) fine salt\n\n**For the curry:**\n\n* 2 x 400 ml tins full-fat coconut milk, not shaken\n* 800 g bone-in, skin-on chicken thighs (about 6 thighs)\n* 500 ml chicken stock\n* 2 tbsp (30 ml) fish sauce\n* 1 tbsp (15 g) palm or light brown sugar\n\n**For the noodles and toppings:**\n\n* 400 g fresh egg noodles (about 100 g of this for crisping), or 300 g dried\n* 150 ml vegetable oil, for frying\n* 4 tbsp (about 30 g) pickled mustard greens, chopped\n* 4 spring onions, sliced\n* 2 limes, cut into wedges\n* 2 tbsp (about 20 g) shallots, thinly sliced, for serving\n* Chilli oil, to serve\n\n### Instructions:\n\n1. Drain the chillies and blend them with the remaining paste ingredients in the food processor for 2–3 minutes, adding 2–3 tbsp of water as needed, until a smooth, thick paste forms.\n2. Spoon the thick cream from the top of the tins into the saucepan. Heat over medium heat for 5 minutes, until the oil starts to separate and shimmer.\n3. Add the paste and fry for 5–6 minutes, stirring constantly, until fragrant, darker in colour, and the oil is red.\n4. Add the chicken and stir to coat in the paste for 3 minutes. Pour in the remaining coconut milk and stock, then add the fish sauce and sugar.\n5. Bring to a boil, then lower to a low simmer. Cover partially and cook for 45 minutes, until the chicken is falling off the bone and the broth is thick enough to coat a spoon. The chicken should reach at least 75°C inside.\n6. Meanwhile, set aside 100 g of the noodles. Heat the vegetable oil in a small pan to 180°C and fry the 100 g noodles in a loose nest for 1–2 minutes, until golden and crisp. Drain on kitchen paper.\n7. Boil the rest of the noodles for 3 minutes if fresh (follow the pack if dried), until tender. Drain and divide among 4 deep bowls.\n8. Taste the broth and adjust with fish sauce for salt, lime for sourness or sugar for sweetness. Lift out the chicken, pull it off the bone in large chunks if you like, and return it.\n9. Ladle the curry and chicken over the noodles. Top with crispy noodles, mustard greens, spring onions and shallots. Serve with lime wedges and chilli oil.\n\n### Tips:\n\n* Do not shake the coconut milk tins; you need the thick cream on top.\n* Bone-in thighs give a richer broth than breast meat, which dries out.\n* Taste for balance: salty from fish sauce, sweet from sugar, sour from lime.\n* Use ready-made khao soi paste if short on time; 4 tbsp replaces the homemade paste.\n\n### Make ahead and storage:\n\n* The curry (without noodles) keeps for 4 days in the fridge and freezes for up to 3 months.\n* Reheat gently until simmering for 10 minutes. Cook the noodles fresh.\n\n### Variations:\n\n* Use firm tofu and vegetable stock, with soy sauce instead of fish sauce.\n* Use beef short rib, simmered for 2 hours.",
    servings: 4,
    slug: "khao-soi",
    time: 90,
    prepTime: 20,
    cookTime: 70,
    cuisines: [6], // Thai
    categories: [27, 8, 18], // Noodles, Soups, Chicken
  },
  {
    id: 139,
    title: "Carrot Cake",
    description:
      "A moist, spiced American layer cake with grated carrots and walnuts, topped with cream cheese frosting.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/carrot-cake.webp"),
    content:
      "Carrot cake is the American bakery classic: a moist, spiced layer cake studded with grated carrot and walnuts and finished with a tangy cream cheese frosting. Using oil rather than butter keeps the crumb tender for days, and finely grated carrot melts into the batter so the cake stays soft. Chilling the frosting and letting the cakes cool completely stops the layers from sliding.\n\n**Prep:** 30 min · **Cook:** 40 min · **Rest:** 110 min (cooling and chilling)\n\n### Equipment:\n\n* Two 20 cm round cake tins, greased and base-lined with baking paper\n* Electric hand whisk or stand mixer\n* Box grater\n* Wire rack\n* Palette knife\n\n### Ingredients:\n\n**For the cake:**\n\n* 300 g plain flour\n* 2 tsp (8 g) baking powder\n* 1 tsp (5 g) bicarbonate of soda\n* 2 tsp (4 g) ground cinnamon\n* 1 tsp (2 g) ground mixed spice\n* 1/2 tsp (1 g) ground ginger\n* 1/2 tsp (3 g) fine salt\n* 4 large eggs\n* 250 g soft light brown sugar\n* 250 ml sunflower or vegetable oil\n* 1 tsp (5 ml) vanilla extract\n* 300 g carrots, peeled and finely grated (about 3 medium)\n* 100 g walnuts, roughly chopped and toasted, plus 30 g to decorate\n* 100 g sultanas (optional)\n\n**For the cream cheese frosting:**\n\n* 100 g unsalted butter, softened\n* 300 g full-fat cream cheese, cold\n* 250 g icing sugar, sifted\n* 1 tsp (5 ml) vanilla extract\n* Finely grated zest of 1/2 lemon\n\n### Instructions:\n\n1. Heat the oven to 180°C (160°C fan). Toast the walnuts on a tray for 6–8 minutes until fragrant, then cool and chop.\n2. Sift the flour, baking powder, bicarbonate of soda, spices and salt into a large bowl.\n3. In a second bowl, whisk the eggs and sugar with the electric whisk for 3 minutes, until pale and thick. Slowly pour in the oil and vanilla, whisking until smooth and glossy.\n4. Fold the dry ingredients into the wet in two additions, using a spatula, until just combined. Fold in the carrots, walnuts and sultanas, if using. Do not overmix.\n5. Divide the batter between the tins and level. Bake for 35–40 minutes, until risen, a deep golden brown and a skewer comes out clean. The cakes should spring back when lightly pressed.\n6. Cool in the tins for 10 minutes, then turn out onto a wire rack. Cool completely, for about 1 hour, before frosting.\n7. For the frosting, beat the butter and icing sugar for 2 minutes until pale and light. Add the cream cheese, vanilla and zest and mix on low speed for 20–30 seconds, until just smooth. Overmixing makes cream cheese frosting runny. Chill for 30 minutes to firm up.\n8. Place one cake layer on a plate and spread over a third of the frosting. Top with the second layer and spread the remaining frosting over the top (and sides, if you like).\n9. Decorate with the reserved chopped walnuts. Chill for 10 minutes before slicing into 12 portions.\n\n### Tips:\n\n* Grate the carrots on the fine side of the grater for the most moist, even texture.\n* Use full-fat block cream cheese, not the tub variety, which is too soft.\n* If the frosting is too loose, chill it for another 15 minutes; if too stiff, beat gently for 10 seconds.\n* Add 100 g crushed pineapple (well drained) for extra moisture, if desired.\n\n### Make ahead and storage:\n\n* Keep the frosted cake in the fridge in an airtight container for up to 4 days. Bring it to room temperature for 30 minutes before serving.\n* Unfrosted layers freeze for up to 2 months, wrapped well in cling film.\n\n### Variations:\n\n* Bake as a 23 cm square traybake for 40–45 minutes and cut into 12 squares.\n* Replace walnuts with pecans.",
    servings: 12,
    slug: "carrot-cake",
    time: 180,
    prepTime: 30,
    cookTime: 40,
    cuisines: [14], // American
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
  {
    id: 140,
    title: "Basque Cheesecake",
    description:
      "A crustless San Sebastián-style cheesecake with a deeply caramelised top and a soft, creamy centre.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/basque-cheesecake.webp"),
    content:
      "Tarta de queso, the Basque burnt cheesecake from San Sebastián, is crustless, rustic and deliberately scorched. A very hot oven blackens the top while the middle stays soft and custardy, almost molten. It takes ten minutes of mixing, and the main rule is to leave it alone: the dramatic puff, the wobble and the dark top are all intended.\n\n**Prep:** 15 min · **Cook:** 45 min · **Rest:** 180 min (cooling and chilling)\n\n### Equipment:\n\n* 20 cm springform tin (at least 7 cm deep)\n* 2 large sheets of baking paper\n* Electric hand whisk or stand mixer\n* Wire rack\n\n### Ingredients:\n\n* 900 g full-fat cream cheese, at room temperature (take it out of the fridge 1 hour ahead)\n* 250 g caster sugar\n* 6 large eggs, at room temperature\n* 300 ml double cream\n* 2 tbsp (16 g) plain flour\n* 1 tsp (5 ml) vanilla extract\n* 1/4 tsp (1.5 g) fine salt\n* Butter, for greasing\n\n### Instructions:\n\n1. Heat the oven to 230°C (210°C fan) with a rack in the middle. Butter the tin lightly. Crumple two sheets of baking paper, then flatten them and cross them inside the tin so they overhang by 5 cm all around. The creases give the cake its rumpled look.\n2. In a large bowl, beat the cream cheese and sugar on medium speed for 2 minutes, until completely smooth with no lumps. Scrape down the sides.\n3. Add the eggs one at a time, beating for 20 seconds after each, until fully incorporated. Scrape the bowl between additions.\n4. Pour in the cream and vanilla and beat on low for 20 seconds. Sift in the flour and salt and mix for just 10 seconds, until smooth. The batter will be very loose and pourable.\n5. Pour into the lined tin. Tap it firmly on the work surface twice to knock out air bubbles.\n6. Bake in the middle of the oven for 40–45 minutes, until the top is deep mahogany brown, almost black in places, and the cake is puffed. The centre should still wobble like jelly when you nudge the tin.\n7. Transfer to a wire rack. The cake will sink and crack as it cools; this is normal. Cool for 1 hour in the tin, until room temperature.\n8. Cover loosely and refrigerate for at least 2 hours, until fully set and chilled. Chilling is what turns the creamy centre into a silky, sliceable texture.\n9. Remove from the tin using the paper overhang, peel away the paper and slice with a hot, dry knife, wiping between cuts. Serve in thin wedges.\n\n### Tips:\n\n* Everything must be at room temperature or the batter will be lumpy and the cake may crack unevenly.\n* Ovens vary. If the top darkens too quickly before 35 minutes, move the tin down one shelf.\n* Do not bake until the centre feels firm. It will overbake and become dry and cakey.\n* For serving at the best texture, take it out of the fridge 30 minutes before cutting.\n\n### Make ahead and storage:\n\n* Keeps for 4 days covered in the fridge, and tastes best on days 1–2.\n* Freeze sliced portions for up to 1 month; thaw overnight in the fridge.\n\n### Variations:\n\n* Replace 50 g of the sugar with light brown sugar for a caramel note.\n* Serve with macerated strawberries, or a spoonful of Pedro Ximénez sherry.",
    servings: 10,
    slug: "basque-cheesecake",
    time: 240,
    prepTime: 15,
    cookTime: 45,
    cuisines: [8], // Spanish
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
  {
    id: 141,
    title: "Victoria Sponge",
    description:
      "A classic British sponge sandwich filled with raspberry jam and whipped cream, dusted with caster sugar.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/victoria-sponge.webp"),
    content:
      "The Victoria sponge is Britain's emblematic teatime cake, named for the queen who liked a slice with her afternoon tea. It is built on the classic equal-weight method, in which butter, sugar, eggs and flour are all weighed to the same amount as the eggs. The cake needs only jam and cream, so the sponge itself must be light and tender; thorough creaming and gentle folding do the work.\n\n**Prep:** 25 min · **Cook:** 25 min · **Rest:** 30 min\n\n### Equipment:\n\n* Two 20 cm sandwich tins, greased and base-lined with baking paper\n* Electric hand whisk or stand mixer\n* Large metal spoon or spatula\n* Wire rack\n* Sieve\n\n### Ingredients:\n\n**For the sponge:**\n\n* 4 large eggs (about 220 g in shell weight, once cracked about 200 g), at room temperature\n* 200 g unsalted butter, very soft\n* 200 g caster sugar, plus 1 tbsp for dusting\n* 200 g self-raising flour\n* 1 tsp (4 g) baking powder\n* 1 tsp (5 ml) vanilla extract\n* 1–2 tbsp (15–30 ml) milk, as needed\n\n**For the filling:**\n\n* 150 g good raspberry jam\n* 200 ml double cream, well chilled\n* 1 tbsp (8 g) icing sugar\n* 1/2 tsp (2.5 ml) vanilla extract\n\n### Instructions:\n\n1. Heat the oven to 180°C (160°C fan). Put the oven rack in the middle. Make sure the butter is soft enough to dent with a finger.\n2. Beat the butter and sugar together with the whisk for 4–5 minutes, until very pale, almost white, and fluffy. This incorporates air and is the foundation of the texture.\n3. Beat the eggs lightly with the vanilla in a jug. Add them to the butter mixture a little at a time, beating well after each addition. If it begins to curdle, add 1 tbsp of the flour.\n4. Sift in the flour and baking powder. Fold in with a large metal spoon using figure-of-eight movements, until no streaks of flour remain. Add the milk, a splash at a time, until the batter drops off the spoon in a soft, heavy dollop.\n5. Divide the batter evenly between the tins, ideally weighing for accuracy, and smooth the tops, making a very slight dip in the centre.\n6. Bake for 22–25 minutes, until golden, well risen and springy. A skewer in the centre should come out clean and the cakes should have shrunk slightly from the edges.\n7. Cool in the tins for 5 minutes, then turn out onto a wire rack and peel off the paper. Cool completely for 30 minutes.\n8. Whip the cream, icing sugar and vanilla to soft peaks, about 1–2 minutes. Stop as soon as it holds its shape.\n9. Place one sponge upside down on a plate. Spread with the jam, then the cream. Top with the other sponge, golden side up, and dust with the 1 tbsp caster sugar. Cut into 8 slices.\n\n### Tips:\n\n* Weigh the eggs in their shells and match the butter, sugar and flour to that weight if your eggs are not large.\n* Do not open the oven door during the first 18 minutes, or the sponges can sink.\n* Do not whip the cream too far; it will turn grainy and stiff.\n* Use jam with a good fruit flavour. Spread it generously but not so thick it squeezes out.\n\n### Make ahead and storage:\n\n* Bake the sponges a day ahead and keep wrapped in cling film at room temperature. Fill just before serving.\n* Filled cake keeps for 2 days in the fridge. Eat at room temperature.\n* Unfilled sponges freeze for up to 2 months.\n\n### Variations:\n\n* Add the zest of a lemon to the batter and use lemon curd with the cream.\n* Fold fresh raspberries into the cream.",
    servings: 8,
    slug: "victoria-sponge",
    time: 80,
    prepTime: 25,
    cookTime: 25,
    cuisines: [20], // British
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
  {
    id: 142,
    title: "Feijoada",
    description:
      "Brazil's national stew of black beans slow-cooked with smoked sausage, pork ribs, bacon, and beef.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/feijoada.webp"),
    content:
      "Feijoada is Brazil's national dish: black beans stewed for hours with smoked and cured pork and beef until the broth turns thick, dark and deeply savoury. Traditionally it is a Saturday lunch for a crowd, served with rice, sautéed greens, farofa and orange slices to cut the richness. Cooking the beans with the meats rather than separately, and mashing a few beans against the pot, gives the characteristic velvet body.\n\n**Prep:** 30 min · **Cook:** 210 min\n\n### Equipment:\n\n* Large heavy casserole or stockpot, about 6 litres\n* Wooden spoon\n* Large frying pan for the greens\n\n### Ingredients:\n\n**For the feijoada:**\n\n* 500 g dried black beans, soaked overnight in plenty of cold water, then drained\n* 500 g smoked pork ribs, cut into individual ribs\n* 300 g smoked sausage (linguiça or chorizo), cut into 3 cm slices\n* 200 g smoked bacon or pancetta, in 3 cm chunks\n* 400 g beef brisket or chuck, cut into 4 cm cubes\n* 2 tbsp (30 ml) vegetable oil\n* 2 large onions (about 400 g), finely chopped\n* 6 garlic cloves (about 30 g), minced\n* 3 bay leaves\n* 2 litres water, plus more as needed\n* 1 orange, peel only, in 3 strips (optional)\n* 2 tsp (12 g) fine salt, added near the end, to taste\n* 1 tsp (2 g) freshly ground black pepper\n\n**To serve:**\n\n* 600 g cooked long-grain white rice\n* 400 g collard greens or spring greens, finely shredded\n* 2 tbsp (30 ml) olive oil\n* 2 garlic cloves, sliced\n* 2 oranges, sliced into rounds\n* Farofa (toasted cassava flour), optional\n\n### Instructions:\n\n1. Put the drained beans in the casserole with the 2 litres of water and the bay leaves. Bring to the boil over high heat, skimming off any grey foam for about 5 minutes. Reduce to a bare simmer.\n2. Add the smoked ribs, brisket and orange peel to the beans. Simmer, partly covered, for 1 hour, adding hot water so the beans are always covered by 3 cm.\n3. Meanwhile, heat the oil in a frying pan over medium heat. Brown the bacon for 4–5 minutes until the fat renders, then add the sausage for 3 minutes. Tip both, with their fat, into the pot.\n4. Fry the onions in the same pan for 8–10 minutes, until soft and golden. Add the garlic for 1 minute. Stir it into the pot.\n5. Continue to simmer gently for 1 hour 45 minutes, stirring every 20 minutes, until the beans are completely tender, the brisket is soft and the broth has thickened.\n6. Remove 3 ladlefuls of beans and mash them to a coarse paste. Stir this back in and simmer uncovered for 20 minutes, until the stew is thick and glossy and coats a spoon.\n7. Taste, then add the salt and pepper. Salting earlier can toughen the bean skins. Discard the bay leaves and orange peel.\n8. For the greens, heat the olive oil in the frying pan over high heat. Fry the sliced garlic for 30 seconds, until golden. Add the greens and toss for 2–3 minutes, until bright green and tender.\n9. Serve the feijoada in deep bowls with rice, greens, orange slices and farofa, if using.\n\n### Tips:\n\n* If you use salted pork (the traditional carne seca), soak it in cold water for 12 hours, changing the water 3 times, and reduce the added salt.\n* The beans must never boil hard; a gentle bubble keeps them whole.\n* Orange slices on the side are not decoration. Their acid cuts the richness.\n* A pressure cooker cuts the cooking time: 40 minutes at high pressure after the initial boil.\n\n### Make ahead and storage:\n\n* The stew improves overnight. Keep for 4 days in the fridge.\n* Freeze in portions for up to 3 months. Reheat slowly with a splash of water for 15–20 minutes, stirring.\n\n### Variations:\n\n* Leave out the beef and use more sausage for a quicker version.\n* Add a smoked pork hock for body.",
    servings: 8,
    slug: "feijoada",
    time: 240,
    prepTime: 30,
    cookTime: 210,
    cuisines: [15], // Brazilian
    categories: [26, 22, 34], // Stews, Pork, Beans and Lentils
  },
  {
    id: 143,
    title: "Egusi Soup",
    description:
      "A rich Nigerian soup of ground melon seeds simmered with palm oil, assorted meats, stockfish, and greens.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/egusi-soup.webp"),
    content:
      "Egusi soup is a staple of Nigerian cooking, thickened with ground melon seeds that give it a nutty, almost scrambled-egg texture. It is built from a spicy base of peppers and palm oil, then enriched with assorted meats, stockfish and leafy greens. It is usually eaten with pounded yam or eba. Frying the ground egusi in palm oil until it clumps, instead of stirring it into liquid, is the traditional method for rich curds.\n\n**Prep:** 20 min · **Cook:** 70 min\n\n### Equipment:\n\n* Large heavy pot with a lid, about 5 litres\n* Blender\n* Wooden spoon\n\n### Ingredients:\n\n**For the pepper base:**\n\n* 3 red bell peppers (about 450 g), deseeded and chopped\n* 2 Scotch bonnet chillies (about 20 g), stalks removed\n* 1 large onion (about 200 g), roughly chopped, divided\n* 3 tbsp (45 ml) water, for blending\n\n**For the soup:**\n\n* 250 g ground egusi (melon seeds)\n* 120 ml palm oil\n* 500 g beef (such as chuck), cut into 2 cm cubes\n* 300 g goat meat or shin of beef, cut into 2 cm cubes\n* 50 g dried stockfish or dried fish, soaked in hot water for 20 minutes\n* 1 tbsp (about 15 g) ground crayfish\n* 2 stock cubes, crumbled\n* 800 ml hot water, divided\n* 300 g fresh spinach or bitter leaf, washed and roughly chopped\n* 1 tsp (6 g) fine salt, or to taste\n* Pounded yam, eba or rice, to serve\n\n### Instructions:\n\n1. Put the beef and goat in the pot with half the chopped onion, 1 stock cube, 1/2 tsp salt and 400 ml hot water. Cover and simmer for 40 minutes, until the meat is nearly tender.\n2. Blend the peppers, chillies, remaining onion and 3 tbsp water for 1 minute, until smooth.\n3. Add the drained stockfish to the meat and cook for 10 minutes. Keep the stock in the pot.\n4. In a separate heavy pan, heat the palm oil over medium heat for 2 minutes, until it clears and thins slightly. Do not let it smoke.\n5. Add the blended pepper mixture and fry for 12–15 minutes, stirring often, until the water has evaporated and the sauce has thickened and darkened, with oil separating at the edges.\n6. Stir the ground egusi into the pepper base. Cook for 5 minutes without stirring too much, letting it form soft clumps. Do not break up the lumps.\n7. Tip the pepper and egusi mixture into the pot with the meats and stock. Add the crayfish, remaining stock cube and enough of the remaining hot water to loosen it to a thick soup.\n8. Cover and simmer over low heat for 15 minutes, stirring gently every 5 minutes, until the egusi is cooked and the oil floats on top.\n9. Stir in the spinach and cook for 3–4 minutes, until wilted and tender. Taste and season with salt.\n10. Remove from the heat and let it rest for 3 minutes before serving hot with pounded yam or eba.\n\n### Tips:\n\n* Palm oil is essential for flavour and colour. If unavailable, use vegetable oil with 1 tsp paprika, though the taste will differ.\n* Keep the heat moderate. High heat scorches the egusi and makes the soup bitter.\n* Bitter leaf, ugu (pumpkin leaf) and spinach all work. Wash bitter leaf thoroughly to reduce the bitterness.\n* Reduce the Scotch bonnets to 1 for a milder soup.\n\n### Make ahead and storage:\n\n* Keeps for 4 days in the fridge. Egusi thickens on cooling, so add a splash of water when reheating.\n* Freeze for up to 3 months without the greens, which are best added fresh.\n\n### Variations:\n\n* Swap the meat for 600 g smoked fish or prawns.\n* Add 1 tbsp locust beans (iru) for a deeper savoury flavour.",
    servings: 6,
    slug: "egusi-soup",
    time: 90,
    prepTime: 20,
    cookTime: 70,
    cuisines: [18], // West African
    categories: [8, 26], // Soups, Stews
  },
  {
    id: 144,
    title: "Coq au Vin",
    description:
      "A classic Burgundian braise of chicken in red wine with lardons, mushrooms, and pearl onions.",
    difficulty: "hard",
    budget: "pricey",
    image: seedImage("recipes/coq-au-vin.webp"),
    content:
      "Coq au vin is the great Burgundian braise, once a way to tenderise an old rooster in the region's red wine. Today it uses chicken pieces, smoked lardons, small onions and mushrooms in a glossy, deep-purple sauce. Browning every ingredient properly and reducing the wine before the chicken goes in are the two steps that stop the sauce from tasting sour or raw.\n\n**Prep:** 30 min · **Cook:** 150 min\n\n### Equipment:\n\n* Large heavy casserole or Dutch oven (5 litre) with a lid\n* Large frying pan\n* Slotted spoon\n* Instant-read thermometer\n\n### Ingredients:\n\n**For the braise:**\n\n* 1.8 kg bone-in, skin-on chicken thighs and drumsticks (about 6 thighs and 6 drumsticks)\n* 200 g smoked lardons or thick-cut smoked bacon, cut into 1 cm strips\n* 2 tbsp (30 ml) olive oil\n* 3 tbsp (45 g) unsalted butter, divided\n* 1 large onion (about 200 g), finely chopped\n* 2 carrots (about 200 g), diced\n* 4 garlic cloves (about 20 g), crushed\n* 2 tbsp (30 g) tomato paste\n* 3 tbsp (24 g) plain flour\n* 750 ml red Burgundy or other medium-bodied Pinot Noir\n* 250 ml chicken stock\n* 3 sprigs fresh thyme and 2 bay leaves, tied together\n* 60 ml brandy or cognac\n* Salt and black pepper\n\n**For the garnish:**\n\n* 300 g small shallots or pearl onions, peeled\n* 300 g small chestnut mushrooms, halved or quartered\n* 1 tsp (4 g) sugar\n* 2 tbsp (about 8 g) fresh flat-leaf parsley, chopped\n\n### Instructions:\n\n1. Heat the oven to 160°C (140°C fan). Pat the chicken dry and season well with salt and pepper on all sides.\n2. Fry the lardons in the casserole over medium heat for 6–8 minutes, until the fat has rendered and they are crisp and golden. Lift them out with a slotted spoon and keep the fat.\n3. Add the oil to the fat, raise the heat to medium-high and brown the chicken, skin-side down first, in 2 batches. Cook for 5–6 minutes per batch, turning once, until deep golden. Set aside.\n4. Pour off all but 2 tbsp of fat. Reduce the heat to medium and cook the onion and carrots for 6 minutes, until soft. Stir in the garlic and tomato paste for 1 minute, then the flour for 1 minute.\n5. Take the pot off the heat. Add the brandy, return to the heat, and let it bubble for 30 seconds, scraping the base.\n6. Pour in the wine, bring to the boil and let it boil hard for 8–10 minutes, until reduced by about a third and the sharp alcohol smell has gone. Add the stock and the herbs.\n7. Return the chicken and lardons to the pot, nestling the pieces in. The liquid should come about two-thirds of the way up. Cover and braise in the oven for 1 hour 15 minutes, until the meat is tender and a thermometer in a thigh reads at least 80°C.\n8. Meanwhile, melt 1 tbsp butter in the frying pan over medium heat. Add the shallots and sugar and cook for 8–10 minutes, until browned and glazed. Set aside. Melt the remaining butter and fry the mushrooms over high heat for 5–6 minutes, until golden.\n9. Remove the chicken from the pot. Put the pot on the hob and boil the sauce for 8–10 minutes, until it coats the back of a spoon. Discard the herbs.\n10. Return the chicken with the shallots and mushrooms. Simmer for 5 minutes to marry the flavours. Taste and adjust the seasoning, then scatter over the parsley.\n\n### Tips:\n\n* Use a wine you would drink; a thin, acidic one makes a thin, sour sauce.\n* Do not skip browning. It builds the colour and savoury depth of the dish.\n* For a deeper flavour, marinate the chicken in the wine, vegetables and herbs overnight, then dry it thoroughly before browning.\n* To thicken more, whisk 1 tbsp softened butter with 1 tbsp flour and stir in at the end.\n\n### Make ahead and storage:\n\n* Better the next day. Keeps for 4 days in the fridge, or freezes for 3 months.\n* Reheat on the hob over low heat, covered, for 20 minutes, until bubbling.\n\n### To serve:\n\n* With buttery mashed potato, tagliatelle or crusty bread, and a green salad.",
    servings: 6,
    slug: "coq-au-vin",
    time: 180,
    prepTime: 30,
    cookTime: 150,
    cuisines: [7], // French
    categories: [3, 18, 26], // Dinner, Chicken, Stews
  },
  {
    id: 145,
    title: "Mapo Tofu",
    description:
      "Silky tofu in a fiery, numbing Sichuan sauce of doubanjiang, fermented black beans, and minced beef.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/mapo-tofu.webp"),
    content:
      "Mapo tofu is the Sichuan classic of soft tofu in a red, tingling, intensely savoury sauce built on fermented broad bean paste (doubanjiang), fermented black beans and Sichuan pepper. Its name refers to the pockmarked old woman said to have invented it. The sauce comes together in minutes, so the key is to have everything chopped and measured before you start, and to handle the tofu gently so it stays in silky cubes.\n\n**Prep:** 10 min · **Cook:** 20 min\n\n### Equipment:\n\n* Wok or large deep frying pan\n* Small saucepan for the tofu\n* Small bowl for the slurry\n* Spice grinder or mortar\n\n### Ingredients:\n\n* 500 g soft or firm silken tofu, cut into 2 cm cubes\n* 1 tsp (6 g) fine salt, for the tofu water\n* 3 tbsp (45 ml) vegetable oil\n* 200 g minced beef (20% fat)\n* 2 tbsp (about 30 g) Pixian doubanjiang (chilli bean paste), finely chopped\n* 1 tbsp (about 10 g) fermented black beans (douchi), rinsed and roughly chopped\n* 4 garlic cloves (about 20 g), minced\n* 15 g fresh ginger, minced\n* 1 tbsp (7 g) Sichuan chilli flakes\n* 250 ml chicken stock\n* 1 tbsp (15 ml) light soy sauce\n* 1 tsp (4 g) sugar\n* 2 tsp (about 5 g) cornflour, mixed with 3 tbsp (45 ml) cold water\n* 1 tsp (2 g) Sichuan peppercorns, toasted and ground, plus a pinch to finish\n* 3 spring onions (about 45 g), sliced\n* Steamed rice, to serve\n\n### Instructions:\n\n1. Bring a small saucepan of water to a gentle simmer and stir in the salt. Slide in the tofu and poach for 2–3 minutes, without boiling, until warmed through. This seasons it and firms it up. Turn off the heat and leave it in the water.\n2. Heat the oil in the wok over medium-high heat for 1 minute. Add the beef and stir-fry for 4–5 minutes, breaking it up, until the water has evaporated and the meat is browned and slightly crisp.\n3. Push the beef to the edge. Reduce the heat to medium and add the doubanjiang to the oil. Fry for 1 minute, stirring, until the oil turns bright red and smells rich and savoury.\n4. Add the black beans, garlic, ginger and chilli flakes and stir for 30 seconds, until fragrant. Do not let the garlic brown.\n5. Pour in the stock, soy sauce and sugar. Bring to a boil, then reduce to a simmer.\n6. Lift the tofu from its water with a slotted spoon and slide it into the wok. Do not stir with a spoon; gently nudge with the back of a spatula. Simmer for 3–4 minutes, until the tofu has taken on a pink-red colour and the sauce is bubbling.\n7. Stir the cornflour slurry, then drizzle in half while pushing gently. Wait 20 seconds, then add the rest if the sauce is still thin. It should cling to the tofu in a glossy sheen.\n8. Sprinkle in the ground Sichuan pepper and most of the spring onions. Give a final gentle push and turn off the heat.\n9. Transfer to a deep dish, finish with a pinch more Sichuan pepper and the remaining spring onions. Serve at once over steamed rice.\n\n### Tips:\n\n* Doubanjiang determines the dish. Choose a Pixian brand that is deep red-brown and oily, not a plain chilli sauce.\n* Toast whole Sichuan peppercorns in a dry pan for 1 minute until aromatic, then grind. Pre-ground loses its numbing quality quickly.\n* Thicken in two additions; too much cornflour gives a gluey sauce.\n* Reduce the chilli flakes to 1 tsp for a milder dish.\n\n### Make ahead and storage:\n\n* The sauce base (up to step 5) keeps for 3 days in the fridge. Add fresh tofu to reheat.\n* Leftovers keep 2 days in the fridge; reheat gently. Tofu does not freeze well.\n\n### Variations:\n\n* Use 150 g chopped shiitake mushrooms in place of beef, with vegetable stock, for a vegetarian version.\n* Replace beef with minced pork.",
    servings: 4,
    slug: "mapo-tofu",
    time: 30,
    prepTime: 10,
    cookTime: 20,
    cuisines: [2], // Chinese
    categories: [3, 16], // Dinner, Mince
  },
  {
    id: 146,
    title: "Katsu Curry",
    description:
      "Crispy panko-crumbed pork cutlets served with rice and a rich, mildly sweet Japanese curry sauce.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/katsu-curry.webp"),
    content:
      "Katsu curry brings together two Japanese comfort foods: a crisp panko-crumbed pork cutlet (tonkatsu) and the mild, slightly sweet curry sauce that came to Japan through the British navy. The sauce is made from scratch with a roux, grated apple and honey, so it is silkier and fresher than a block mix. For crisp, non-greasy cutlets, flatten the pork evenly and fry at a steady 170°C.\n\n**Prep:** 30 min · **Cook:** 45 min\n\n### Equipment:\n\n* Medium heavy saucepan\n* Large frying pan or wide, deep sauté pan\n* Meat mallet or rolling pin\n* Frying thermometer\n* Three shallow dishes for breading\n* Wire rack\n\n### Ingredients:\n\n**For the curry sauce:**\n\n* 2 tbsp (30 ml) vegetable oil\n* 1 large onion (about 200 g), finely chopped\n* 2 carrots (about 200 g), finely diced\n* 3 garlic cloves (about 15 g), minced\n* 15 g fresh ginger, grated\n* 3 tbsp (about 20 g) mild curry powder\n* 3 tbsp (24 g) plain flour\n* 500 ml chicken or vegetable stock\n* 1 small apple (about 120 g), peeled and grated\n* 1 tbsp (15 ml) soy sauce\n* 1 tbsp (15 ml) tomato ketchup\n* 1 tbsp (20 g) honey\n* 1 tsp (6 g) fine salt, to taste\n\n**For the pork katsu:**\n\n* 4 boneless pork loin chops (about 150 g each), 1.5 cm thick\n* 60 g plain flour\n* 2 eggs, beaten with 1 tbsp (15 ml) water\n* 120 g panko breadcrumbs\n* 500 ml vegetable oil, for shallow-frying\n* Salt and black pepper\n\n**To serve:**\n\n* 600 g cooked short-grain rice\n* Pickled ginger or pickled cucumber, optional\n\n### Instructions:\n\n1. Start the sauce. Heat the oil in the saucepan over medium heat for 1 minute, then cook the onion and carrots for 8–10 minutes, stirring, until soft and golden.\n2. Add the garlic and ginger for 1 minute. Stir in the curry powder and flour and cook for 2 minutes, stirring constantly, until the mixture smells toasted and forms a thick paste.\n3. Gradually add the stock, stirring to avoid lumps. Add the apple, soy sauce, ketchup and honey. Bring to the boil, then simmer on low heat for 20 minutes, stirring occasionally, until thick and glossy.\n4. Meanwhile, trim the fat from the pork and snip the edges to stop curling. Place the chops between cling film and pound to 1 cm thick. Season both sides with salt and pepper.\n5. Set up three dishes: flour, egg and panko. Coat each chop in flour, shake off the excess, dip in egg, then press firmly into panko until completely covered. Rest on a rack for 5 minutes so the coating adheres.\n6. Blend the sauce with a stick blender for 30 seconds until smooth, or leave it chunky if you like. Taste and adjust the salt. Keep it warm over very low heat.\n7. Heat the oil in the frying pan to 170°C. It should come about 1 cm up the pan. A breadcrumb dropped in will sizzle steadily.\n8. Fry the cutlets 2 at a time for 3–4 minutes per side, until deep golden and crisp, and the pork reaches at least 70°C inside. Drain on a wire rack for 2 minutes.\n9. Slice the cutlets into 2 cm strips. Divide the rice among 4 plates, arrange the pork alongside and pour the curry over one side, so the katsu stays crisp.\n\n### Tips:\n\n* Press the panko on rather than rolling, so it sticks. Fresh breadcrumbs will not be as crisp.\n* Do not crowd the pan; the temperature will drop and the crust will go greasy.\n* Add 1/2 tsp garam masala to the roux for more depth, if you like.\n* Chicken breast, butterflied and pounded, takes 3 minutes per side.\n\n### Make ahead and storage:\n\n* The sauce keeps for 4 days in the fridge or 3 months in the freezer. Reheat until bubbling for 10 minutes.\n* Breaded, uncooked cutlets freeze on a tray for 1 hour, then in a bag for 1 month. Fry from frozen at 160°C for 6 minutes per side.\n\n### Variations:\n\n* Swap pork for aubergine slices or firm tofu for a vegetarian version.\n* Bake the cutlets at 220°C (200°C fan) for 20 minutes, sprayed with oil, for a lighter option.",
    servings: 4,
    slug: "katsu-curry",
    time: 75,
    prepTime: 30,
    cookTime: 45,
    cuisines: [5], // Japanese
    categories: [3, 22, 20], // Dinner, Pork, Rice
  },
  {
    id: 147,
    title: "Palak Paneer",
    description:
      "A North Indian curry of soft paneer cubes in a smooth, gently spiced spinach and onion gravy.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/palak-paneer.webp"),
    content:
      "Palak paneer is a North Indian staple of soft paneer cubes in a smooth, mildly spiced spinach gravy. Blanching the spinach briefly and cooling it quickly keeps the sauce a vivid green, and a base of slowly cooked onion, tomato and spices gives it depth. A final splash of cream and a pinch of garam masala round it out.\n\n**Prep:** 15 min · **Cook:** 30 min\n\n### Equipment:\n\n* Large pot for blanching\n* Bowl of iced water\n* Blender or stick blender\n* Large frying pan or heavy saucepan\n\n### Ingredients:\n\n**For the spinach purée:**\n\n* 500 g fresh spinach, tough stalks removed\n* 2 green chillies (about 10 g), stalks removed\n* 100 ml cold water\n\n**For the curry:**\n\n* 250 g paneer, cut into 2 cm cubes\n* 2 tbsp (30 ml) ghee or vegetable oil, divided\n* 1 tsp (3 g) cumin seeds\n* 1 large onion (about 200 g), finely chopped\n* 4 garlic cloves (about 20 g), minced\n* 20 g fresh ginger, grated\n* 2 medium tomatoes (about 250 g), finely chopped\n* 1 tsp (2 g) ground coriander\n* 1/2 tsp (1 g) ground turmeric\n* 1/2 tsp (1 g) Kashmiri chilli powder\n* 1 tsp (6 g) fine salt, to taste\n* 60 ml double cream\n* 1/2 tsp (1 g) garam masala\n* 1 tsp (about 1 g) dried fenugreek leaves (kasuri methi), crushed (optional)\n\n### Instructions:\n\n1. Bring a large pot of water to the boil and set up the bowl of iced water. Blanch the spinach for 1 minute, until bright green and wilted. Lift out into the iced water for 1 minute, drain and squeeze out the excess water.\n2. Blend the spinach and green chillies with the 100 ml cold water for 1 minute, until completely smooth. Set aside.\n3. Heat 1 tbsp ghee in the frying pan over medium-high heat. Fry the paneer cubes for 4–5 minutes, turning, until golden on most sides. Remove to a plate. Soaking the cubes in warm water for 10 minutes afterwards will keep them soft.\n4. Add the remaining 1 tbsp ghee. Add the cumin seeds and let them sizzle for 20–30 seconds, until fragrant.\n5. Add the onion and cook for 8 minutes over medium heat, stirring, until soft and golden. Stir in the garlic and ginger and cook for 1 minute.\n6. Add the tomatoes, coriander, turmeric, chilli powder and salt. Cook for 6–7 minutes, stirring and mashing, until the tomatoes break down and the oil separates at the edges.\n7. Pour in the spinach purée and stir. Simmer on low heat for 5 minutes, uncovered, until the sauce thickens slightly and holds its bright green colour. If it spatters, partly cover.\n8. Add the paneer and stir in the cream, garam masala and fenugreek leaves. Simmer for 2 minutes until the paneer is hot and the sauce is velvety.\n9. Taste and adjust the salt. Serve hot with naan or basmati rice.\n\n### Tips:\n\n* Do not overcook the spinach, or the sauce will turn olive-brown. Cook it for only 5 minutes after puréeing.\n* Frozen spinach (about 400 g) can replace fresh; thaw, squeeze dry and skip step 1.\n* Cut the paneer slightly bigger than bite size; it shrinks a little.\n* Add 1/2 tsp sugar if the tomatoes are sour.\n\n### Make ahead and storage:\n\n* Keeps for 3 days in the fridge. Reheat gently on a low heat and add a splash of water; avoid boiling, which can turn the paneer rubbery.\n* The sauce (without paneer) freezes for 2 months.\n\n### Variations:\n\n* Replace the paneer with tofu or boiled potatoes (aloo palak).\n* Replace cream with 2 tbsp cashew paste.",
    servings: 4,
    slug: "palak-paneer",
    time: 45,
    prepTime: 15,
    cookTime: 30,
    cuisines: [4], // Indian
    categories: [3, 31], // Dinner, Vegetarian
  },
  {
    id: 148,
    title: "Beef Rendang",
    description:
      "A rich, dry Indonesian beef curry slowly braised in coconut milk, spices, and toasted coconut.",
    difficulty: "hard",
    budget: "medium",
    image: seedImage("recipes/beef-rendang.webp"),
    content:
      "Beef rendang is the pride of the Minangkabau of West Sumatra, a slow braise in coconut milk and spices that ends up dark, dry and intensely flavoured. The long cooking passes through three stages: a soupy curry, a thick gravy, and finally a dry-fried, oil-glossed coating. Toasted coconut (kerisik) and patient stirring toward the end are what give rendang its nutty, caramelised depth.\n\n**Prep:** 20 min · **Cook:** 220 min\n\n### Equipment:\n\n* Wide, heavy 4 litre casserole or wok\n* Food processor or blender\n* Frying pan for toasting the coconut\n* Wooden spoon\n\n### Ingredients:\n\n**For the spice paste:**\n\n* 6 dried red chillies (about 10 g), soaked in hot water for 15 minutes and drained\n* 6 shallots (about 150 g), peeled\n* 5 garlic cloves (about 25 g)\n* 30 g fresh ginger, peeled\n* 30 g galangal, peeled\n* 2 stalks lemongrass (white parts only, about 30 g), sliced\n* 1 tsp (2 g) ground turmeric\n* 2 tbsp (30 ml) water\n\n**For the rendang:**\n\n* 1.2 kg beef chuck or brisket, cut into 4 cm cubes\n* 2 x 400 ml tins full-fat coconut milk\n* 1 stalk lemongrass, bruised and tied in a knot\n* 4 kaffir lime leaves\n* 1 turmeric leaf (optional), or 2 more lime leaves\n* 1 cinnamon stick (about 5 cm)\n* 3 star anise\n* 4 cloves\n* 4 tbsp (about 30 g) unsweetened desiccated coconut\n* 2 tbsp (30 g) palm or light brown sugar\n* 1 tbsp (15 ml) tamarind paste\n* 1 1/2 tsp (9 g) fine salt, to taste\n* Steamed jasmine rice, to serve\n\n### Instructions:\n\n1. Toast the desiccated coconut in a dry frying pan over medium heat for 4–5 minutes, stirring constantly, until dark golden brown and nutty. Grind it in a pestle and mortar or the blender to a rough, oily paste (kerisik). Set aside.\n2. Blend all the spice paste ingredients for 1–2 minutes, until smooth, scraping down as needed.\n3. Put the paste, coconut milk, beef, lemongrass, lime leaves, cinnamon, star anise and cloves in the casserole. Stir and bring to a gentle boil over medium heat.\n4. Reduce to medium-low and simmer uncovered for 2 hours, stirring every 10 minutes and scraping the base, until the beef is nearly tender and the sauce has reduced by about half.\n5. Stir in the kerisik, sugar, tamarind and salt. Keep simmering for 1 hour, stirring every 5 minutes, until the sauce is very thick and the oil begins to separate and shimmer.\n6. The sauce now reduces to a thick, sticky coating. Lower the heat and stir constantly for 20 minutes so it does not catch, until the beef is dark brown, dry and glossy, coated with a paste, and shreds easily with a spoon.\n7. Taste and adjust the seasoning; it should be rich, salty-sweet, lightly sour and warm with spice. Remove the whole spices and leaves.\n8. Rest off the heat for 10 minutes and serve with steamed rice.\n\n### Tips:\n\n* Rendang is not meant to be saucy. If you prefer a wetter curry, stop at step 5 after about 2 hours 30 minutes.\n* Use a wide pan; a larger surface helps evaporation.\n* Chuck with some fat and sinew gives the best texture. Lean cuts dry out.\n* Scrape the base often during the final hour; the sugars and coconut catch easily.\n\n### Make ahead and storage:\n\n* Rendang improves overnight and keeps for 7 days in the fridge, since the oil acts as a preservative.\n* Freeze for up to 3 months. Reheat in a covered pan on low heat for 15 minutes, with a splash of water.\n\n### Variations:\n\n* Use lamb shoulder for a similar result; cook for 2 hours 30 minutes in total.\n* Add 4 hard-boiled eggs for the last 20 minutes to soak up flavour.",
    servings: 6,
    slug: "beef-rendang",
    time: 240,
    prepTime: 20,
    cookTime: 220,
    cuisines: [19], // Indonesian
    categories: [26, 24], // Stews, Beef
  },
  {
    id: 149,
    title: "Bún Chả",
    description:
      "Hanoi's grilled pork patties and pork belly in a sweet-sour dipping broth with rice noodles and herbs.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/bun-cha.webp"),
    content:
      "Bun cha is Hanoi's lunchtime classic: smoky grilled pork patties and slices of marinated pork belly served in a sweet-sour, garlicky broth, with cold rice noodles and a heap of fresh herbs. The meat sits in the bowl of dipping sauce so it soaks up the flavour, and you dip noodles and herbs into it as you eat. A caramelised marinade and a very hot grill give the charred edges the dish depends on.\n\n**Prep:** 30 min · **Cook:** 30 min · **Rest:** 60 min (marinating)\n\n### Equipment:\n\n* Grill pan, barbecue or heavy frying pan\n* Blender or pestle and mortar\n* Two mixing bowls\n* Large pot for the noodles\n\n### Ingredients:\n\n**For the pork:**\n\n* 400 g pork belly, skin removed, sliced 5 mm thick\n* 400 g minced pork (20% fat)\n* 4 shallots (about 100 g), finely chopped\n* 4 garlic cloves (about 20 g), minced\n* 2 stalks lemongrass (about 30 g), tender white part only, finely minced\n* 3 tbsp (45 ml) fish sauce\n* 2 tbsp (30 g) light brown sugar\n* 1 tbsp (15 ml) soy sauce\n* 1 tbsp (15 ml) vegetable oil\n* 1/2 tsp (1 g) freshly ground black pepper\n\n**For the dipping broth (nuoc cham):**\n\n* 400 ml warm water\n* 4 tbsp (60 ml) fish sauce\n* 4 tbsp (50 g) caster sugar\n* 3 tbsp (45 ml) rice vinegar\n* Juice of 1 lime (about 30 ml)\n* 2 garlic cloves, minced\n* 2 bird's eye chillies, thinly sliced\n* 1 small carrot (about 80 g) and 1/2 small unripe green papaya or kohlrabi (about 100 g), cut into thin matchsticks\n\n**To serve:**\n\n* 400 g dried rice vermicelli (bun)\n* 1 large handful each of mint, coriander and perilla or Thai basil leaves\n* 1 small lettuce, leaves separated\n* Handful of bean sprouts\n\n### Instructions:\n\n1. Mix the shallots, garlic, lemongrass, fish sauce, sugar, soy, oil and pepper in a bowl. Divide into two equal portions.\n2. Toss the sliced pork belly in one portion. Add the minced pork to the other portion and mix by hand for 1–2 minutes, until sticky. Shape the mince into 16 flat patties, about 5 cm across and 1.5 cm thick.\n3. Cover both and chill for 1 hour, until the marinade has permeated the meat.\n4. Meanwhile, make the broth. Whisk the water, fish sauce and sugar until the sugar dissolves. Stir in the vinegar and lime juice, then taste: it should be a clear balance of sweet, sour and salty. Add the garlic, chillies, carrot and papaya and leave to infuse.\n5. Cook the noodles in boiling water according to the packet, for 4–5 minutes, until tender. Rinse under cold water, drain very well and divide among 4 bowls or a platter.\n6. Heat a grill pan or barbecue over high heat for 4–5 minutes, until smoking hot. Lightly oil it.\n7. Grill the pork belly slices for 2–3 minutes per side, until charred at the edges and cooked through. Remove and keep warm.\n8. Grill the patties for 3–4 minutes per side, turning gently, until deep brown with charred spots and 71°C inside.\n9. Drop the hot patties and belly into the dipping broth and let them sit for 2 minutes to absorb the flavour.\n10. Arrange the herbs, lettuce and bean sprouts on a platter. To eat, put noodles, herbs and meat in a small bowl, then ladle over the broth.\n\n### Tips:\n\n* Slice the pork belly thin so it chars before the fat toughens. Partly freeze it for 30 minutes to make slicing easier.\n* Do not skip the sugar in the marinade; it caramelises on the grill and gives that smoky sweetness.\n* Serve the broth at room temperature or slightly warm, never hot.\n* Cook in batches if using a frying pan so the meat sears rather than steams.\n\n### Make ahead and storage:\n\n* The marinated meat keeps for 24 hours in the fridge. The broth (without herbs) keeps for 4 days.\n* Cooked patties keep for 2 days; reheat in a hot pan for 3 minutes.\n\n### Variations:\n\n* Use pork shoulder, sliced thin, in place of belly for a leaner version.\n* Serve with fried spring rolls (nem) for the full Hanoi lunch.",
    servings: 4,
    slug: "bun-cha",
    time: 120,
    prepTime: 30,
    cookTime: 30,
    cuisines: [11], // Vietnamese
    categories: [27, 22], // Noodles, Pork
  },
  {
    id: 150,
    title: "Cachapas",
    description:
      "Sweet and savoury Venezuelan corn pancakes cooked on a griddle and folded around soft queso de mano.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/cachapas.webp"),
    content:
      "Cachapas are Venezuela's fresh corn pancakes: thick, lightly sweet, studded with soft kernels and griddled until golden. They are folded around a slice of salty, stretchy queso de mano, and the contrast of sweet corn and salty cheese is what makes them. This version uses frozen or tinned sweetcorn blended coarse, so you get the real texture without needing fresh cobs.\n\n**Prep:** 10 min · **Cook:** 20 min · **Rest:** 10 min\n\n### Equipment:\n\n* Blender or food processor\n* Large non-stick frying pan or griddle, 28 cm\n* Wide spatula\n\n### Ingredients:\n\n**For the batter:**\n\n* 500 g sweetcorn kernels (from about 4 large cobs, or frozen and thawed), plus 100 g extra, whole, for texture\n* 2 large eggs\n* 60 g fine cornmeal (pre-cooked, such as harina PAN), or fine polenta\n* 60 g plain flour\n* 3 tbsp (about 40 g) caster sugar\n* 1/2 tsp (3 g) fine salt\n* 2 tbsp (30 g) unsalted butter, melted and cooled\n* 60 ml whole milk, plus more as needed\n* 1 tsp (4 g) baking powder\n\n**To cook and fill:**\n\n* 2 tbsp (30 g) butter, for the pan\n* 250 g queso de mano, mozzarella or a mild white cheese such as halloumi, sliced\n* Extra butter or crème fraîche, to serve\n\n### Instructions:\n\n1. Put 500 g of the corn, the eggs, cornmeal, flour, sugar, salt, melted butter, milk and baking powder in the blender. Pulse in short bursts 10–12 times, until a thick, coarse batter forms, with some kernels still visible. Do not blend smooth.\n2. Stir in the remaining 100 g whole corn. The batter should fall from a spoon in a slow ribbon; add 1 tbsp milk if it is too stiff.\n3. Rest the batter for 10 minutes. This hydrates the cornmeal so the pancakes hold together.\n4. Heat the pan over medium heat for 2 minutes. Add about 1 tsp butter and swirl until it foams.\n5. Pour in a scant 120 ml of batter and spread gently to a round of 14–15 cm. Cook 3–4 minutes, until the surface is covered with bubbles, the edges look set and the underside is golden.\n6. Flip with a wide spatula and cook another 2–3 minutes. Cook two at a time (or use two pans), wiping the pan and adding butter in between, to make 8 cachapas.\n7. Put a few slices of cheese on one half of each hot pancake and fold over. Press lightly and leave for 1 minute so the cheese softens.\n8. Serve hot with a knob of butter on top.\n\n### Tips:\n\n* Keep the heat at medium. If too high, the sugars in the corn burn before the middle cooks.\n* The batter should be coarse, not smooth. If it's runny, add 1 tbsp cornmeal.\n* Tinned corn (drained) works but is less sweet. Reduce the sugar by 1 tbsp if it is already sweetened.\n* Keep cooked pancakes warm in a 100°C (80°C fan) oven while you finish the batches.\n\n### Make ahead and storage:\n\n* The batter keeps for 1 day covered in the fridge; stir before use.\n* Cooked pancakes freeze for 2 months, layered between baking paper. Reheat in a dry pan for 2 minutes per side.\n\n### Variations:\n\n* Fill with shredded pork (cochino frito) or ham and cheese for a main meal.\n* For a sweeter version, skip the cheese and serve with a spoonful of cream and a drizzle of honey.",
    servings: 4,
    slug: "cachapas",
    time: 40,
    prepTime: 10,
    cookTime: 20,
    cuisines: [17], // Venezuelan
    categories: [1, 31], // Breakfast, Vegetarian
  },
  {
    id: 151,
    title: "Gołąbki",
    description:
      "Polish cabbage rolls stuffed with pork, beef and rice, baked in a rich tomato sauce until meltingly tender.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/golabki.webp"),
    content:
      'Gołąbki, literally "little pigeons", are Poland\'s stuffed cabbage rolls: tender cabbage leaves wrapped around a filling of pork, beef, rice and onion, baked in tomato sauce until meltingly soft. They are a Sunday and holiday dish, and taste better the next day. Softening the cabbage leaves properly before rolling, and baking tightly packed under foil, are what keep the rolls intact and juicy.\n\n**Prep:** 45 min · **Cook:** 105 min\n\n### Equipment:\n\n* Large pot, deep enough to submerge a cabbage\n* Casserole dish or baking dish, about 30 x 22 cm, with a lid or foil\n* Small frying pan\n* Tongs and a paring knife\n\n### Ingredients:\n\n**For the rolls:**\n\n* 1 large white or savoy cabbage (about 1.5 kg)\n* 400 g minced pork\n* 300 g minced beef\n* 150 g long-grain white rice, parboiled for 5 minutes and drained\n* 2 medium onions (about 300 g), finely chopped\n* 2 tbsp (30 ml) vegetable oil or lard\n* 1 egg\n* 2 tsp (12 g) fine salt\n* 1 tsp (2 g) freshly ground black pepper\n* 1/2 tsp (1 g) dried marjoram\n\n**For the tomato sauce:**\n\n* 500 ml passata\n* 250 ml beef or vegetable stock\n* 1 tbsp (15 g) tomato paste\n* 1 tsp (4 g) sugar\n* 2 bay leaves\n* 4 allspice berries\n* 2 tbsp (30 g) butter\n* 1 tbsp (8 g) plain flour\n* Salt and pepper\n\n**To serve:**\n\n* 150 ml soured cream\n* Mashed potatoes or boiled potatoes with dill\n\n### Instructions:\n\n1. Heat the oven to 180°C (160°C fan). Cut the core out of the cabbage with a paring knife, cutting a deep cone. Bring a large pot of salted water to the boil and add the cabbage, cored side down.\n2. Simmer for 6–8 minutes, peeling off each outer leaf with tongs as it softens and turns translucent. Return the cabbage to the water to loosen further leaves. You need 12 large leaves. Drain on a tea towel and shave down the thick centre rib of each leaf with a knife so it can bend.\n3. Cook the onions in oil in the frying pan over medium heat for 6–8 minutes, until soft and golden. Cool for 5 minutes.\n4. Mix the pork, beef, rice, onions, egg, salt, pepper and marjoram in a large bowl for 1–2 minutes, until evenly blended and slightly sticky.\n5. Place a leaf with the stem end towards you. Put 80–90 g of filling, shaped into a sausage, near the base. Fold in the sides and roll up tightly. Repeat to make 12 rolls.\n6. Line the base of the casserole with any torn leaves or shredded remaining cabbage. Pack the rolls in, seam-side down, side by side.\n7. Whisk the passata, stock, tomato paste and sugar and pour over the rolls. Tuck in the bay leaves and allspice. Cover tightly with foil or a lid.\n8. Bake for 1 hour 30 minutes, until the cabbage is soft, the filling is firm and reaches at least 71°C, and the sauce is bubbling.\n9. In a small pan, melt the butter, stir in the flour and cook for 1 minute. Ladle in 100 ml of sauce from the dish, whisk until smooth and stir back into the dish.\n10. Return, uncovered, for 10 minutes. Season the sauce. Serve with soured cream and potatoes.\n\n### Tips:\n\n* Freeze the whole cabbage overnight and thaw it for easy leaf separation, instead of boiling, if you have time.\n* Use a lid or well-crimped foil; steam is what tenderises the cabbage.\n* Do not overfill the leaves, because rice swells as it cooks.\n* Add a handful of dried mushrooms, soaked, to the filling for a more traditional taste.\n\n### Make ahead and storage:\n\n* Assemble the rolls a day ahead and refrigerate; bake from cold for 15 minutes longer.\n* Keeps for 4 days in the fridge. Freeze cooked rolls in sauce for 3 months.\n* Reheat covered at 160°C (140°C fan) for 25 minutes.\n\n### Variations:\n\n* Use only pork for a milder filling.\n* Replace rice with buckwheat groats, cooked until just tender.',
    servings: 6,
    slug: "golabki",
    time: 150,
    prepTime: 45,
    cookTime: 105,
    cuisines: [23], // Polish
    categories: [3, 16], // Dinner, Mince
  },
  {
    id: 152,
    title: "Kotlet Schabowy",
    description:
      "A crisp, golden breaded pork loin cutlet pan-fried in lard, Poland's most beloved Sunday dinner dish.",
    difficulty: "easy",
    budget: "medium",
    image: seedImage("recipes/kotlet-schabowy.webp"),
    content:
      "Kotlet schabowy is Poland's Sunday-dinner cutlet: a thin pork loin chop pounded flat, coated in egg and breadcrumbs, and shallow-fried in lard until golden. Unlike a deep-fried schnitzel, it is cooked in a shallow pool of hot fat, which gives a crisp crust that stays attached to the meat. Serve it with boiled potatoes and dill, and a cucumber or cabbage salad.\n\n**Prep:** 15 min · **Cook:** 20 min\n\n### Equipment:\n\n* Meat mallet or rolling pin\n* Large heavy frying pan (30 cm)\n* Three shallow dishes for breading\n* Wire rack and baking tray\n\n### Ingredients:\n\n**For the cutlets:**\n\n* 4 boneless pork loin chops (about 150 g each), cut 1.5 cm thick\n* 1 tsp (6 g) fine salt\n* 1/2 tsp (1 g) freshly ground black pepper\n* 60 g plain flour\n* 2 large eggs, beaten with 1 tbsp (15 ml) water\n* 100 g fine dried breadcrumbs\n* 150 g lard or clarified butter, for frying (or 150 ml vegetable oil)\n\n**To serve:**\n\n* 800 g new potatoes, boiled, tossed with butter and 2 tbsp chopped dill\n* 1 lemon, cut into wedges\n* Mizeria (cucumber salad with soured cream) or sauerkraut\n\n### Instructions:\n\n1. Trim the fat and any membrane from the chops. Place each between two sheets of cling film and pound firmly and evenly to about 7 mm thick, starting at the centre and working outwards.\n2. Season both sides with the salt and pepper. Leave for 5 minutes.\n3. Set up three dishes: flour, beaten egg, breadcrumbs. Dust each chop in flour, tapping off the excess. Dip in the egg, letting excess drip, then press firmly into the breadcrumbs, coating both sides.\n4. Lay the breaded chops on the rack and rest for 5 minutes. This helps the crumbs stick during frying.\n5. Melt the lard in the frying pan over medium-high heat until it is about 1 cm deep and shimmers. A pinch of breadcrumbs should sizzle immediately. Aim for 170°C.\n6. Fry two cutlets at a time for 3–4 minutes, until deep golden brown. Turn once and fry the second side for 2–3 minutes, until crisp and cooked through, at least 70°C inside.\n7. Transfer to the wire rack lined over kitchen paper. Do not stack. Repeat with the other two, adding a little more fat if the pan is dry.\n8. Serve straight away with lemon wedges, potatoes with dill, and cucumber salad.\n\n### Tips:\n\n* Even thickness is key. Pound until uniform; thick spots will be raw when thin ones are dry.\n* Shake the pan gently during frying so hot fat washes over the cutlets and the crust puffs.\n* Do not salt the meat early or for longer than 10 minutes, as it draws out moisture.\n* If the crumbs darken too quickly, lower the heat; if the crust is pale, raise it.\n\n### Make ahead and storage:\n\n* Bread the cutlets up to 4 hours ahead and keep refrigerated on a rack.\n* Cooked cutlets keep for 2 days. Re-crisp at 200°C (180°C fan) for 10 minutes.\n* Freeze breaded, uncooked cutlets for up to 1 month and fry from frozen for 5 minutes per side.\n\n### Variations:\n\n* Use veal or chicken breast, pounded thin, with the same timings.\n* Add 1 tsp sweet paprika to the flour for colour and warmth.",
    servings: 4,
    slug: "kotlet-schabowy",
    time: 35,
    prepTime: 15,
    cookTime: 20,
    cuisines: [23], // Polish
    categories: [3, 22], // Dinner, Pork
  },
  {
    id: 153,
    title: "Rosół",
    description:
      "A clear, golden Polish chicken and beef broth simmered slowly with root vegetables and served with thin noodles.",
    difficulty: "medium",
    budget: "medium",
    image: seedImage("recipes/rosol.webp"),
    content:
      "Rosół is Poland's Sunday soup and its cure for colds: a clear, golden broth made from chicken, beef and root vegetables, simmered for hours without boiling. It is served with fine egg noodles and a sprinkle of parsley. Starting with cold water, skimming faithfully and keeping the pot at a bare tremble are what yield a clear, amber broth rather than a cloudy one.\n\n**Prep:** 15 min · **Cook:** 210 min\n\n### Equipment:\n\n* Large stockpot, 6 litre\n* Slotted spoon or skimmer\n* Fine sieve and muslin\n* Small pot for the noodles\n\n### Ingredients:\n\n**For the broth:**\n\n* 1 small whole chicken (about 1.4 kg), or 1 kg bone-in chicken thighs and wings\n* 500 g beef bone-in shin or short rib\n* 3 litres cold water\n* 3 carrots (about 300 g), peeled\n* 2 parsnips (about 200 g), peeled\n* 1 small celeriac (about 250 g), peeled, or 3 celery sticks\n* 2 parsley roots, or a handful of parsley stalks\n* 1 large onion (about 200 g), halved and charred cut-side down in a dry pan for 5 minutes\n* 1 leek (about 150 g), white part only\n* 2 bay leaves\n* 6 allspice berries\n* 8 black peppercorns\n* 2 tsp (12 g) fine salt, plus more to taste\n\n**To serve:**\n\n* 200 g fine egg noodles (cut vermicelli-style), cooked\n* 2 tbsp (about 8 g) fresh parsley or dill, chopped\n\n### Instructions:\n\n1. Put the chicken and beef in the stockpot, add 3 litres of cold water, and set over medium-high heat. Starting cold draws out proteins slowly, which helps clarity.\n2. As the water heats, a grey foam will rise. Skim it off with the slotted spoon for 15–20 minutes, until the surface is nearly clear. Do not stir.\n3. Reduce the heat to low, so the water barely trembles, with a bubble breaking the surface only every second or two. Add 2 tsp salt, the bay leaves, allspice and peppercorns.\n4. Cook, uncovered, for 1 hour. Add the carrots, parsnips, celeriac, parsley roots, charred onion and leek.\n5. Simmer very gently for 2 hours more, until the beef is tender and the chicken is falling off the bone. Top up with a little hot water if the level drops below the meat. Skim any fresh foam.\n6. Lift out the chicken carefully, so it does not fall apart, and the vegetables. Set aside the carrots to slice for serving. Pull the chicken meat from the bones, discarding skin.\n7. Strain the broth through a fine sieve lined with muslin into a clean pot. The broth should be clear and golden. Taste and adjust the salt; it should taste rich and sweet.\n8. Cook the noodles separately in salted water for 3–4 minutes, until tender. Drain.\n9. To serve, put noodles, sliced carrot and shredded chicken into each bowl. Ladle over the hot broth and scatter with parsley.\n\n### Tips:\n\n* Boiling makes the broth cloudy, so keep the heat low throughout.\n* Never cook the noodles in the broth; the starch makes it murky.\n* Skimming the fat is optional, but a few golden droplets are traditional. Chill the broth and lift off the solid fat if you want it lighter.\n* Using chicken feet (about 4) adds body.\n\n### Make ahead and storage:\n\n* The broth keeps for 4 days in the fridge and 3 months in the freezer.\n* Reheat gently; boiling will cloud it.\n* Store the meat and noodles separately.\n\n### Variations:\n\n* Use leftover broth and meat for pierogi filling or as a base for tomato soup.\n* Add a pinch of saffron for deep gold colour, as some cooks do.",
    servings: 6,
    slug: "rosol",
    time: 225,
    prepTime: 15,
    cookTime: 210,
    cuisines: [23], // Polish
    categories: [8, 18], // Soups, Chicken
  },
  {
    id: 154,
    title: "Placki Ziemniaczane",
    description:
      "Crispy Polish potato pancakes made from grated potatoes and onion, fried golden and served with sour cream.",
    difficulty: "easy",
    budget: "cheap",
    image: seedImage("recipes/placki-ziemniaczane.webp"),
    content:
      "Placki ziemniaczane are Poland's crisp potato pancakes: coarsely grated potato and onion, bound with just egg and a little flour, and fried until lacy and golden. They are eaten with soured cream and sugar, or with goulash, and are a classic comfort food. The two things that matter are squeezing the grated potato dry and frying in plenty of hot oil, so the edges turn crisp rather than greasy.\n\n**Prep:** 15 min · **Cook:** 30 min\n\n### Equipment:\n\n* Box grater or food processor with a grating disc\n* Clean tea towel or muslin\n* Large heavy frying pan (28 cm)\n* Wire rack on a baking tray\n* Fish slice\n\n### Ingredients:\n\n**For the pancakes:**\n\n* 1 kg floury potatoes (such as Maris Piper or King Edward), peeled\n* 1 medium onion (about 150 g), peeled\n* 1 large egg\n* 3 tbsp (about 25 g) plain flour\n* 1 tsp (6 g) fine salt\n* 1/2 tsp (1 g) freshly ground black pepper\n* About 150 ml sunflower or rapeseed oil, for frying\n\n**To serve:**\n\n* 200 ml soured cream\n* 1–2 tbsp (12–25 g) caster sugar, for the traditional sweet version\n* Or goulash, mushroom sauce or smoked salmon\n\n### Instructions:\n\n1. Heat the oven to 100°C (80°C fan) and put a wire rack over a baking tray to keep the pancakes warm.\n2. Grate the potatoes and the onion on the coarse side of the grater into a large bowl. Work quickly, as the potato will start to darken.\n3. Tip the mixture into the tea towel, gather it up and squeeze hard over the sink for 1 minute, until no more liquid drips out. For the crispiest result, leave the squeezed liquid in a bowl for 2 minutes; discard the water but keep the starch that settles at the bottom and stir it back into the potatoes.\n4. Return the potatoes to a dry bowl. Add the egg, flour, salt and pepper and mix with a fork until just combined.\n5. Pour 5 mm of oil into the frying pan and heat over medium-high heat for 2 minutes. A shred of potato should sizzle at once. Aim for about 170°C.\n6. Drop in a heaped tbsp of mixture per pancake, and flatten gently with the back of the spoon to about 8 mm thick and 8 cm across. Fit 4 or 5 into the pan without crowding.\n7. Fry for 3–4 minutes on the first side, until the edges are deep golden and crisp. Flip and fry for another 2–3 minutes, until golden brown and the centre is cooked through and tender.\n8. Lift out onto the rack, so the underside stays crisp. Do not drain on kitchen paper. Keep warm in the oven.\n9. Repeat with the remaining mixture, stirring it each time, as liquid collects. Add more oil as needed, letting it heat up before each batch. Aim for about 16 pancakes.\n10. Serve immediately with soured cream and a sprinkle of sugar, or with goulash.\n\n### Tips:\n\n* Use floury potatoes. Waxy ones do not crisp as well.\n* Work fast, or soak grated potato briefly in cold water, then dry thoroughly.\n* Make small pancakes if you are new to the dish, as they flip more easily.\n* If they break apart in the pan, add another 1 tbsp flour to the mixture.\n\n### Make ahead and storage:\n\n* Best eaten fresh. Leftovers keep for 2 days in the fridge; re-crisp on a rack at 200°C (180°C fan) for 8–10 minutes.\n* Freeze cooked pancakes for up to 1 month; bake from frozen for 15 minutes.\n\n### Variations:\n\n* Add 1 grated carrot or courgette (squeezed dry) for extra flavour.\n* Add 2 crushed garlic cloves and a pinch of marjoram for a savoury twist.",
    servings: 4,
    slug: "placki-ziemniaczane",
    time: 45,
    prepTime: 15,
    cookTime: 30,
    cuisines: [23], // Polish
    categories: [10, 11, 31], // Sides, Snacks, Vegetarian
  },
  {
    id: 155,
    title: "Sernik",
    description:
      "A rich, creamy Polish baked cheesecake made with twaróg curd cheese on a buttery shortcrust base.",
    difficulty: "medium",
    budget: "cheap",
    image: seedImage("recipes/sernik.webp"),
    content:
      "Sernik is Poland's baked cheesecake, made with twaróg, a dry, crumbly curd cheese, over a buttery shortcrust base. It is lighter and less sweet than an American cheesecake, with a gently tangy, almost fluffy filling. Passing the twaróg through a sieve (or grinding it) and baking low and slow are the keys to a smooth, crack-free top.\n\n**Prep:** 40 min · **Cook:** 80 min · **Rest:** 150 min\n\n### Equipment:\n\n* 23 cm springform tin, greased\n* Fine sieve or potato ricer\n* Electric hand whisk or stand mixer\n* Rolling pin\n* Baking beans or rice for blind baking\n* Baking paper\n\n### Ingredients:\n\n**For the shortcrust base:**\n\n* 200 g plain flour\n* 80 g cold unsalted butter, cubed\n* 50 g icing sugar\n* 1 egg yolk\n* 1 tbsp (15 ml) cold water, if needed\n* A pinch of salt\n\n**For the filling:**\n\n* 1 kg twaróg (Polish curd cheese), or dry cottage cheese or ricotta, drained for 2 hours\n* 5 large eggs, separated, at room temperature\n* 200 g caster sugar\n* 150 g unsalted butter, softened\n* 1 tbsp (15 g) vanilla sugar, or 2 tsp vanilla extract\n* 2 tbsp (16 g) potato flour or cornflour\n* Zest of 1 lemon\n* 100 g raisins, soaked in 2 tbsp warm rum or water for 15 minutes (optional)\n* A pinch of salt\n\n### Instructions:\n\n1. Rub the flour, butter, sugar and salt together with your fingertips for 2 minutes, until like fine breadcrumbs. Add the egg yolk and mix, adding water if the dough will not hold together. Press into a disc, wrap and chill for 30 minutes.\n2. Heat the oven to 180°C (160°C fan). Roll the dough between baking paper to 5 mm thick and press it into the base and 2 cm up the sides of the tin. Prick with a fork and line with baking paper and beans.\n3. Blind bake for 15 minutes, remove the beans and paper, then bake for 5 minutes more, until pale golden. Cool. Reduce the oven to 160°C (140°C fan).\n4. Press the twaróg through a sieve into a large bowl, in batches, until it looks fluffy and fine. This removes lumps and is essential for a smooth filling.\n5. Beat the butter and sugar for 3–4 minutes, until pale. Beat in the yolks one at a time, then add the twaróg, vanilla, potato flour, lemon zest, raisins and a pinch of salt. Mix gently until smooth.\n6. Whisk the egg whites to stiff peaks with the electric whisk, about 3 minutes. Fold a third into the cheese mixture to loosen it, then fold in the rest gently with a large spoon, keeping the volume.\n7. Pour into the base and level. Bake on the middle shelf for 55–60 minutes, until the top is lightly golden and the edges are set, with a slight wobble in the middle.\n8. Switch off the oven, prop the door open with a wooden spoon and leave the cake inside for 1 hour. This slow cooling prevents cracks.\n9. Remove, run a knife around the edge and cool in the tin to room temperature, then chill for at least 1 hour, but ideally longer, before slicing. Cut into 12 slices.\n\n### Tips:\n\n* Use proper twaróg if you can find it in Polish shops. If using cottage cheese, drain thoroughly and sieve twice.\n* All the cold ingredients should be at room temperature so the filling is smooth.\n* Do not open the oven in the first 40 minutes.\n* A hot knife dipped in water makes clean slices.\n\n### Make ahead and storage:\n\n* The cake improves after 1 day in the fridge. Keeps for 5 days, covered.\n* Freeze slices for up to 2 months; thaw in the fridge overnight.\n\n### Variations:\n\n* Add a thin layer of chocolate icing (sernik z polewą czekoladową).\n* Serve with fresh berries or a cherry sauce.",
    servings: 12,
    slug: "sernik",
    time: 270,
    prepTime: 40,
    cookTime: 80,
    cuisines: [23], // Polish
    categories: [15, 30, 31], // Desserts, Cakes, Vegetarian
  },
];

export const RECIPE_CUISINES = [
  { id: 1, cuisineId: 1, recipeId: 1 },
  { id: 2, cuisineId: 4, recipeId: 2 },
  { id: 3, cuisineId: 6, recipeId: 3 },
  { id: 4, cuisineId: 7, recipeId: 4 },
  { id: 5, cuisineId: 3, recipeId: 5 },
  { id: 6, cuisineId: 2, recipeId: 6 },
  { id: 7, cuisineId: 11, recipeId: 7 },
  { id: 8, cuisineId: 9, recipeId: 8 },
  { id: 9, cuisineId: 10, recipeId: 9 },
  { id: 10, cuisineId: 13, recipeId: 10 },
  { id: 11, cuisineId: 1, recipeId: 11 },
  { id: 12, cuisineId: 20, recipeId: 12 },
  { id: 13, cuisineId: 1, recipeId: 13 },
  { id: 14, cuisineId: 14, recipeId: 14 },
  { id: 15, cuisineId: 14, recipeId: 15 },
  { id: 16, cuisineId: 2, recipeId: 16 },
  { id: 17, cuisineId: 14, recipeId: 17 },
  { id: 18, cuisineId: 4, recipeId: 18 },
  { id: 19, cuisineId: 1, recipeId: 19 },
  { id: 20, cuisineId: 14, recipeId: 20 },
  { id: 21, cuisineId: 7, recipeId: 21 },
  { id: 22, cuisineId: 1, recipeId: 22 },
  { id: 23, cuisineId: 1, recipeId: 23 },
  { id: 24, cuisineId: 14, recipeId: 24 },
  { id: 25, cuisineId: 21, recipeId: 25 },
  { id: 26, cuisineId: 5, recipeId: 26 },
  { id: 27, cuisineId: 12, recipeId: 27 },
  { id: 28, cuisineId: 14, recipeId: 28 },
  { id: 29, cuisineId: 16, recipeId: 29 },
  { id: 30, cuisineId: 14, recipeId: 30 },
  { id: 31, cuisineId: 4, recipeId: 31 },
  { id: 32, cuisineId: 1, recipeId: 32 },
  { id: 33, cuisineId: 12, recipeId: 33 },
  { id: 34, cuisineId: 3, recipeId: 34 },
  { id: 35, cuisineId: 5, recipeId: 35 },
  { id: 36, cuisineId: 1, recipeId: 36 },
  { id: 37, cuisineId: 13, recipeId: 37 },
  { id: 38, cuisineId: 2, recipeId: 38 },
  { id: 39, cuisineId: 7, recipeId: 39 },
  { id: 40, cuisineId: 7, recipeId: 40 },
  { id: 41, cuisineId: 7, recipeId: 41 },
  { id: 42, cuisineId: 5, recipeId: 42 },
  { id: 43, cuisineId: 14, recipeId: 43 },
  { id: 44, cuisineId: 3, recipeId: 44 },
  { id: 45, cuisineId: 9, recipeId: 45 },
  { id: 46, cuisineId: 1, recipeId: 46 },
  { id: 47, cuisineId: 6, recipeId: 47 },
  { id: 48, cuisineId: 3, recipeId: 48 },
  { id: 49, cuisineId: 10, recipeId: 49 },
  { id: 50, cuisineId: 3, recipeId: 50 },
  { id: 51, cuisineId: 5, recipeId: 51 },
  { id: 52, cuisineId: 14, recipeId: 52 },
  { id: 53, cuisineId: 1, recipeId: 53 },
  { id: 54, cuisineId: 12, recipeId: 54 },
  { id: 55, cuisineId: 7, recipeId: 55 },
  { id: 56, cuisineId: 4, recipeId: 56 },
  { id: 57, cuisineId: 14, recipeId: 57 },
  { id: 58, cuisineId: 14, recipeId: 58 },
  { id: 59, cuisineId: 6, recipeId: 59 },
  { id: 60, cuisineId: 14, recipeId: 60 },
  { id: 61, cuisineId: 1, recipeId: 61 },
  { id: 62, cuisineId: 5, recipeId: 62 },
  { id: 63, cuisineId: 1, recipeId: 63 },
  { id: 64, cuisineId: 20, recipeId: 64 },
  { id: 65, cuisineId: 12, recipeId: 65 },
  { id: 66, cuisineId: 3, recipeId: 66 },
  { id: 67, cuisineId: 5, recipeId: 67 },
  { id: 68, cuisineId: 12, recipeId: 68 },
  { id: 69, cuisineId: 24, recipeId: 69 },
  { id: 70, cuisineId: 16, recipeId: 70 },
  { id: 71, cuisineId: 4, recipeId: 71 },
  { id: 72, cuisineId: 4, recipeId: 72 },
  { id: 73, cuisineId: 8, recipeId: 73 },
  { id: 74, cuisineId: 1, recipeId: 74 },
  { id: 75, cuisineId: 9, recipeId: 75 },
  { id: 76, cuisineId: 5, recipeId: 76 },
  { id: 77, cuisineId: 20, recipeId: 78 },
  { id: 78, cuisineId: 14, recipeId: 79 },
  { id: 79, cuisineId: 15, recipeId: 80 },
  { id: 80, cuisineId: 4, recipeId: 81 },
  { id: 81, cuisineId: 23, recipeId: 82 },
  { id: 82, cuisineId: 1, recipeId: 83 },
  { id: 83, cuisineId: 10, recipeId: 84 },
  { id: 84, cuisineId: 14, recipeId: 85 },
  { id: 85, cuisineId: 12, recipeId: 86 },
  { id: 86, cuisineId: 19, recipeId: 87 },
  { id: 87, cuisineId: 3, recipeId: 88 },
  { id: 88, cuisineId: 10, recipeId: 89 },
  { id: 89, cuisineId: 10, recipeId: 90 },
  { id: 90, cuisineId: 17, recipeId: 91 },
  { id: 91, cuisineId: 7, recipeId: 92 },
  { id: 92, cuisineId: 18, recipeId: 93 },
  { id: 93, cuisineId: 4, recipeId: 94 },
  { id: 94, cuisineId: 10, recipeId: 95 },
  { id: 95, cuisineId: 25, recipeId: 96 },
  { id: 96, cuisineId: 12, recipeId: 97 },
  { id: 97, cuisineId: 6, recipeId: 98 },
  { id: 98, cuisineId: 10, recipeId: 99 },
  { id: 99, cuisineId: 10, recipeId: 100 },
  { id: 100, cuisineId: 20, recipeId: 102 },
  { id: 101, cuisineId: 20, recipeId: 103 },
  { id: 102, cuisineId: 20, recipeId: 104 },
  { id: 103, cuisineId: 20, recipeId: 105 },
  { id: 104, cuisineId: 21, recipeId: 106 },
  { id: 105, cuisineId: 21, recipeId: 107 },
  { id: 106, cuisineId: 22, recipeId: 108 },
  { id: 107, cuisineId: 22, recipeId: 109 },
  { id: 108, cuisineId: 22, recipeId: 110 },
  { id: 109, cuisineId: 23, recipeId: 111 },
  { id: 110, cuisineId: 23, recipeId: 112 },
  { id: 111, cuisineId: 24, recipeId: 113 },
  { id: 112, cuisineId: 24, recipeId: 114 },
  { id: 113, cuisineId: 25, recipeId: 115 },
  { id: 114, cuisineId: 25, recipeId: 116 },
  { id: 115, cuisineId: 26, recipeId: 117 },
  { id: 116, cuisineId: 26, recipeId: 118 },
  { id: 117, cuisineId: 26, recipeId: 119 },
  { id: 118, cuisineId: 27, recipeId: 120 },
  { id: 119, cuisineId: 27, recipeId: 121 },
  { id: 120, cuisineId: 28, recipeId: 122 },
  { id: 121, cuisineId: 28, recipeId: 123 },
  { id: 122, cuisineId: 28, recipeId: 124 },
  { id: 123, cuisineId: 29, recipeId: 125 },
  { id: 124, cuisineId: 29, recipeId: 126 },
  { id: 125, cuisineId: 29, recipeId: 127 },
  { id: 126, cuisineId: 4, recipeId: 128 },
  { id: 127, cuisineId: 4, recipeId: 129 },
  { id: 128, cuisineId: 3, recipeId: 130 },
  { id: 129, cuisineId: 6, recipeId: 131 },
  { id: 130, cuisineId: 3, recipeId: 132 },
  { id: 131, cuisineId: 9, recipeId: 133 },
  { id: 132, cuisineId: 1, recipeId: 134 },
  { id: 133, cuisineId: 12, recipeId: 135 },
  { id: 134, cuisineId: 2, recipeId: 136 },
  { id: 135, cuisineId: 5, recipeId: 137 },
  { id: 136, cuisineId: 6, recipeId: 138 },
  { id: 137, cuisineId: 14, recipeId: 139 },
  { id: 138, cuisineId: 8, recipeId: 140 },
  { id: 139, cuisineId: 20, recipeId: 141 },
  { id: 140, cuisineId: 15, recipeId: 142 },
  { id: 141, cuisineId: 18, recipeId: 143 },
  { id: 142, cuisineId: 7, recipeId: 144 },
  { id: 143, cuisineId: 2, recipeId: 145 },
  { id: 144, cuisineId: 5, recipeId: 146 },
  { id: 145, cuisineId: 4, recipeId: 147 },
  { id: 146, cuisineId: 19, recipeId: 148 },
  { id: 147, cuisineId: 11, recipeId: 149 },
  { id: 148, cuisineId: 17, recipeId: 150 },
  { id: 149, cuisineId: 23, recipeId: 151 },
  { id: 150, cuisineId: 23, recipeId: 152 },
  { id: 151, cuisineId: 23, recipeId: 153 },
  { id: 152, cuisineId: 23, recipeId: 154 },
  { id: 153, cuisineId: 23, recipeId: 155 },
];

export const RECIPE_CATEGORIES = [
  { id: 1, categoryId: 21, recipeId: 1 },
  { id: 2, categoryId: 18, recipeId: 2 },
  { id: 3, categoryId: 3, recipeId: 3 },
  { id: 4, categoryId: 27, recipeId: 3 },
  { id: 5, categoryId: 8, recipeId: 4 },
  { id: 6, categoryId: 24, recipeId: 5 },
  { id: 7, categoryId: 3, recipeId: 6 },
  { id: 8, categoryId: 8, recipeId: 7 },
  { id: 9, categoryId: 27, recipeId: 7 },
  { id: 10, categoryId: 9, recipeId: 8 },
  { id: 11, categoryId: 22, recipeId: 9 },
  { id: 12, categoryId: 15, recipeId: 10 },
  { id: 13, categoryId: 13, recipeId: 11 },
  { id: 14, categoryId: 25, recipeId: 11 },
  { id: 15, categoryId: 19, recipeId: 12 },
  { id: 16, categoryId: 3, recipeId: 12 },
  { id: 17, categoryId: 3, recipeId: 13 },
  { id: 18, categoryId: 21, recipeId: 13 },
  { id: 19, categoryId: 6, recipeId: 14 },
  { id: 20, categoryId: 22, recipeId: 14 },
  { id: 21, categoryId: 1, recipeId: 15 },
  { id: 22, categoryId: 3, recipeId: 16 },
  { id: 23, categoryId: 10, recipeId: 16 },
  { id: 24, categoryId: 12, recipeId: 17 },
  { id: 25, categoryId: 24, recipeId: 17 },
  { id: 26, categoryId: 17, recipeId: 18 },
  { id: 27, categoryId: 3, recipeId: 18 },
  { id: 28, categoryId: 19, recipeId: 19 },
  { id: 29, categoryId: 21, recipeId: 19 },
  { id: 30, categoryId: 1, recipeId: 20 },
  { id: 31, categoryId: 5, recipeId: 20 },
  { id: 32, categoryId: 24, recipeId: 21 },
  { id: 33, categoryId: 3, recipeId: 21 },
  { id: 34, categoryId: 9, recipeId: 22 },
  { id: 35, categoryId: 15, recipeId: 23 },
  { id: 36, categoryId: 18, recipeId: 24 },
  { id: 37, categoryId: 24, recipeId: 25 },
  { id: 38, categoryId: 3, recipeId: 25 },
  { id: 39, categoryId: 26, recipeId: 25 },
  { id: 40, categoryId: 8, recipeId: 26 },
  { id: 41, categoryId: 27, recipeId: 26 },
  { id: 42, categoryId: 6, recipeId: 27 },
  { id: 43, categoryId: 7, recipeId: 27 },
  { id: 44, categoryId: 19, recipeId: 28 },
  { id: 45, categoryId: 8, recipeId: 28 },
  { id: 46, categoryId: 24, recipeId: 29 },
  { id: 47, categoryId: 3, recipeId: 29 },
  { id: 48, categoryId: 1, recipeId: 30 },
  { id: 49, categoryId: 11, recipeId: 30 },
  { id: 50, categoryId: 7, recipeId: 31 },
  { id: 51, categoryId: 3, recipeId: 32 },
  { id: 52, categoryId: 21, recipeId: 32 },
  { id: 53, categoryId: 7, recipeId: 33 },
  { id: 54, categoryId: 29, recipeId: 33 },
  { id: 55, categoryId: 3, recipeId: 34 },
  { id: 56, categoryId: 3, recipeId: 35 },
  { id: 57, categoryId: 7, recipeId: 36 },
  { id: 58, categoryId: 1, recipeId: 37 },
  { id: 59, categoryId: 3, recipeId: 38 },
  { id: 60, categoryId: 20, recipeId: 38 },
  { id: 61, categoryId: 19, recipeId: 38 },
  { id: 62, categoryId: 1, recipeId: 39 },
  { id: 63, categoryId: 3, recipeId: 39 },
  { id: 64, categoryId: 15, recipeId: 40 },
  { id: 65, categoryId: 5, recipeId: 41 },
  { id: 66, categoryId: 3, recipeId: 42 },
  { id: 67, categoryId: 15, recipeId: 43 },
  { id: 68, categoryId: 6, recipeId: 44 },
  { id: 69, categoryId: 22, recipeId: 44 },
  { id: 70, categoryId: 3, recipeId: 45 },
  { id: 71, categoryId: 17, recipeId: 45 },
  { id: 72, categoryId: 21, recipeId: 46 },
  { id: 73, categoryId: 8, recipeId: 47 },
  { id: 74, categoryId: 7, recipeId: 48 },
  { id: 75, categoryId: 3, recipeId: 49 },
  { id: 76, categoryId: 20, recipeId: 49 },
  { id: 77, categoryId: 3, recipeId: 50 },
  { id: 78, categoryId: 7, recipeId: 51 },
  { id: 79, categoryId: 8, recipeId: 52 },
  { id: 80, categoryId: 3, recipeId: 53 },
  { id: 81, categoryId: 9, recipeId: 54 },
  { id: 82, categoryId: 3, recipeId: 55 },
  { id: 83, categoryId: 26, recipeId: 55 },
  { id: 84, categoryId: 3, recipeId: 56 },
  { id: 85, categoryId: 18, recipeId: 56 },
  { id: 86, categoryId: 9, recipeId: 57 },
  { id: 87, categoryId: 7, recipeId: 58 },
  { id: 88, categoryId: 3, recipeId: 58 },
  { id: 89, categoryId: 15, recipeId: 59 },
  { id: 90, categoryId: 3, recipeId: 60 },
  { id: 91, categoryId: 22, recipeId: 60 },
  { id: 92, categoryId: 21, recipeId: 61 },
  { id: 93, categoryId: 8, recipeId: 62 },
  { id: 94, categoryId: 3, recipeId: 63 },
  { id: 95, categoryId: 21, recipeId: 63 },
  { id: 96, categoryId: 3, recipeId: 64 },
  { id: 97, categoryId: 14, recipeId: 64 },
  { id: 98, categoryId: 17, recipeId: 64 },
  { id: 99, categoryId: 1, recipeId: 65 },
  { id: 100, categoryId: 15, recipeId: 66 },
  { id: 101, categoryId: 3, recipeId: 67 },
  { id: 102, categoryId: 3, recipeId: 68 },
  { id: 103, categoryId: 10, recipeId: 68 },
  { id: 104, categoryId: 7, recipeId: 69 },
  { id: 105, categoryId: 19, recipeId: 69 },
  { id: 106, categoryId: 8, recipeId: 70 },
  { id: 107, categoryId: 7, recipeId: 71 },
  { id: 108, categoryId: 3, recipeId: 72 },
  { id: 109, categoryId: 18, recipeId: 72 },
  { id: 110, categoryId: 3, recipeId: 73 },
  { id: 111, categoryId: 20, recipeId: 73 },
  { id: 112, categoryId: 19, recipeId: 73 },
  { id: 113, categoryId: 3, recipeId: 74 },
  { id: 114, categoryId: 10, recipeId: 75 },
  { id: 115, categoryId: 14, recipeId: 75 },
  { id: 116, categoryId: 3, recipeId: 76 },
  { id: 117, categoryId: 3, recipeId: 77 },
  { id: 118, categoryId: 22, recipeId: 77 },
  { id: 119, categoryId: 3, recipeId: 78 },
  { id: 120, categoryId: 14, recipeId: 78 },
  { id: 121, categoryId: 24, recipeId: 78 },
  { id: 122, categoryId: 3, recipeId: 79 },
  { id: 123, categoryId: 10, recipeId: 80 },
  { id: 124, categoryId: 3, recipeId: 81 },
  { id: 125, categoryId: 10, recipeId: 82 },
  { id: 126, categoryId: 21, recipeId: 83 },
  { id: 127, categoryId: 3, recipeId: 84 },
  { id: 128, categoryId: 24, recipeId: 84 },
  { id: 129, categoryId: 3, recipeId: 85 },
  { id: 130, categoryId: 6, recipeId: 86 },
  { id: 131, categoryId: 18, recipeId: 86 },
  { id: 132, categoryId: 9, recipeId: 87 },
  { id: 133, categoryId: 15, recipeId: 88 },
  { id: 134, categoryId: 30, recipeId: 88 },
  { id: 135, categoryId: 3, recipeId: 89 },
  { id: 136, categoryId: 20, recipeId: 89 },
  { id: 137, categoryId: 8, recipeId: 90 },
  { id: 138, categoryId: 26, recipeId: 90 },
  { id: 139, categoryId: 10, recipeId: 91 },
  { id: 140, categoryId: 10, recipeId: 92 },
  { id: 141, categoryId: 10, recipeId: 93 },
  { id: 142, categoryId: 3, recipeId: 94 },
  { id: 143, categoryId: 11, recipeId: 95 },
  { id: 144, categoryId: 7, recipeId: 96 },
  { id: 145, categoryId: 10, recipeId: 97 },
  { id: 146, categoryId: 29, recipeId: 97 },
  { id: 147, categoryId: 3, recipeId: 98 },
  { id: 148, categoryId: 3, recipeId: 99 },
  { id: 149, categoryId: 27, recipeId: 99 },
  { id: 150, categoryId: 3, recipeId: 100 },
  { id: 151, categoryId: 27, recipeId: 100 },
  { id: 152, categoryId: 11, recipeId: 101 },
  { id: 153, categoryId: 1, recipeId: 102 },
  { id: 154, categoryId: 23, recipeId: 102 },
  { id: 155, categoryId: 3, recipeId: 103 },
  { id: 156, categoryId: 24, recipeId: 103 },
  { id: 157, categoryId: 15, recipeId: 104 },
  { id: 158, categoryId: 11, recipeId: 105 },
  { id: 159, categoryId: 25, recipeId: 105 },
  { id: 160, categoryId: 3, recipeId: 106 },
  { id: 161, categoryId: 18, recipeId: 106 },
  { id: 162, categoryId: 26, recipeId: 106 },
  { id: 163, categoryId: 25, recipeId: 107 },
  { id: 164, categoryId: 11, recipeId: 107 },
  { id: 165, categoryId: 3, recipeId: 108 },
  { id: 166, categoryId: 21, recipeId: 108 },
  { id: 167, categoryId: 15, recipeId: 109 },
  { id: 168, categoryId: 30, recipeId: 109 },
  { id: 169, categoryId: 3, recipeId: 110 },
  { id: 170, categoryId: 23, recipeId: 110 },
  { id: 171, categoryId: 22, recipeId: 110 },
  { id: 172, categoryId: 26, recipeId: 111 },
  { id: 173, categoryId: 22, recipeId: 111 },
  { id: 174, categoryId: 8, recipeId: 112 },
  { id: 175, categoryId: 23, recipeId: 112 },
  { id: 176, categoryId: 3, recipeId: 113 },
  { id: 177, categoryId: 24, recipeId: 113 },
  { id: 178, categoryId: 3, recipeId: 114 },
  { id: 179, categoryId: 18, recipeId: 114 },
  { id: 180, categoryId: 26, recipeId: 114 },
  { id: 181, categoryId: 3, recipeId: 115 },
  { id: 182, categoryId: 24, recipeId: 115 },
  { id: 183, categoryId: 29, recipeId: 115 },
  { id: 184, categoryId: 4, recipeId: 116 },
  { id: 185, categoryId: 15, recipeId: 116 },
  { id: 186, categoryId: 3, recipeId: 117 },
  { id: 187, categoryId: 18, recipeId: 117 },
  { id: 188, categoryId: 26, recipeId: 117 },
  { id: 189, categoryId: 8, recipeId: 118 },
  { id: 190, categoryId: 3, recipeId: 119 },
  { id: 191, categoryId: 10, recipeId: 119 },
  { id: 192, categoryId: 18, recipeId: 120 },
  { id: 193, categoryId: 26, recipeId: 120 },
  { id: 194, categoryId: 3, recipeId: 121 },
  { id: 195, categoryId: 26, recipeId: 121 },
  { id: 196, categoryId: 3, recipeId: 122 },
  { id: 197, categoryId: 18, recipeId: 122 },
  { id: 198, categoryId: 10, recipeId: 123 },
  { id: 199, categoryId: 20, recipeId: 123 },
  { id: 200, categoryId: 3, recipeId: 124 },
  { id: 201, categoryId: 26, recipeId: 124 },
  { id: 202, categoryId: 3, recipeId: 125 },
  { id: 203, categoryId: 18, recipeId: 125 },
  { id: 204, categoryId: 3, recipeId: 126 },
  { id: 205, categoryId: 27, recipeId: 126 },
  { id: 206, categoryId: 7, recipeId: 127 },
  { id: 207, categoryId: 6, recipeId: 127 },
  { id: 208, categoryId: 22, recipeId: 127 },
  { id: 209, categoryId: 28, recipeId: 128 },
  { id: 210, categoryId: 28, recipeId: 129 },
  { id: 211, categoryId: 28, recipeId: 130 },
  { id: 212, categoryId: 28, recipeId: 131 },
  { id: 213, categoryId: 29, recipeId: 132 },
  { id: 214, categoryId: 7, recipeId: 132 },
  { id: 215, categoryId: 29, recipeId: 133 },
  { id: 216, categoryId: 29, recipeId: 134 },
  { id: 217, categoryId: 29, recipeId: 135 },
  { id: 218, categoryId: 7, recipeId: 135 },
  { id: 219, categoryId: 27, recipeId: 136 },
  { id: 220, categoryId: 22, recipeId: 136 },
  { id: 221, categoryId: 3, recipeId: 137 },
  { id: 222, categoryId: 27, recipeId: 137 },
  { id: 223, categoryId: 27, recipeId: 138 },
  { id: 224, categoryId: 8, recipeId: 138 },
  { id: 225, categoryId: 18, recipeId: 138 },
  { id: 226, categoryId: 15, recipeId: 139 },
  { id: 227, categoryId: 30, recipeId: 139 },
  { id: 228, categoryId: 15, recipeId: 140 },
  { id: 229, categoryId: 30, recipeId: 140 },
  { id: 230, categoryId: 15, recipeId: 141 },
  { id: 231, categoryId: 30, recipeId: 141 },
  { id: 232, categoryId: 26, recipeId: 142 },
  { id: 233, categoryId: 22, recipeId: 142 },
  { id: 234, categoryId: 8, recipeId: 143 },
  { id: 235, categoryId: 26, recipeId: 143 },
  { id: 236, categoryId: 3, recipeId: 144 },
  { id: 237, categoryId: 18, recipeId: 144 },
  { id: 238, categoryId: 26, recipeId: 144 },
  { id: 239, categoryId: 3, recipeId: 145 },
  { id: 240, categoryId: 16, recipeId: 145 },
  { id: 241, categoryId: 3, recipeId: 146 },
  { id: 242, categoryId: 22, recipeId: 146 },
  { id: 243, categoryId: 20, recipeId: 146 },
  { id: 244, categoryId: 3, recipeId: 147 },
  { id: 245, categoryId: 26, recipeId: 148 },
  { id: 246, categoryId: 24, recipeId: 148 },
  { id: 247, categoryId: 27, recipeId: 149 },
  { id: 248, categoryId: 22, recipeId: 149 },
  { id: 249, categoryId: 1, recipeId: 150 },
  { id: 250, categoryId: 3, recipeId: 151 },
  { id: 251, categoryId: 16, recipeId: 151 },
  { id: 252, categoryId: 3, recipeId: 152 },
  { id: 253, categoryId: 22, recipeId: 152 },
  { id: 254, categoryId: 8, recipeId: 153 },
  { id: 255, categoryId: 18, recipeId: 153 },
  { id: 256, categoryId: 10, recipeId: 154 },
  { id: 257, categoryId: 11, recipeId: 154 },
  { id: 258, categoryId: 15, recipeId: 155 },
  { id: 259, categoryId: 30, recipeId: 155 },
  { id: 260, categoryId: 31, recipeId: 8 },
  { id: 261, categoryId: 31, recipeId: 10 },
  { id: 262, categoryId: 31, recipeId: 11 },
  { id: 263, categoryId: 31, recipeId: 16 },
  { id: 264, categoryId: 31, recipeId: 20 },
  { id: 265, categoryId: 31, recipeId: 23 },
  { id: 266, categoryId: 31, recipeId: 27 },
  { id: 267, categoryId: 31, recipeId: 30 },
  { id: 268, categoryId: 31, recipeId: 31 },
  { id: 269, categoryId: 31, recipeId: 33 },
  { id: 270, categoryId: 31, recipeId: 36 },
  { id: 271, categoryId: 31, recipeId: 37 },
  { id: 272, categoryId: 31, recipeId: 40 },
  { id: 273, categoryId: 31, recipeId: 43 },
  { id: 274, categoryId: 31, recipeId: 52 },
  { id: 275, categoryId: 31, recipeId: 54 },
  { id: 276, categoryId: 31, recipeId: 57 },
  { id: 277, categoryId: 31, recipeId: 59 },
  { id: 278, categoryId: 31, recipeId: 65 },
  { id: 279, categoryId: 31, recipeId: 66 },
  { id: 280, categoryId: 31, recipeId: 71 },
  { id: 281, categoryId: 31, recipeId: 75 },
  { id: 282, categoryId: 31, recipeId: 81 },
  { id: 283, categoryId: 31, recipeId: 88 },
  { id: 284, categoryId: 31, recipeId: 91 },
  { id: 285, categoryId: 31, recipeId: 92 },
  { id: 286, categoryId: 31, recipeId: 94 },
  { id: 287, categoryId: 31, recipeId: 97 },
  { id: 288, categoryId: 31, recipeId: 104 },
  { id: 289, categoryId: 31, recipeId: 105 },
  { id: 290, categoryId: 31, recipeId: 107 },
  { id: 291, categoryId: 31, recipeId: 109 },
  { id: 292, categoryId: 31, recipeId: 116 },
  { id: 293, categoryId: 31, recipeId: 119 },
  { id: 294, categoryId: 31, recipeId: 121 },
  { id: 295, categoryId: 31, recipeId: 123 },
  { id: 296, categoryId: 31, recipeId: 128 },
  { id: 297, categoryId: 31, recipeId: 129 },
  { id: 298, categoryId: 31, recipeId: 130 },
  { id: 299, categoryId: 31, recipeId: 131 },
  { id: 300, categoryId: 31, recipeId: 132 },
  { id: 301, categoryId: 31, recipeId: 133 },
  { id: 302, categoryId: 31, recipeId: 135 },
  { id: 303, categoryId: 31, recipeId: 139 },
  { id: 304, categoryId: 31, recipeId: 140 },
  { id: 305, categoryId: 31, recipeId: 141 },
  { id: 306, categoryId: 31, recipeId: 147 },
  { id: 307, categoryId: 31, recipeId: 150 },
  { id: 308, categoryId: 31, recipeId: 154 },
  { id: 309, categoryId: 31, recipeId: 155 },
  { id: 310, categoryId: 32, recipeId: 51 },
  { id: 311, categoryId: 32, recipeId: 82 },
  { id: 312, categoryId: 32, recipeId: 71 },
  { id: 313, categoryId: 32, recipeId: 96 },
  { id: 314, categoryId: 32, recipeId: 61 },
  { id: 315, categoryId: 33, recipeId: 9 },
  { id: 316, categoryId: 33, recipeId: 60 },
  { id: 317, categoryId: 33, recipeId: 72 },
  { id: 318, categoryId: 33, recipeId: 122 },
  { id: 319, categoryId: 33, recipeId: 115 },
  { id: 320, categoryId: 33, recipeId: 31 },
  { id: 321, categoryId: 34, recipeId: 27 },
  { id: 322, categoryId: 34, recipeId: 52 },
  { id: 323, categoryId: 34, recipeId: 97 },
  { id: 324, categoryId: 34, recipeId: 121 },
  { id: 325, categoryId: 34, recipeId: 123 },
  { id: 326, categoryId: 34, recipeId: 34 },
  { id: 327, categoryId: 34, recipeId: 142 },
  { id: 328, categoryId: 34, recipeId: 118 },
  { id: 329, categoryId: 2, recipeId: 8 },
  { id: 330, categoryId: 2, recipeId: 54 },
  { id: 331, categoryId: 2, recipeId: 22 },
  { id: 332, categoryId: 2, recipeId: 39 },
  { id: 333, categoryId: 2, recipeId: 30 },
  { id: 334, categoryId: 2, recipeId: 87 },
  { id: 335, categoryId: 2, recipeId: 14 },
  { id: 336, categoryId: 2, recipeId: 27 },
  { id: 337, categoryId: 2, recipeId: 86 },
];

const occasionSections = ({
  intro,
  tips,
  recipeIds,
}: {
  intro: string;
  tips: string;
  recipeIds: number[];
}) =>
  JSON.stringify([
    { id: "markdown-intro", type: "markdown", content: intro },
    {
      id: "recipe-grid",
      type: "recipe_grid",
      offset: 0,
      limit: 3,
      recipeFeed: { mode: "specific", recipeIds, limit: recipeIds.length },
    },
    { id: "markdown-tips", type: "markdown", content: tips },
    {
      id: "recipes-list",
      type: "recipes_list",
      heading: "More recipes for the occasion",
      recipeFeed: {
        mode: "specific",
        recipeIds: recipeIds.slice(3),
        limit: recipeIds.length - 3,
      },
    },
  ]);

export const ARTICLES = [
  {
    title: "Comfort Food Classics",
    slug: "comfort-food-classics",
    image: seedImage("occasions/comfort-food-classics.webp"),
    description:
      "Warm, hearty meals for cozy evenings and family gatherings, from slow-cooked stews to bubbling baked pasta.",
    content: occasionSections({
      intro:
        "When the evenings draw in, nothing beats a dish that has been simmering for hours or bubbling away in the oven. Comfort food is about generous portions, rich sauces and the kind of smell that pulls everyone into the kitchen.\n\nThese classics come from all over the world, but they share the same promise: a warm plate and a second helping.",
      tips: "## Make comfort food easier\n\n* **Cook once, eat twice.** Stews and braises taste even better the next day, so make a double batch.\n* **Brown properly.** Take the time to sear meat and caramelise onions; that's where the deep flavour comes from.\n* **Low and slow.** Keep the oven around 150 °C for braises so the meat turns tender without drying out.\n* **Freeze in portions.** Most of these dishes freeze well for up to 3 months.",
      recipeIds: [55, 13, 64, 29, 25, 4, 78, 108],
    }),
    createdAt: new Date("2026-10-01T09:00:00Z"),
    publishedAt: new Date("2026-10-01T09:00:00Z"),
  },
  {
    title: "Lazy Weekend Brunch",
    slug: "lazy-weekend-brunch",
    image: seedImage("occasions/lazy-weekend-brunch.webp"),
    description:
      "Slow mornings deserve a proper spread: eggs, pancakes, pastries and everything in between.",
    content: occasionSections({
      intro:
        "Brunch is the best excuse to linger at the table. Whether you're feeding a crowd or treating yourself, a good brunch mixes something savoury, something sweet and plenty of coffee.\n\nHere are our favourite recipes for a slow weekend morning.",
      tips: "## Brunch without the stress\n\n* **Prep the night before.** Batters, doughs and sauces can all be made ahead and chilled.\n* **Keep things warm.** Hold finished pancakes and crêpes in a 90 °C oven while you cook the rest.\n* **Eggs last.** Poached and scrambled eggs wait for no one, so cook them right before serving.",
      recipeIds: [15, 20, 65, 41, 102, 39, 30, 105],
    }),
    createdAt: new Date("2026-10-04T09:00:00Z"),
    publishedAt: new Date("2026-10-04T09:00:00Z"),
  },
  {
    title: "Game Day Spread",
    slug: "game-day-spread",
    image: seedImage("occasions/game-day-spread.webp"),
    description:
      "Crowd-pleasing finger food, sticky ribs and big pots of chili for watching the match with friends.",
    content: occasionSections({
      intro:
        "Game day food needs to be easy to eat from the sofa, easy to share and ready before kick-off. Think sticky ribs, crispy snacks and a big pot of something that can sit on the hob all afternoon.\n\nThese recipes are built for feeding a crowd.",
      tips: "## Plan for the crowd\n\n* **Count on 6–8 bites per guest per hour** when serving finger food.\n* **Make a dip station.** Guacamole and salsas can be made a few hours ahead.\n* **Let the slow cooker work.** Chili and pulled pork stay hot and only get better as the game goes on.",
      recipeIds: [60, 14, 34, 17, 132, 96, 71, 127],
    }),
    createdAt: new Date("2026-10-08T09:00:00Z"),
    publishedAt: new Date("2026-10-08T09:00:00Z"),
  },
  {
    title: "Date Night In",
    slug: "date-night-in",
    image: seedImage("occasions/date-night-in.webp"),
    description:
      "Restaurant-worthy dinners for two, plus desserts that make the evening feel special.",
    content: occasionSections({
      intro:
        "Skip the reservation and cook something special at home. A great date-night dinner feels a little indulgent but doesn't keep you stuck in the kitchen all evening.\n\nPick a main, finish with a dessert you can make ahead, and light a candle.",
      tips: "## Set the scene\n\n* **Make dessert first.** Tiramisu and mousse need a few hours in the fridge, so get them done early.\n* **Rest your steak.** Give it 5 minutes on a warm plate before slicing.\n* **Keep sides simple.** A green salad or crusty bread lets the main dish shine.",
      recipeIds: [21, 19, 53, 144, 103, 23, 40],
    }),
    createdAt: new Date("2026-10-12T09:00:00Z"),
    publishedAt: new Date("2026-10-12T09:00:00Z"),
  },
  {
    title: "Holiday Feasts",
    slug: "holiday-feasts",
    image: seedImage("occasions/holiday-feasts.webp"),
    description:
      "Show-stopping roasts, festive sides and rich desserts for the biggest meals of the year.",
    content: occasionSections({
      intro:
        "Holiday cooking is about tradition and abundance: a centrepiece roast, dishes passed around the table and a dessert worth saving room for.\n\nThese recipes will carry you from the main event to the last slice of cake.",
      tips: "## Keep the day on schedule\n\n* **Work backwards.** Write down when the roast needs to come out and plan every other dish around it.\n* **Use a thermometer.** Beef Wellington is perfect at 52 °C in the centre; roast chicken needs 74 °C in the thickest part of the thigh.\n* **Delegate.** Desserts and sides are great jobs for guests who offer to help.",
      recipeIds: [103, 24, 55, 82, 151, 104, 109],
    }),
    createdAt: new Date("2026-10-16T09:00:00Z"),
    publishedAt: new Date("2026-10-16T09:00:00Z"),
  },
  {
    title: "Summer Barbecue",
    slug: "summer-barbecue",
    image: seedImage("occasions/summer-barbecue.webp"),
    description:
      "Fire up the grill with smoky meats, fresh salads and cooling drinks for long summer evenings.",
    content: occasionSections({
      intro:
        "Long evenings, a hot grill and a table full of friends: that's summer cooking at its best. A great barbecue balances smoky, charred meat with bright salads and something cold to drink.\n\nHere's everything you need for your next cookout.",
      tips: "## Grill like a pro\n\n* **Set up two zones.** Keep one side of the grill hot for searing and the other cooler for finishing.\n* **Marinate overnight.** [Jerk chicken](/recipe/jerk-chicken) and [bulgogi](/recipe/bulgogi) need at least 4 hours, ideally 12.\n* **Keep salads cold.** Dress them just before serving so they stay crisp in the heat.",
      recipeIds: [122, 60, 115, 9, 22, 8, 57, 129],
    }),
    createdAt: new Date("2026-10-20T09:00:00Z"),
    publishedAt: new Date("2026-10-20T09:00:00Z"),
  },
];
