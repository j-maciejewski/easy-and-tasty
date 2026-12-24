-- random() runs per row, so each account gets its own
UPDATE "easy-and-tasty_user"
SET "avatar" = (ARRAY['🍳', '🍕', '🍝', '🍜', '🍣', '🌮', '🍔', '🥗', '🥐', '🥞', '🧀', '🍄', '🥑', '🍅', '🥕', '🌶️', '🍋', '🍓', '🍉', '🍰', '🍩', '🍪', '🍦', '☕'])[1 + floor(random() * 24)::int]
WHERE "avatar" IS NULL;
