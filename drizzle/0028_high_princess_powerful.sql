CREATE MATERIALIZED VIEW "public"."easy-and-tasty_recipe_co_views" AS (
  WITH viewer AS (
    SELECT DISTINCT "easy-and-tasty_event"."entity_id" AS recipe_id, "easy-and-tasty_event"."user_id" AS user_id, "easy-and-tasty_event"."visitor_hash" AS visitor_hash
    FROM "easy-and-tasty_event" WHERE "easy-and-tasty_event"."type" = 'view' AND "easy-and-tasty_event"."entity_type" = 'recipe' AND "easy-and-tasty_event"."entity_id" IS NOT NULL
      AND ("easy-and-tasty_event"."user_id" IS NOT NULL OR "easy-and-tasty_event"."visitor_hash" IS NOT NULL)
  ), recent AS (
    SELECT DISTINCT "easy-and-tasty_event"."entity_id" AS recipe_id, "easy-and-tasty_event"."user_id" AS user_id, "easy-and-tasty_event"."visitor_hash" AS visitor_hash
    FROM "easy-and-tasty_event" WHERE "easy-and-tasty_event"."type" = 'view' AND "easy-and-tasty_event"."entity_type" = 'recipe' AND "easy-and-tasty_event"."entity_id" IS NOT NULL
      AND "easy-and-tasty_event"."created_at" >= now() - interval '90 days'
  )
  SELECT recipe_id, other_recipe_id, CAST(COUNT(DISTINCT viewer) AS int) AS viewers
  FROM (
    SELECT r.recipe_id, v.recipe_id AS other_recipe_id, COALESCE(v.user_id, v.visitor_hash) AS viewer
    FROM recent r JOIN viewer v ON v.visitor_hash = r.visitor_hash AND v.recipe_id <> r.recipe_id
    UNION ALL
    SELECT r.recipe_id, v.recipe_id, COALESCE(v.user_id, v.visitor_hash)
    FROM recent r JOIN viewer v ON v.user_id = r.user_id AND v.recipe_id <> r.recipe_id
  ) pairs
  GROUP BY recipe_id, other_recipe_id
);--> statement-breakpoint
CREATE MATERIALIZED VIEW "public"."easy-and-tasty_recipe_view_stats" AS (
  SELECT "easy-and-tasty_event"."entity_id" AS recipe_id,
    CAST(COUNT(*) AS int) AS views,
    CAST(COUNT(*) FILTER (WHERE "easy-and-tasty_event"."created_at" >= now() - interval '7 days') AS int) AS recent_views
  FROM "easy-and-tasty_event" WHERE "easy-and-tasty_event"."type" = 'view' AND "easy-and-tasty_event"."entity_type" = 'recipe' AND "easy-and-tasty_event"."entity_id" IS NOT NULL
  GROUP BY "easy-and-tasty_event"."entity_id"
);