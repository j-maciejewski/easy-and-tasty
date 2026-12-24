-- "updatedAt" stays as it is, so the recipes don't show as updated.
-- Whole lines only, so an edited line is left alone.
UPDATE "easy-and-tasty_recipe" AS r
SET "content" = replace(r."content", E'\n' || v.old_line || E'\n', E'\n' || v.new_line || E'\n')
FROM (VALUES
  ('yakisoba', '* 3 packs (about 450 g) fresh yakisoba noodles', '* 3 packs (about 150 g each) fresh yakisoba noodles'),
  ('ratatouille', '* 600 g ripe tomatoes, roughly chopped (or a 400 g tin of chopped tomatoes)', '* 600 g ripe tomatoes, roughly chopped (or 400 g tinned chopped tomatoes)'),
  ('zaalouk', '* 4 ripe tomatoes (about 500 g), or a 400 g tin of chopped tomatoes', '* 4 ripe tomatoes (about 500 g), or 400 g tinned chopped tomatoes')
) AS v(slug, old_line, new_line)
WHERE r."slug" = v.slug AND strpos(r."content", E'\n' || v.old_line || E'\n') > 0;
