import { and, eq, exists, gte, isNotNull, notExists, sql } from "drizzle-orm";
import { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { z } from "zod";

import {
  EVENT_DEDUPE_WINDOW_MINUTES,
  getReferrerHost,
  getVisitorHash,
  isBot,
} from "@/server/analytics";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import {
  articles,
  type EventMeta,
  eventEntityTypeEnum,
  events,
  eventTypeEnum,
  recipes,
  users,
} from "@/server/db/schema";

const EVENTS_PER_VISITOR_PER_MINUTE = 30;

const entitySchema = z.object({
  entityType: z.enum(["recipe", "article"]),
  entityId: z.number().int().positive(),
});

const utmValue = z.string().trim().max(128).optional();

const trackEventSchema = z.discriminatedUnion("type", [
  entitySchema.extend({
    type: z.literal("view"),
    referrer: z.string().max(2048).optional(),
    utmSource: utmValue,
    utmMedium: utmValue,
    utmCampaign: utmValue,
  }),
  entitySchema.extend({ type: z.enum(["engaged", "print", "copy"]) }),
  entitySchema.extend({
    type: z.literal("share"),
    channel: z.enum(["copy_link", "facebook", "twitter"]),
  }),
  z.object({
    type: z.literal("search"),
    term: z
      .string()
      .trim()
      .toLowerCase()
      .transform((term) => term.replace(/\s+/g, " "))
      .pipe(z.string().min(3).max(100)),
    resultCount: z.number().int().min(0),
  }),
]);

export const publicEventRouter = createTRPCRouter({
  track: publicProcedure
    .input(trackEventSchema)
    .mutation(async ({ ctx, input }) => {
      if (isBot(ctx.headers.get("user-agent"))) return;

      const entity =
        input.type === "search"
          ? null
          : { entityType: input.entityType, entityId: input.entityId };

      // Only the user id is needed, so decode the JWT directly: the jwt
      // callback behind getServerSession re-reads the role from the DB.
      // getToken only reads the session cookie, so the URL is irrelevant.
      const token = await getToken({
        req: new NextRequest("http://localhost", { headers: ctx.headers }),
      });
      const userId = token?.sub ?? null;
      const visitorHash = getVisitorHash(ctx.headers);

      let source: string | null = null;
      let meta: EventMeta | null = null;

      if (input.type === "view") {
        source = input.utmSource || getReferrerHost(input.referrer);
        meta =
          input.utmMedium || input.utmCampaign
            ? { utmMedium: input.utmMedium, utmCampaign: input.utmCampaign }
            : null;
      } else if (input.type === "share") {
        meta = { channel: input.channel };
      } else if (input.type === "search") {
        meta = { term: input.term, resultCount: input.resultCount };
      }

      const dedupeSince = new Date(
        Date.now() - EVENT_DEDUPE_WINDOW_MINUTES * 60 * 1000,
      );

      // Only the meta keys that identify an event take part in deduping, so
      // a repeated search with a different result count is still a repeat
      const dedupeMeta =
        input.type === "share"
          ? sql`${events.meta}->>'channel' = ${input.channel}`
          : input.type === "search"
            ? sql`${events.meta}->>'term' = ${input.term}`
            : undefined;

      const recentEvent = ctx.db
        .select({ id: events.id })
        .from(events)
        .where(
          and(
            eq(events.type, input.type),
            sql`${events.entityType} IS NOT DISTINCT FROM ${entity?.entityType ?? null}`,
            sql`${events.entityId} IS NOT DISTINCT FROM ${entity?.entityId ?? null}`,
            userId
              ? eq(events.userId, userId)
              : eq(events.visitorHash, visitorHash),
            gte(events.createdAt, dedupeSince),
            dedupeMeta,
          ),
        );

      // OFFSET finds the Nth recent row via the (visitor_hash, created_at) index
      // without counting the rest.
      const overRateLimit = ctx.db
        .select({ id: events.id })
        .from(events)
        .where(
          and(
            eq(events.visitorHash, visitorHash),
            gte(events.createdAt, new Date(Date.now() - 60 * 1000)),
          ),
        )
        .offset(EVENTS_PER_VISITOR_PER_MINUTE - 1)
        .limit(1);

      const table = entity?.entityType === "article" ? articles : recipes;
      const isPublished = entity
        ? exists(
            ctx.db
              .select({ id: table.id })
              .from(table)
              .where(
                and(
                  eq(table.id, entity.entityId),
                  isNotNull(table.publishedAt),
                ),
              ),
          )
        : undefined;

      // Single round trip: the published check and dedupe run inside the
      // INSERT. Params are cast because INSERT ... SELECT doesn't infer
      // their types from the target columns. The user id goes through a
      // lookup because getToken skips the jwt callback, so a deleted user's
      // cookie still carries their id and would violate the foreign key.
      await ctx.db.execute(sql`
        INSERT INTO ${events} (
          ${sql.identifier(events.type.name)},
          ${sql.identifier(events.entityType.name)},
          ${sql.identifier(events.entityId.name)},
          ${sql.identifier(events.userId.name)},
          ${sql.identifier(events.visitorHash.name)},
          ${sql.identifier(events.source.name)},
          ${sql.identifier(events.meta.name)}
        )
        SELECT
          ${input.type}::${sql.identifier(eventTypeEnum.enumName)},
          ${entity?.entityType ?? null}::${sql.identifier(eventEntityTypeEnum.enumName)},
          ${entity?.entityId ?? null}::integer,
          (SELECT ${users.id} FROM ${users} WHERE ${users.id} = ${userId}::text),
          ${visitorHash}::varchar,
          ${source}::varchar,
          ${meta === null ? null : JSON.stringify(meta)}::jsonb
        WHERE ${and(isPublished, notExists(recentEvent), notExists(overRateLimit))}
      `);
    }),
});
