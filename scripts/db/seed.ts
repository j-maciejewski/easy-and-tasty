import { hash } from "bcryptjs";
import { MORE_ARTICLES, PAGES } from "drizzle/seed/articles";
import {
  ARTICLES,
  CATEGORIES,
  CUISINES,
  RECIPE_CATEGORIES,
  RECIPE_CUISINES,
  RECIPES,
  USERS,
} from "drizzle/seed/data";
import { spreadDates } from "drizzle/seed/dates";
import { DIETS_BY_SLUG } from "drizzle/seed/diets";
import { seedImage } from "drizzle/seed/images";
import { MENUS } from "drizzle/seed/menus";
import { MORE_RECIPES } from "drizzle/seed/recipes";
import { HOME_SECTIONS, NAVIGATION } from "drizzle/seed/site";
import { getTableName, sql } from "drizzle-orm";

import {
  articles,
  categories,
  config,
  cuisines,
  emailLog,
  menu_recipes,
  menus,
  recipe_categories,
  recipe_cuisines,
  recipe_ingredients,
  recipes,
  users,
} from "@/server/db/schema";
import { matchRecipeIngredients } from "@/utils/matchRecipeIngredients";

import { connectLocal } from "./local";

const idBySlug = (rows: { id: number; slug: string }[], slug: string) => {
  const row = rows.find((candidate) => candidate.slug === slug);
  if (!row) throw new Error(`No seeded row with the slug "${slug}"`);
  return row.id;
};

const moreRecipes = MORE_RECIPES.map(
  ({ cuisines: cuisineSlugs, categories: categorySlugs, ...recipe }, i) => ({
    recipe: {
      ...recipe,
      id: RECIPES.length + i + 1,
      image: seedImage(`recipes/${recipe.slug}.webp`),
    },
    cuisineIds: cuisineSlugs.map((slug) => idBySlug(CUISINES, slug)),
    categoryIds: categorySlugs.map((slug) => idBySlug(CATEGORIES, slug)),
  }),
);

const allRecipes = [...RECIPES, ...moreRecipes.map(({ recipe }) => recipe)];

// A believable publishing history: one or two recipes on a day, never on a day an article went out
const recipeDates = spreadDates(
  RECIPES.length + moreRecipes.length,
  new Date("2024-05-01T00:00:00Z"),
  new Date("2026-12-20T23:59:59Z"),
  [...PAGES, ...ARTICLES, ...MORE_ARTICLES].map(({ publishedAt }) =>
    publishedAt.toISOString().slice(0, 10),
  ),
);

export const seed = async () => {
  const { conn, db } = connectLocal();
  const now = new Date();

  try {
    await db.transaction(async (tx) => {
      await tx
        .insert(users)
        .values(
          await Promise.all(
            USERS.map(async (user) => ({
              ...user,
              password: await hash(user.password, 10),
              emailVerified: now,
            })),
          ),
        )
        .onConflictDoNothing();

      await tx
        .insert(cuisines)
        .values(CUISINES.map((cuisine) => ({ ...cuisine, publishedAt: now })))
        .onConflictDoNothing();
      await tx
        .insert(categories)
        .values(
          CATEGORIES.map((category) => ({ ...category, publishedAt: now })),
        )
        .onConflictDoNothing();
      await tx
        .insert(recipes)
        .values(
          [
            ...RECIPES.map(({ cuisines: _, categories: __, ...recipe }) => ({
              ...recipe,
              difficulty: recipe.difficulty as "easy" | "medium" | "hard",
              budget: recipe.budget as "cheap" | "medium" | "pricey",
            })),
            ...moreRecipes.map(({ recipe }) => recipe),
          ].map((recipe, i) => ({
            ...recipe,
            diets: DIETS_BY_SLUG[recipe.slug] ?? [],
            createdAt: recipeDates[i],
            publishedAt: recipeDates[i],
          })),
        )
        .onConflictDoNothing();
      await tx
        .insert(recipe_cuisines)
        .values([
          ...RECIPE_CUISINES,
          ...moreRecipes
            .flatMap(({ recipe, cuisineIds }) =>
              cuisineIds.map((cuisineId) => ({
                recipeId: recipe.id,
                cuisineId,
              })),
            )
            .map((row, i) => ({ id: RECIPE_CUISINES.length + i + 1, ...row })),
        ])
        .onConflictDoNothing();
      await tx
        .insert(recipe_categories)
        .values([
          ...RECIPE_CATEGORIES,
          ...moreRecipes
            .flatMap(({ recipe, categoryIds }) =>
              categoryIds.map((categoryId) => ({
                recipeId: recipe.id,
                categoryId,
              })),
            )
            .map((row, i) => ({
              id: RECIPE_CATEGORIES.length + i + 1,
              ...row,
            })),
        ])
        .onConflictDoNothing();
      await tx
        .insert(recipe_ingredients)
        .values(
          [...RECIPES, ...moreRecipes.map(({ recipe }) => recipe)].flatMap(
            (recipe) =>
              matchRecipeIngredients(recipe).map((ingredient) => ({
                recipeId: recipe.id,
                ...ingredient,
              })),
          ),
        )
        .onConflictDoNothing();
      await tx
        .insert(articles)
        .values([...PAGES, ...ARTICLES, ...MORE_ARTICLES])
        .onConflictDoNothing();
      const newMenus = await tx
        .insert(menus)
        .values(
          MENUS.map(({ recipes: _, cover, ...menu }) => ({
            ...menu,
            image: allRecipes.find(({ slug }) => slug === cover)!.image,
            publishedAt: now,
          })),
        )
        .onConflictDoNothing()
        .returning({ id: menus.id, slug: menus.slug });
      // Only new menus get their recipes, so ones edited since stay as they are
      const menuRecipes = newMenus.flatMap(({ id, slug }) =>
        MENUS.find((menu) => menu.slug === slug)!.recipes.map(
          ([recipe, course], position) => ({
            menuId: id,
            recipeId: idBySlug(allRecipes, recipe),
            course,
            position,
          }),
        ),
      );
      if (menuRecipes.length) await tx.insert(menu_recipes).values(menuRecipes);
      await tx
        .insert(config)
        .values([
          { configType: "header_navigation", data: NAVIGATION },
          { configType: "home_page", data: HOME_SECTIONS },
        ])
        .onConflictDoNothing();
      await tx
        .insert(emailLog)
        .values([
          {
            id: 1,
            type: "verification",
            recipient: "seed.reader@mail.com",
            subject: "Confirm your email",
            status: "sent",
          },
          {
            id: 2,
            type: "password-reset",
            recipient: "seed.reader@mail.com",
            subject: "Reset your password",
            status: "failed",
            error: "550 <seed.reader@mail.com>: mailbox unavailable",
          },
          {
            id: 3,
            type: "account-exists",
            recipient: "seed.other@mail.com",
            subject: "You already have an account",
            status: "skipped",
          },
        ])
        .onConflictDoNothing();

      // Explicit ids leave the serial sequences behind, so the next insert would collide
      for (const table of [
        cuisines,
        categories,
        recipes,
        recipe_cuisines,
        recipe_categories,
        articles,
        emailLog,
      ]) {
        await tx.execute(
          sql`select setval(pg_get_serial_sequence(${`"${getTableName(table)}"`}, 'id'), coalesce(max(id), 1)) from ${table}`,
        );
      }
    });
  } finally {
    await conn.end();
  }

  console.log(
    `Seeded ${USERS.length} users, ${RECIPES.length + MORE_RECIPES.length} recipes, ${ARTICLES.length + MORE_ARTICLES.length} articles, ${PAGES.length} pages, ${MENUS.length} menus`,
  );
  console.log(
    `Log in as ${USERS[0]?.email} / ${USERS[0]?.password} (owner) to use the dashboard`,
  );
};

if (import.meta.main) await seed();
