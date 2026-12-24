-- Menus whose slug or title is taken are left as they are
WITH new_menu AS (
  INSERT INTO "easy-and-tasty_menu" ("title", "slug", "description", "image", "publishedAt")
  SELECT v.title, v.slug, v.description, r."image", now()
  FROM (VALUES
    ('Christmas Dinner', 'christmas-dinner', 'Beef Wellington as the centrepiece, a smooth squash soup to start and two very British puddings, with mulled wine from the first knock on the door.', 'beef-wellington'),
    ('Swedish Christmas Table', 'swedish-christmas-table', 'A small julbord: cured salmon, meatballs and a creamy potato gratin, then biscuits with a warm spiced glass. The salmon needs two days to cure.', 'janssons-frestelse'),
    ('Polish Sunday Lunch', 'polish-sunday-lunch', 'The meal half of Poland sits down to on a Sunday: clear chicken broth with noodles, a crisp breaded pork cutlet and a slice of baked cheesecake.', 'kotlet-schabowy'),
    ('Italian Dinner', 'italian-dinner', 'Tomatoes and mozzarella first, then a proper lasagne with rosemary focaccia for the sauce, and tiramisu waiting in the fridge.', 'lasagne'),
    ('Mezze Table', 'mezze-table', 'Three dips, hot falafel and a sharp herb salad to share from the middle of the table, with baklava and mint tea to finish. No meat anywhere.', 'falafel'),
    ('Indian Dinner', 'indian-dinner', 'Samosas to start, one chicken curry and one with paneer so everyone is covered, and naan to scoop up both. Mango lassi cools things down.', 'chicken-tikka-masala'),
    ('Tapas Night', 'tapas-night', 'Cold gazpacho and sizzling garlic prawns, then meatballs, tortilla and crisp potatoes to share, with a dark-topped cheesecake at the end.', 'gambas-al-ajillo'),
    ('Georgian Supra', 'georgian-supra', 'A Georgian feast puts everything out at once: walnut-stuffed aubergine, spinach pkhali, garlicky chicken, bean stew and cheese bread to tear.', 'khachapuri')
  ) AS v(title, slug, description, cover)
  JOIN "easy-and-tasty_recipe" r ON r."slug" = v.cover
  ON CONFLICT DO NOTHING
  RETURNING "id", "slug"
)
INSERT INTO "easy-and-tasty_menu_recipe" ("menu_id", "recipe_id", "course", "position")
SELECT m."id", r."id", v.course::"course", v.position
FROM (VALUES
  ('christmas-dinner', 'butternut-squash-soup', 'starter', 0),
  ('christmas-dinner', 'beef-wellington', 'main', 1),
  ('christmas-dinner', 'sticky-toffee-pudding', 'dessert', 2),
  ('christmas-dinner', 'mince-pies', 'dessert', 3),
  ('christmas-dinner', 'mulled-wine', 'drink', 4),
  ('swedish-christmas-table', 'gravlax', 'starter', 0),
  ('swedish-christmas-table', 'kottbullar', 'main', 1),
  ('swedish-christmas-table', 'janssons-frestelse', 'side', 2),
  ('swedish-christmas-table', 'gingerbread-biscuits', 'dessert', 3),
  ('swedish-christmas-table', 'hallongrottor', 'dessert', 4),
  ('swedish-christmas-table', 'mulled-wine', 'drink', 5),
  ('polish-sunday-lunch', 'rosol', 'starter', 0),
  ('polish-sunday-lunch', 'kotlet-schabowy', 'main', 1),
  ('polish-sunday-lunch', 'sernik', 'dessert', 2),
  ('italian-dinner', 'caprese-salad', 'starter', 0),
  ('italian-dinner', 'lasagne', 'main', 1),
  ('italian-dinner', 'focaccia', 'side', 2),
  ('italian-dinner', 'tiramisu', 'dessert', 3),
  ('mezze-table', 'hummus', 'starter', 0),
  ('mezze-table', 'baba-ganoush', 'starter', 1),
  ('mezze-table', 'muhammara', 'starter', 2),
  ('mezze-table', 'falafel', 'main', 3),
  ('mezze-table', 'tabbouleh', 'side', 4),
  ('mezze-table', 'baklava', 'dessert', 5),
  ('mezze-table', 'moroccan-mint-tea', 'drink', 6),
  ('indian-dinner', 'samosas', 'starter', 0),
  ('indian-dinner', 'chicken-tikka-masala', 'main', 1),
  ('indian-dinner', 'palak-paneer', 'main', 2),
  ('indian-dinner', 'naan', 'side', 3),
  ('indian-dinner', 'mango-lassi', 'drink', 4),
  ('tapas-night', 'gazpacho', 'starter', 0),
  ('tapas-night', 'gambas-al-ajillo', 'starter', 1),
  ('tapas-night', 'albondigas', 'main', 2),
  ('tapas-night', 'tortilla-espanola', 'main', 3),
  ('tapas-night', 'patatas-bravas', 'side', 4),
  ('tapas-night', 'basque-cheesecake', 'dessert', 5),
  ('georgian-supra', 'badrijani-nigvzit', 'starter', 0),
  ('georgian-supra', 'pkhali', 'starter', 1),
  ('georgian-supra', 'shkmeruli', 'main', 2),
  ('georgian-supra', 'lobio', 'main', 3),
  ('georgian-supra', 'khachapuri', 'side', 4)
) AS v(menu, recipe, course, position)
JOIN new_menu m ON m."slug" = v.menu
JOIN "easy-and-tasty_recipe" r ON r."slug" = v.recipe;
