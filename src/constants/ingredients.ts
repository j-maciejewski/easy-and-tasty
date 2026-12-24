/** Ingredients with fewer recipes are left out of the index and search engines */
export const MIN_INGREDIENT_RECIPES = 3;

export const MAX_AVOIDED_INGREDIENTS = 50;

type Ingredient = {
  /** As written mid-sentence; defaults to the slug with spaces */
  name?: string;
  /** Other names, varieties and products of it. Singular and plural forms both match */
  aliases?: readonly string[];
  /** Broader ingredients this is a kind of: feta is a cheese */
  is?: readonly string[];
  /** Ingredients it is made with, for readers who avoid them: chicken stock contains chicken */
  contains?: readonly string[];
  /** Too common, or used in too small amounts, to browse by, unless a recipe is named after it */
  staple?: boolean;
};

/**
 * Every ingredient recipes can be linked to, by slug. Slugs are stored in
 * `recipe_ingredient` and are page URLs.
 *
 * The longest name wins, so "coconut milk" needs its own entry (or alias) to
 * not count as milk. Links are only recomputed when a recipe is saved: after a
 * change here, run `bun db:ingredient-links` and put its output in a
 * data migration for the recipes already in production.
 */
export const INGREDIENTS: Record<string, Ingredient> = {
  // Meat
  beef: {
    aliases: [
      "sirloin",
      "ribeye",
      "rump steak",
      "oxtail",
      "brisket",
      "short rib",
      "veal",
      "fillet steak",
      "flank steak",
      "stewing steak",
    ],
  },
  pork: { aliases: ["baby back rib", "spare rib", "smoked rib"] },
  bacon: { aliases: ["lardon"], contains: ["pork"] },
  pancetta: { aliases: ["guanciale"], contains: ["pork"] },
  ham: { aliases: ["prosciutto", "gammon"], contains: ["pork"] },
  sausages: {
    aliases: [
      "bratwurst",
      "kielbasa",
      "kiełbasa",
      "andouille",
      "linguica",
      "black pudding",
      "pepperoni",
      "salami",
      "frankfurter",
    ],
    contains: ["pork"],
  },
  chorizo: { aliases: ["chourico"], contains: ["pork"] },
  lard: { contains: ["pork"], staple: true },
  chicken: {},
  turkey: {},
  duck: {},
  lamb: { aliases: ["mutton"] },
  goat: {},

  // Fish and shellfish
  fish: {
    aliases: [
      "haddock",
      "snapper",
      "sea bream",
      "bream",
      "hake",
      "halibut",
      "monkfish",
      "mackerel",
      "trout",
      "carp",
      "sea bass",
      "sardine",
      "herring",
      "stockfish",
      "eel",
      "unagi",
      "caviar",
      "roe",
    ],
  },
  salmon: { is: ["fish"] },
  cod: { aliases: ["bacalhau", "salt cod"], is: ["fish"] },
  tuna: { is: ["fish"] },
  anchovies: { aliases: ["ansjovis", "sprat"], is: ["fish"], staple: true },
  "fish-sauce": { contains: ["anchovies"], staple: true },
  "bonito-flakes": {
    aliases: ["katsuobushi", "bonito"],
    contains: ["fish"],
    staple: true,
  },
  shellfish: {
    aliases: ["seafood", "scallop", "lobster", "oyster"],
  },
  prawns: {
    aliases: ["shrimp", "crayfish", "langoustine"],
    is: ["shellfish"],
  },
  "shrimp-paste": {
    aliases: ["bagoong", "belacan", "terasi"],
    contains: ["prawns"],
    staple: true,
  },
  "prawn-crackers": { contains: ["prawns"], staple: true },
  crab: { is: ["shellfish"] },
  mussels: { is: ["shellfish"] },
  clams: { is: ["shellfish"] },
  squid: { aliases: ["calamari"], is: ["shellfish"] },
  octopus: { is: ["shellfish"] },
  seaweed: {
    aliases: ["nori", "gim", "wakame", "kombu", "kelp", "aonori"],
  },

  // Eggs and dairy
  eggs: { aliases: ["yolk"] },
  milk: { staple: true },
  butter: {
    aliases: ["ghee", "niter kibbeh"],
    contains: ["milk"],
    staple: true,
  },
  cream: { contains: ["milk"] },
  "sour-cream": {
    aliases: ["soured cream", "creme fraiche"],
    contains: ["milk"],
  },
  yoghurt: { aliases: ["yogurt", "kashk", "labneh"], contains: ["milk"] },
  buttermilk: { aliases: ["kefir"], contains: ["milk"] },
  "condensed-milk": {
    aliases: ["dulce de leche"],
    contains: ["milk"],
  },
  "evaporated-milk": { contains: ["milk"] },
  "ice-cream": { contains: ["milk", "cream"] },
  custard: { aliases: ["leche flan"], contains: ["milk", "eggs"] },
  cheese: {
    aliases: [
      "kefalotyri",
      "provolone",
      "emmentaler",
      "gouda",
      "red leicester",
      "queso blanco",
      "queso fresco",
      "queso de mano",
      "bergkase",
      "halloumi",
      "brie",
      "goat's cheese",
    ],
    contains: ["milk"],
  },
  parmesan: { name: "Parmesan", aliases: ["parmigiano"], is: ["cheese"] },
  pecorino: { is: ["cheese"] },
  mozzarella: { aliases: ["bocconcini"], is: ["cheese"] },
  feta: { is: ["cheese"] },
  cheddar: { is: ["cheese"] },
  gruyere: { name: "Gruyère", is: ["cheese"] },
  ricotta: { is: ["cheese"] },
  mascarpone: { is: ["cheese"] },
  "cream-cheese": { is: ["cheese"] },
  paneer: { is: ["cheese"] },
  "cottage-cheese": {
    name: "curd and cottage cheese",
    aliases: ["cottage cheese", "curd cheese", "twarog", "tvorog", "quark"],
    is: ["cheese"],
  },

  // Vegetables
  tomatoes: {
    aliases: [
      "passata",
      "cherry tomato",
      "plum tomato",
      "beef tomato",
      "beefsteak tomato",
    ],
  },
  "tomato-puree": {
    name: "tomato purée",
    aliases: ["tomato paste"],
    contains: ["tomatoes"],
    staple: true,
  },
  ketchup: {
    aliases: ["tomato ketchup"],
    contains: ["tomatoes"],
    staple: true,
  },
  onions: { staple: true },
  shallots: { is: ["onions"], staple: true },
  "spring-onions": {
    aliases: ["scallion", "salad onion"],
    is: ["onions"],
    staple: true,
  },
  leeks: {},
  garlic: { staple: true },
  potatoes: {
    aliases: ["oven chip", "thick cut chip", "potato fry"],
  },
  "sweet-potatoes": {},
  carrots: {},
  celery: { staple: true },
  celeriac: {},
  parsnips: {},
  turnips: { aliases: ["swede", "rutabaga"] },
  kohlrabi: {},
  beetroot: {},
  radishes: { aliases: ["daikon", "mooli", "danmuji"] },
  cabbage: { aliases: ["chinese leaf", "napa cabbage"] },
  sauerkraut: { contains: ["cabbage"] },
  kimchi: { contains: ["cabbage", "chillies", "fish-sauce", "garlic"] },
  "spring-greens": {
    aliases: ["collard green", "couve", "cavolo nero", "kale", "bitter leaf"],
  },
  spinach: {},
  "water-spinach": { aliases: ["kangkong", "kangkung"] },
  "pak-choi": { aliases: ["choy sum", "bok choy"] },
  lettuce: {
    aliases: [
      "cos",
      "romaine",
      "iceberg",
      "baby gem",
      "little gem",
      "butter lettuce",
    ],
  },
  rocket: { aliases: ["arugula"] },
  cucumber: {},
  gherkins: {
    aliases: ["pickled cucumber", "dill pickle", "pickle"],
    contains: ["cucumber"],
  },
  aubergines: { aliases: ["eggplant"] },
  courgettes: { aliases: ["zucchini"] },
  peppers: {
    aliases: [
      "bell pepper",
      "red pepper",
      "green pepper",
      "yellow pepper",
      "orange pepper",
      "sweet pepper",
      "poblano",
    ],
  },
  chillies: {
    aliases: [
      "chilli",
      "chili",
      "chile",
      "jalapeno",
      "scotch bonnet",
      "scotch bonnet pepper",
      "habanero",
      "guindilla",
      "guajillo",
      "ancho",
      "aji amarillo",
      "aji panca",
      "aji limo",
      "cayenne",
      "cayenne pepper",
      "aleppo pepper",
      "gochugaru",
      "sriracha",
      "hot sauce",
      "sambal",
      "sambal oelek",
      "harissa",
      "nam prik pao",
      "berbere",
      "piri piri",
      "tabasco",
    ],
    staple: true,
  },
  mushrooms: {
    aliases: [
      "shiitake",
      "porcini",
      "chestnut mushroom",
      "oyster mushroom",
      "chanterelle",
    ],
  },
  sweetcorn: {
    aliases: ["corn", "corn on the cob", "maize", "hominy", "cancha"],
  },
  peas: { aliases: ["sugar snap", "mangetout", "mushy pea"] },
  "green-beans": {
    aliases: ["long green bean", "long bean", "fine bean", "runner bean"],
  },
  broccoli: {},
  cauliflower: {},
  asparagus: {},
  squash: {
    name: "squash and pumpkin",
    aliases: ["squash", "butternut squash", "pumpkin"],
  },
  okra: {},
  artichokes: {},
  fennel: { staple: true },
  "bamboo-shoots": {},
  "bean-sprouts": { aliases: ["soybean sprout"] },
  "water-chestnuts": {},
  "banana-blossom": {},
  avocados: { aliases: ["avocado", "guasacaca"] },
  olives: {},
  capers: { staple: true },
  plantains: {},
  cassava: {
    aliases: ["yuca", "farofa", "tapioca", "tapioca starch", "sago"],
  },
  yam: { aliases: ["pounded yam"] },
  ackee: {},
  ginger: { staple: true },
  galangal: { staple: true },
  lemongrass: { staple: true },
  horseradish: { staple: true },
  wasabi: { staple: true },

  // Pulses and soya
  beans: {
    aliases: [
      "pinto bean",
      "broad bean",
      "fava bean",
      "mung bean",
      "baked bean",
    ],
  },
  "kidney-beans": { is: ["beans"] },
  "black-beans": { is: ["beans"] },
  "white-beans": {
    aliases: ["cannellini", "haricot", "butter bean"],
    is: ["beans"],
  },
  "black-eyed-beans": {
    name: "black-eyed beans",
    aliases: ["black eyed pea"],
    is: ["beans"],
  },
  chickpeas: { aliases: ["garbanzo bean", "garbanzo", "shiro powder"] },
  "gram-flour": {
    aliases: ["besan", "chickpea flour"],
    contains: ["chickpeas"],
    staple: true,
  },
  lentils: {},
  "split-peas": {
    aliases: ["yellow split pea", "green split pea"],
  },
  tofu: { contains: ["soya"] },
  soya: { aliases: ["soy", "soybean", "tempeh", "edamame"], staple: true },
  "soy-sauce": {
    aliases: ["soya sauce", "tamari", "kecap manis"],
    contains: ["soya", "flour"],
    staple: true,
  },
  miso: {
    aliases: ["miso paste", "doenjang", "ssamjang"],
    contains: ["soya"],
    staple: true,
  },
  "fermented-black-beans": {
    aliases: ["douchi", "chunjang", "black bean paste"],
    contains: ["soya"],
    staple: true,
  },
  "chilli-bean-paste": {
    aliases: ["doubanjiang", "gochujang"],
    contains: ["soya", "chillies", "flour"],
    staple: true,
  },

  // Grains, bread and pasta
  rice: {
    aliases: ["basmati", "arborio", "carnaroli", "sushi rice", "rice paper"],
  },
  "rice-flour": { contains: ["rice"], staple: true },
  noodles: {},
  "rice-noodles": {
    aliases: ["rice vermicelli", "flat rice noodle", "rice stick"],
    is: ["noodles"],
    contains: ["rice"],
  },
  "egg-noodles": {
    aliases: ["ramen", "ramen noodle"],
    is: ["noodles"],
    contains: ["eggs", "flour"],
  },
  "wheat-noodles": {
    aliases: [
      "yakisoba noodle",
      "jjajangmyeon noodle",
      "udon",
      "wheat noodle",
      "thin wheat noodle",
      "flour stick",
      "reshteh",
    ],
    is: ["noodles"],
    contains: ["flour"],
  },
  "glass-noodles": {
    aliases: ["dangmyeon", "sweet potato starch noodle"],
    is: ["noodles"],
  },
  pasta: {
    aliases: [
      "spaghetti",
      "tonnarelli",
      "linguine",
      "fettuccine",
      "tagliatelle",
      "penne",
      "ziti",
      "rigatoni",
      "macaroni",
      "farfalle",
      "trofie",
      "lasagne sheet",
      "vermicelli",
      "vermicelli noodle",
      "orzo",
    ],
    contains: ["flour"],
  },
  couscous: { contains: ["flour"] },
  bulgur: { aliases: ["bulgur wheat"], contains: ["flour"] },
  semolina: { contains: ["flour"], staple: true },
  oats: {},
  rye: { aliases: ["rye flour", "zakwas"], staple: true },
  buckwheat: { aliases: ["buckwheat flour"] },
  teff: { aliases: ["teff flour", "injera"] },
  cornmeal: {
    aliases: [
      "polenta",
      "masarepa",
      "maize flour",
      "corn tortilla",
      "tortilla chip",
      "tostada",
      "broa",
    ],
    contains: ["sweetcorn"],
  },
  bread: {
    aliases: [
      "baguette",
      "ciabatta",
      "sourdough",
      "burger bun",
      "bread bun",
      "brioche bun",
      "bread roll",
      "white roll",
      "pitta",
      "pita",
      "flatbread",
      "naan",
      "brioche",
      "english muffin",
      "pav",
      "tortilla",
      "flour tortilla",
      "crouton",
      "crispbread",
      "rye bread",
    ],
    contains: ["flour"],
  },
  breadcrumbs: {
    aliases: ["panko", "breadcrumb", "tenkasu"],
    contains: ["flour"],
    staple: true,
  },
  crackers: {
    aliases: ["oyster cracker", "cream cracker"],
    contains: ["flour"],
  },
  biscuits: {
    aliases: ["savoiardi", "sponge finger", "ladyfinger"],
    contains: ["flour", "eggs"],
  },
  pastry: {
    aliases: [
      "puff pastry",
      "shortcrust",
      "filo",
      "gyoza wrapper",
      "lumpia wrapper",
      "lumpia",
      "spring roll wrapper",
      "wonton wrapper",
      "thin pancake",
    ],
    contains: ["flour"],
  },
  nokedli: { contains: ["flour", "eggs"] },
  flour: {
    aliases: ["bread flour", "wheat"],
    staple: true,
  },
  cornflour: {
    aliases: ["corn starch", "cornstarch"],
    contains: ["sweetcorn"],
    staple: true,
  },
  "potato-starch": {
    aliases: ["potato flour"],
    contains: ["potatoes"],
    staple: true,
  },

  // Nuts and seeds
  nuts: { aliases: ["cashew", "pecan", "macadamia", "candlenut"] },
  almonds: { is: ["nuts"] },
  walnuts: { is: ["nuts"] },
  hazelnuts: { is: ["nuts"] },
  pistachios: { is: ["nuts"] },
  "pine-nuts": { is: ["nuts"] },
  peanuts: { is: ["nuts"] },
  "peanut-butter": { contains: ["peanuts"] },
  coconut: {
    aliases: ["macapuno", "nata de coco"],
  },
  "coconut-milk": {
    aliases: ["coconut cream", "sweetened coconut cream"],
    contains: ["coconut"],
  },
  "coconut-oil": { contains: ["coconut"], staple: true },
  "sesame-seeds": { aliases: ["sesame"], staple: true },
  tahini: { aliases: ["sesame paste"], contains: ["sesame-seeds"] },
  "sesame-oil": { contains: ["sesame-seeds"], staple: true },
  "pumpkin-seeds": { staple: true },
  "sunflower-seeds": { staple: true },
  "poppy-seeds": { staple: true },
  "nigella-seeds": {
    aliases: ["nigella", "black onion seed"],
    staple: true,
  },
  egusi: { aliases: ["melon seed"] },

  // Fruit
  lemons: { aliases: ["lemonade"], staple: true },
  limes: { aliases: ["calamansi"], staple: true },
  oranges: {},
  apples: {},
  bananas: {},
  pears: {},
  mangoes: {},
  pineapple: {},
  papaya: {},
  grapes: {},
  kiwi: {},
  melon: {},
  berries: {},
  strawberries: { is: ["berries"] },
  raspberries: { is: ["berries"] },
  blueberries: { is: ["berries"] },
  cherries: {},
  cranberries: { aliases: ["lingonberry"] },
  redcurrants: { aliases: ["redcurrant jelly"], staple: true },
  pomegranate: {},
  plums: { aliases: ["tkemali"] },
  prunes: {},
  dates: {},
  raisins: {
    aliases: [
      "sultana",
      "currant",
      "dried fruit",
      "mixed dried fruit",
      "mincemeat",
    ],
  },
  apricots: {},
  barberries: {},
  tamarind: { staple: true },
  jam: { staple: true },

  // Herbs
  parsley: { staple: true },
  coriander: { staple: true },
  "ground-coriander": { aliases: ["coriander seed"], staple: true },
  mint: { aliases: ["spearmint"], staple: true },
  basil: { staple: true },
  dill: { staple: true },
  chervil: { staple: true },
  chives: { staple: true },
  thyme: { staple: true },
  rosemary: { staple: true },
  oregano: { staple: true },
  marjoram: { staple: true },
  sage: { staple: true },
  tarragon: { staple: true },
  "bay-leaves": { aliases: ["bay"], staple: true },
  "lime-leaves": { staple: true },
  "pandan-leaves": { aliases: ["pandan"], staple: true },
  perilla: { aliases: ["shiso"], staple: true },
  fenugreek: { aliases: ["methi"], staple: true },

  // Spices and seasonings
  salt: { staple: true },
  "black-pepper": { aliases: ["pepper", "peppercorn"], staple: true },
  "sichuan-pepper": { aliases: ["sichuan peppercorn"], staple: true },
  paprika: { aliases: ["pimenton"], staple: true },
  cumin: { staple: true },
  caraway: { staple: true },
  turmeric: { staple: true },
  cinnamon: { staple: true },
  cardamom: { staple: true },
  cloves: { staple: true },
  allspice: { aliases: ["allspice berry", "pimento"], staple: true },
  nutmeg: { staple: true },
  "star-anise": { staple: true },
  aniseed: { staple: true },
  ajwain: { staple: true },
  amchur: { staple: true },
  annatto: { aliases: ["achiote"], staple: true },
  juniper: { aliases: ["juniper berry"], staple: true },
  saffron: { staple: true },
  sumac: { staple: true },
  vanilla: { aliases: ["vanilla bean", "vanilla pod"], staple: true },
  "spice-mixes": {
    aliases: [
      "garam masala",
      "pav bhaji masala",
      "mixed spice",
      "five spice",
      "old bay",
      "cajun seasoning",
      "khmeli suneli",
      "baharat",
    ],
    staple: true,
  },
  "curry-powder": { staple: true },
  "curry-paste": {
    contains: ["chillies", "shrimp-paste"],
    staple: true,
  },
  mustard: { staple: true },
  "mustard-greens": { aliases: ["ya cai"], staple: true },

  // Cupboard
  water: {
    aliases: [
      "ice",
      "pasta water",
      "pasta cooking water",
      "noodle cooking water",
    ],
    staple: true,
  },
  "olive-oil": { staple: true },
  oil: { staple: true },
  vinegar: {
    aliases: [
      "red wine vinegar",
      "white wine vinegar",
      "wine vinegar",
      "rice vinegar",
      "cider vinegar",
      "apple cider vinegar",
      "balsamic",
    ],
    staple: true,
  },
  sugar: {
    aliases: ["golden syrup", "corn syrup", "treacle", "molasses", "syrup"],
    staple: true,
  },
  honey: { staple: true },
  "maple-syrup": { staple: true },
  "baking-powder": { staple: true },
  "baking-soda": {
    name: "bicarbonate of soda",
    aliases: ["baking soda"],
    staple: true,
  },
  yeast: { staple: true },
  gelatine: { aliases: ["gelatin"], staple: true },
  chocolate: { aliases: ["cocoa"] },
  coffee: { aliases: ["espresso"] },
  tea: { aliases: ["thai tea mix"] },
  "flower-water": {
    name: "rose and orange blossom water",
    aliases: ["rose water", "orange blossom water"],
    staple: true,
  },
  stock: { aliases: ["broth", "bouquet garni"], staple: true },
  "chicken-stock": {
    aliases: ["chicken broth"],
    contains: ["chicken"],
    staple: true,
  },
  "beef-stock": {
    aliases: ["beef broth"],
    contains: ["beef"],
    staple: true,
  },
  "lamb-stock": { contains: ["lamb"], staple: true },
  "pork-stock": { contains: ["pork"], staple: true },
  "fish-stock": {
    aliases: ["anchovy stock", "dashi"],
    contains: ["fish"],
    staple: true,
  },
  "clam-juice": { contains: ["clams"], staple: true },
  mayonnaise: { contains: ["eggs", "mustard"], staple: true },
  "tartare-sauce": { contains: ["mayonnaise", "gherkins"], staple: true },
  "worcestershire-sauce": {
    name: "Worcestershire sauce",
    contains: ["anchovies"],
    staple: true,
  },
  "oyster-sauce": {
    contains: ["shellfish", "soya", "flour"],
    staple: true,
  },
  "hoisin-sauce": {
    contains: ["soya", "flour", "sesame-seeds"],
    staple: true,
  },
  "table-sauces": {
    aliases: ["barbecue sauce", "brown sauce", "tonkatsu sauce", "salsa verde"],
    staple: true,
  },
  wine: {
    aliases: [
      "red wine",
      "white wine",
      "burgundy",
      "pinot noir",
      "marsala",
      "vin santo",
      "tej",
      "sherry",
      "dry sherry",
    ],
    staple: true,
  },
  "rice-wine": {
    aliases: ["shaoxing", "shaoxing rice wine", "mirin", "sake"],
    staple: true,
  },
  beer: { aliases: ["lager", "stout"], staple: true },
  spirits: {
    aliases: [
      "rum",
      "brandy",
      "cognac",
      "metaxa",
      "vodka",
      "aquavit",
      "pisco",
      "cachaca",
      "kirsch",
      "liqueur",
      "orange liqueur",
      "angostura bitter",
    ],
    staple: true,
  },
};

/** As written mid-sentence */
export const getPlainName = (slug: string) =>
  INGREDIENTS[slug]?.name ?? slug.replaceAll("-", " ");

export const getIngredientName = (slug: string) => {
  const name = getPlainName(slug);
  return name.charAt(0).toUpperCase() + name.slice(1);
};

const isPartOf = (broad: string, slug: string): boolean => {
  const { is = [], contains = [] } = INGREDIENTS[slug]!;
  return [...is, ...contains].some(
    (part) => part === broad || isPartOf(broad, part),
  );
};

/** Ingredients that are a kind of this one or made with it, so avoided along with it */
export const getCoveredIngredients = (slug: string) =>
  Object.keys(INGREDIENTS).filter((other) => isPartOf(slug, other));

export const getIngredientDescription = (slug: string) =>
  `Recipes with ${getPlainName(slug)} as a main ingredient`;
