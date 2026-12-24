UPDATE "easy-and-tasty_article"
SET "content" = replace("content",
  'Jerk chicken and bulgogi need',
  '[Jerk chicken](/recipe/jerk-chicken) and [bulgogi](/recipe/bulgogi) need'), "updatedAt" = now()
WHERE "slug" = 'summer-barbecue' AND strpos("content", 'Jerk chicken and bulgogi need') > 0;
--> statement-breakpoint
-- Matched as one block, so an edited table is left alone. "\n" is the JSON escape stored in the column, not a line break
UPDATE "easy-and-tasty_article" AS a
SET "content" = replace(a."content", v.before, v.after), "updatedAt" = now()
FROM (VALUES (
  $t$| A tortilla | Wedges with salad, or a sandwich filling | 3 days |\n| Tabbouleh without the dressing | Side dish, wrap filling | 2 days |\n| Chana masala | Hot lunch in a flask | 3 days |\n| Hummus | Dip,$t$,
  $t$| A [tortilla](/recipe/tortilla-espanola) | Wedges with salad, or a sandwich filling | 3 days |\n| [Tabbouleh](/recipe/tabbouleh) without the dressing | Side dish, wrap filling | 2 days |\n| [Chana masala](/recipe/chana-masala) | Hot lunch in a flask | 3 days |\n| [Hummus](/recipe/hummus) | Dip,$t$
)) AS v(before, after)
WHERE a."slug" = 'lunches-that-travel' AND strpos(a."content", v.before) > 0;
