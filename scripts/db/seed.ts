import { hash } from "bcryptjs";
import {
  ARTICLES,
  CATEGORIES,
  CUISINES,
  RECIPE_CATEGORIES,
  RECIPE_CUISINES,
  RECIPES,
  USERS,
} from "drizzle/seed/data";
import { getTableName, sql } from "drizzle-orm";

import {
  articles,
  categories,
  cuisines,
  emailLog,
  recipe_categories,
  recipe_cuisines,
  recipes,
  users,
} from "@/server/db/schema";

import { connectLocal } from "./local";

export const seed = async () => {
  const { conn, db } = connectLocal();
  const now = new Date();

  try {
    await db.transaction(async (tx) => {
      await tx
        .insert(users)
        .values(
          await Promise.all(
            USERS.map(async (user, index) => ({
              ...user,
              password: await hash(user.password, 10),
              emailVerified: now,
              role: index === 0 ? ("editor" as const) : ("viewer" as const),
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
          RECIPES.map(({ cuisines: _, categories: __, ...recipe }) => ({
            ...recipe,
            difficulty: recipe.difficulty as "easy" | "medium" | "hard",
            publishedAt: now,
          })),
        )
        .onConflictDoNothing();
      await tx
        .insert(recipe_cuisines)
        .values(RECIPE_CUISINES)
        .onConflictDoNothing();
      await tx
        .insert(recipe_categories)
        .values(RECIPE_CATEGORIES)
        .onConflictDoNothing();
      await tx.insert(articles).values(ARTICLES).onConflictDoNothing();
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
    `Seeded ${USERS.length} users, ${RECIPES.length} recipes, ${ARTICLES.length} articles`,
  );
  console.log(
    `Log in as ${USERS[0]?.email} / ${USERS[0]?.password} (editor) to use the dashboard`,
  );
};

if (import.meta.main) await seed();
