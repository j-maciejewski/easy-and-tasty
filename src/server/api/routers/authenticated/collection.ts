import { TRPCError } from "@trpc/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { COLLECTION_NAME_MAX } from "@/constants/site";
import { enforceRateLimit, engagementLimits } from "@/server/api/engagement";
import {
  type Database,
  idInput,
  type Transaction,
  withUniqueConflict,
} from "@/server/api/helpers";
import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  collection_bookmarks,
  collections,
  recipe_bookmarks,
  users,
} from "@/server/db/schema";

const MAX_COLLECTIONS = 50;

const nameInput = z.string().trim().min(1).max(COLLECTION_NAME_MAX);

const ownCollection = (id: number, userId: string) =>
  and(eq(collections.id, id), eq(collections.userId, userId));

const assertFound = (rows: unknown[]) => {
  if (!rows.length) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Collection not found",
    });
  }
};

/** The reader's own bookmark of the recipe; only saved recipes can be in a collection. */
const getBookmarkId = async (
  db: Database | Transaction,
  recipeId: number,
  userId: string,
) => {
  const [bookmark] = await db
    .select({ id: recipe_bookmarks.id })
    .from(recipe_bookmarks)
    .where(
      and(
        eq(recipe_bookmarks.recipeId, recipeId),
        eq(recipe_bookmarks.userId, userId),
      ),
    );

  if (!bookmark) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Save the recipe before adding it to a collection",
    });
  }

  return bookmark.id;
};

export const authenticatedCollectionRouter = createTRPCRouter({
  list: authenticatedProcedure.query(({ ctx }) =>
    ctx.db
      .select({
        id: collections.id,
        name: collections.name,
        recipeIds: sql<
          number[]
        >`COALESCE(json_agg(${recipe_bookmarks.recipeId}) FILTER (WHERE ${recipe_bookmarks.recipeId} IS NOT NULL), '[]')`,
      })
      .from(collections)
      .leftJoin(
        collection_bookmarks,
        eq(collection_bookmarks.collectionId, collections.id),
      )
      .leftJoin(
        recipe_bookmarks,
        eq(recipe_bookmarks.id, collection_bookmarks.bookmarkId),
      )
      .where(eq(collections.userId, ctx.user.id))
      .groupBy(collections.id)
      .orderBy(sql`lower(${collections.name})`),
  ),

  /** Creates a collection, with a saved recipe in it when `recipeId` is given. */
  create: authenticatedProcedure
    .input(z.object({ name: nameInput, recipeId: idInput.optional() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      await enforceRateLimit(engagementLimits.toggles, userId);

      return ctx.db.transaction(async (tx) => {
        // Serializes one reader's creates, so parallel ones can't pass the cap
        await tx
          .select({ id: users.id })
          .from(users)
          .where(eq(users.id, userId))
          .for("no key update");
        const count = await tx.$count(
          collections,
          eq(collections.userId, userId),
        );
        if (count >= MAX_COLLECTIONS) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `You can have up to ${MAX_COLLECTIONS} collections.`,
          });
        }

        const [created] = await withUniqueConflict(() =>
          tx
            .insert(collections)
            .values({ name: input.name, userId })
            .returning({ id: collections.id }),
        );
        const { id } = created!;

        if (input.recipeId) {
          await tx.insert(collection_bookmarks).values({
            collectionId: id,
            bookmarkId: await getBookmarkId(tx, input.recipeId, userId),
          });
        }

        return id;
      });
    }),

  rename: authenticatedProcedure
    .input(z.object({ id: idInput, name: nameInput }))
    .mutation(async ({ ctx, input }) => {
      await enforceRateLimit(engagementLimits.toggles, ctx.user.id);
      assertFound(
        await withUniqueConflict(() =>
          ctx.db
            .update(collections)
            .set({ name: input.name })
            .where(ownCollection(input.id, ctx.user.id))
            .returning({ id: collections.id }),
        ),
      );
    }),

  delete: authenticatedProcedure
    .input(idInput)
    .mutation(async ({ ctx, input: id }) => {
      await enforceRateLimit(engagementLimits.toggles, ctx.user.id);
      assertFound(
        await ctx.db
          .delete(collections)
          .where(ownCollection(id, ctx.user.id))
          .returning({ id: collections.id }),
      );
    }),

  setRecipe: authenticatedProcedure
    .input(
      z.object({
        collectionId: idInput,
        recipeId: idInput,
        included: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input: { collectionId, recipeId, included } }) => {
      const userId = ctx.user.id;
      await enforceRateLimit(engagementLimits.toggles, userId);
      assertFound(
        await ctx.db
          .select({ id: collections.id })
          .from(collections)
          .where(ownCollection(collectionId, userId)),
      );
      const bookmarkId = await getBookmarkId(ctx.db, recipeId, userId);

      if (included) {
        await ctx.db
          .insert(collection_bookmarks)
          .values({ collectionId, bookmarkId })
          .onConflictDoNothing();
      } else {
        await ctx.db
          .delete(collection_bookmarks)
          .where(
            and(
              eq(collection_bookmarks.collectionId, collectionId),
              eq(collection_bookmarks.bookmarkId, bookmarkId),
            ),
          );
      }
    }),
});
