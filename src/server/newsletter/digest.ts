import "server-only";

import {
  and,
  asc,
  eq,
  isNotNull,
  isNull,
  or,
  type SQL,
  sql,
} from "drizzle-orm";

import { Path } from "@/config/paths";
import { APP_NAME } from "@/consts";
import { env } from "@/env";
import { renderBroadcast, renderSubscriberEmail } from "@/lib/newsletterEmail";
import { ts } from "@/server/api/helpers";
import { sendEmail } from "@/server/auth/email";
import {
  DISPLAY,
  emailColors,
  escapeHtml,
  renderButton,
} from "@/server/auth/emailTemplates";
import { db } from "@/server/db";
import {
  config,
  configTypeEnum,
  type emailTypeEnum,
  users,
} from "@/server/db/schema";

import {
  DIGEST_MIN_INTERVAL_MS,
  DIGEST_WINDOW_MS,
  type DigestDecision,
  hasTimeToSend,
  isResumable,
  keysetPages,
  SEND_MAX_DURATION_S,
  type SendProgress,
  shouldSendDigest,
} from "./schedule";
import { createUnsubscribeToken } from "./token";

// Refuses a second broadcast with the same subject, e.g. a double submit or a retried request.
const BROADCAST_DEDUPE_MS = 10 * 60 * 1000;

const UNSUBSCRIBE_PATH = "/api/newsletter/unsubscribe";

type ConfigType = (typeof configTypeEnum.enumValues)[number];
/** `finished` is false when time ran out: the next run continues with the remaining subscribers. */
type SendResult = { recipients: number; finished: boolean };
type Rendered = { subject: string; text: string; html: string };
type SendState = { recipients: number; progress?: SendProgress };
type LastDigest = SendState & { lastSentAt: string };
type LastBroadcast = SendState & { subject: string; sentAt: string };

const preferences = sql`coalesce(${users.preferences}, '{}')::jsonb`;

/** SQL value for users.preferences with the digest opt-in turned on or off */
export const digestPreference = (subscribed: boolean) =>
  subscribed
    ? sql`jsonb_set(${preferences}, '{digest}', 'true')::text`
    : sql`(${preferences} - 'digest')::text`;

export const isSubscribed: SQL = sql`(${preferences} ->> 'digest') = 'true'`;

// Google sign-ups have no password and a null `emailVerified` (next-auth never sets it), but Google
// has verified their address.
const isRecipient = and(
  or(isNotNull(users.emailVerified), isNull(users.password)),
  isSubscribed,
);

const countSubscribers = () => db.$count(users, isRecipient);

const getConfig = async <T>(configType: ConfigType) => {
  const row = await db.query.config.findFirst({
    where: eq(config.configType, configType),
  });
  return (row?.data as T | undefined) ?? null;
};

/**
 * Records the send before it starts, unless `canReplace` rejects the stored row, so concurrent
 * requests (cron retries, a double-clicked button) can't both send. Then sends sequentially, moving
 * the stored progress past each subscriber before emailing them: with `resume`, a send that was cut
 * off or ran out of time continues after the last one, so nobody is emailed twice. Finally stores the
 * recipient count, or puts the previous row back if nothing went out (e.g. SMTP down).
 *
 * shortcut: emails go out one by one over SMTP (~1s each), so a run reaches about 50 subscribers and
 * the Thursday crons about 100; use a queue or the email provider's batch API before the list nears that.
 */
const claimAndSend = async <T extends SendState>({
  configType,
  emailType,
  data,
  previous,
  resume,
  canReplace,
  render,
  now,
}: {
  configType: ConfigType;
  emailType: (typeof emailTypeEnum.enumValues)[number];
  data: T;
  previous: T | null;
  resume: boolean;
  canReplace: SQL;
  render: (unsubscribeUrl: string) => Rendered;
  now: number;
}): Promise<SendResult | null> => {
  const resumed = resume ? previous : null;
  const after = resumed?.progress?.after ?? null;
  let state: T = {
    ...(resumed ?? data),
    progress: { at: new Date(now).toISOString(), after },
  };

  // Every write requires the row to be as this run last saw it, so a run that was taken over stops.
  const isStored = (value: T) =>
    sql`${config.data}::jsonb = ${JSON.stringify(value)}::jsonb`;
  const ownRow = () => and(eq(config.configType, configType), isStored(state));
  const save = async (next: T) => {
    const saved = await db
      .update(config)
      .set({ data: next })
      .where(ownRow())
      .returning({ configType: config.configType });
    state = next;
    return saved.length > 0;
  };

  const claimed = await db
    .insert(config)
    .values({ configType, data: state })
    .onConflictDoUpdate({
      target: config.configType,
      set: { data: sql`excluded.data` },
      setWhere: resumed ? isStored(resumed) : canReplace,
    })
    .returning({ configType: config.configType });
  if (!claimed.length) return null;

  const subscribers = keysetPages(
    (cursor, limit) =>
      db
        .select({
          id: users.id,
          email: users.email,
          createdAt: sql<string>`${users.createdAt}::text`,
        })
        .from(users)
        .where(
          and(
            isRecipient,
            cursor
              ? sql`(${users.createdAt}, ${users.id}) > (${cursor.createdAt}::timestamptz, ${cursor.id})`
              : undefined,
          ),
        )
        .orderBy(asc(users.createdAt), asc(users.id))
        .limit(limit),
    after,
  );

  let recipients = state.recipients;
  let finished = true;
  let remaining = false;
  for await (const { id, email, createdAt } of subscribers) {
    remaining = true;
    if (!hasTimeToSend(now)) {
      finished = false;
      break;
    }

    const progress = { at: new Date().toISOString(), after: { createdAt, id } };
    if (!(await save({ ...state, recipients, progress }))) {
      return { recipients, finished };
    }

    const unsubscribeUrl = `${env.APP_URL}${UNSUBSCRIBE_PATH}?token=${createUnsubscribeToken(id, now)}`;
    try {
      await sendEmail({
        type: emailType,
        to: email,
        ...render(unsubscribeUrl),
        headers: {
          "List-Unsubscribe": `<${unsubscribeUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      });
      recipients++;
    } catch (error) {
      console.error(`[newsletter] failed to send ${configType}`, error);
    }
  }

  const sentAny = recipients > (resumed?.recipients ?? 0);
  if (sentAny || (resumed && !remaining)) {
    await save({
      ...state,
      recipients,
      progress: finished ? undefined : state.progress,
    });
  } else if (previous) {
    await save(previous);
  } else {
    await db.delete(config).where(ownRow());
  }

  return { recipients, finished };
};

// Spelled out rather than inferred from @/lib/data, which would make the tRPC router types circular.
type DigestRecipe = {
  title: string;
  slug: string;
  description: string;
  image: string;
};

// Rounded to the hour so the cron, the dashboard preview and "Send digest now" share a cache entry.
const getDigestRecipes = async (now: number): Promise<DigestRecipe[]> => {
  // Imported lazily: @/lib/data -> @/trpc/server -> the tRPC root, which imports this module.
  const { getRecipesPublishedSince } = await import("@/lib/data");
  const since = new Date(now - DIGEST_WINDOW_MS);
  since.setUTCMinutes(0, 0, 0);
  return getRecipesPublishedSince(since.toISOString());
};

const renderDigest = (
  recipes: DigestRecipe[],
  unsubscribeUrl: string,
): Rendered => {
  const recipeUrl = (slug: string) => `${env.APP_URL}/recipe/${slug}`;

  const text = [
    `${recipes.length === 1 ? "A new recipe" : `${recipes.length} new recipes`} this week:`,
    ...recipes.map(({ title, slug }) => `- ${title}: ${recipeUrl(slug)}`),
    `Unsubscribe: ${unsubscribeUrl}`,
  ].join("\n\n");

  const items = recipes
    .map(({ title, slug, description, image }) => {
      const url = escapeHtml(recipeUrl(slug));
      return `
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 28px;">
                ${image.startsWith("https://") ? `<tr><td><a href="${url}"><img src="${escapeHtml(image)}" alt="" width="494" style="display: block; width: 100%; height: auto; border-radius: 12px;"></a></td></tr>` : ""}
                <tr><td style="padding-top: 14px;">
                  <a href="${url}" style="font-family: ${DISPLAY}; font-size: 20px; font-weight: 700; line-height: 1.3; color: ${emailColors.ink}; text-decoration: none;">${escapeHtml(title)}</a>
                  <p style="margin: 6px 0 10px; color: ${emailColors.muted};">${escapeHtml(description)}</p>
                  <a href="${url}" style="font-weight: 600; color: ${emailColors.primary}; text-decoration: none;">Cook this &rarr;</a>
                </td></tr>
              </table>`;
    })
    .join("");

  const intro =
    recipes.length === 1
      ? "A fresh recipe landed in the kitchen this week."
      : `${recipes.length} fresh recipes landed in the kitchen this week.`;

  return {
    subject: `New on ${APP_NAME} this week`,
    text,
    html: renderSubscriberEmail(
      `<h1 style="margin: 0 0 6px; font-family: ${DISPLAY}; font-size: 26px; line-height: 1.2; color: ${emailColors.ink};">New this week</h1>
              <p style="margin: 0 0 28px; color: ${emailColors.muted};">${intro}</p>${items}
              <p style="margin: 0; text-align: center;">${renderButton("Browse all recipes", `${env.APP_URL}${Path.ALL_RECIPES}`)}</p>`,
      unsubscribeUrl,
    ),
  };
};

export const getDigestStatus = async (now = Date.now()) => {
  const [recipes, lastDigest, subscribers] = await Promise.all([
    getDigestRecipes(now),
    getConfig<LastDigest>("newsletter"),
    countSubscribers(),
  ]);

  return {
    subscribers,
    lastSentAt: lastDigest ? new Date(lastDigest.lastSentAt) : null,
    recipients: lastDigest?.recipients ?? 0,
    recipeCount: recipes.length,
    preview: recipes.length
      ? renderDigest(recipes, `${env.APP_URL}${UNSUBSCRIBE_PATH}?token=preview`)
          .html
      : null,
  };
};

export type DigestResult = DigestDecision | ({ send: true } & SendResult);

/** Sends the weekly digest, or the rest of one that was cut off, unless one went out in the past 6 days */
export const sendDigest = async (now = Date.now()): Promise<DigestResult> => {
  const [recipes, previous, subscriberCount] = await Promise.all([
    getDigestRecipes(now),
    getConfig<LastDigest>("newsletter"),
    countSubscribers(),
  ]);

  const resume =
    previous !== null &&
    isResumable(previous.lastSentAt, previous.progress, now);

  const decision = shouldSendDigest({
    lastSentAt: previous && !resume ? new Date(previous.lastSentAt) : null,
    recipeCount: recipes.length,
    subscriberCount,
    now,
  });
  if (!decision.send) return decision;

  const result = await claimAndSend({
    configType: "newsletter",
    emailType: "newsletter",
    data: { lastSentAt: new Date(now).toISOString(), recipients: 0 },
    previous,
    resume,
    canReplace: sql`(${config.data} ->> 'lastSentAt')::timestamptz < ${ts(new Date(now - DIGEST_MIN_INTERVAL_MS))}`,
    render: (unsubscribeUrl) => renderDigest(recipes, unsubscribeUrl),
    now,
  });

  return result
    ? { send: true, ...result }
    : { send: false, reason: "recently-sent" };
};

/**
 * Sends a one-off email to every subscriber, or to the rest of them if a send with the same subject
 * was cut off. Null if that subject went out in the last 10 minutes or another send is still running.
 */
export const sendBroadcast = async (
  email: { subject: string; body: string },
  now = Date.now(),
) => {
  const previous = await getConfig<LastBroadcast>("newsletter_broadcast");

  return claimAndSend<LastBroadcast>({
    configType: "newsletter_broadcast",
    emailType: "broadcast",
    data: {
      subject: email.subject,
      sentAt: new Date(now).toISOString(),
      recipients: 0,
    },
    previous,
    // shortcut: only the last broadcast is stored, so a cut-off one can't be finished once another
    // subject went out; keep a row per broadcast if that ever matters.
    resume:
      previous?.subject === email.subject &&
      isResumable(previous.sentAt, previous.progress, now),
    canReplace: sql`((${config.data} ->> 'subject') IS DISTINCT FROM ${email.subject} OR (${config.data} ->> 'sentAt')::timestamptz < ${ts(new Date(now - BROADCAST_DEDUPE_MS))})
      AND coalesce((${config.data} #>> '{progress,at}')::timestamptz < ${ts(new Date(now - SEND_MAX_DURATION_S * 1000))}, true)`,
    render: (unsubscribeUrl) => renderBroadcast(email, unsubscribeUrl),
    now,
  });
};
