import { type SQL, sql } from "drizzle-orm";
import {
  boolean,
  customType,
  foreignKey,
  index,
  integer,
  json,
  jsonb,
  pgEnum,
  pgMaterializedView,
  pgTableCreator,
  primaryKey,
  serial,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

import { type AvatarEmoji, randomAvatar } from "@/constants/avatars";
import { COURSES } from "@/constants/courses";
import { DIETS } from "@/constants/diets";
import { EMAIL_STATUSES, EMAIL_TYPES } from "@/constants/emails";
import { BUDGETS, DIFFICULTIES } from "@/constants/recipeEnums";
import { REPORT_REASONS } from "@/constants/reports";

export const createTable = pgTableCreator((name) => `easy-and-tasty_${name}`);

export const roleEnum = pgEnum("role", ["viewer", "editor", "admin", "owner"]);

export const users = createTable(
  "user",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: text("name"),
    email: varchar("email", { length: 256 }).notNull(),
    emailVerified: timestamp("emailVerified", { mode: "date" }),
    password: varchar("password", { length: 256 }),
    // Sessions issued before this are rejected
    passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
    role: roleEnum("role").default("viewer").notNull(),
    preferences: varchar("preferences", { length: 512 }),
    // One of AVATAR_EMOJIS
    avatar: varchar("avatar", { length: 16 })
      .$type<AvatarEmoji>()
      .$defaultFn(randomAvatar),
  },
  (table) => [
    // Emails are compared case-insensitively, so uniqueness must be too
    uniqueIndex("user_email_lower_idx").on(sql`lower(${table.email})`),
    uniqueIndex("user_single_owner_idx")
      .on(table.role)
      .where(sql`${table.role} = 'owner'`),
  ],
);

export const difficultyEnum = pgEnum("difficulty", DIFFICULTIES);
export const dietEnum = pgEnum("diet", DIETS);
export const budgetEnum = pgEnum("budget", BUDGETS);

const tsvector = customType<{ data: string }>({
  dataType: () => "tsvector",
});

export const recipes = createTable(
  "recipe",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 256 }).notNull().unique(),
    description: varchar("description", { length: 1024 }).notNull(),
    difficulty: difficultyEnum("difficulty").notNull(),
    diets: dietEnum("diets").array().default([]).notNull(),
    budget: budgetEnum("budget"),
    image: varchar("image", { length: 1024 }).notNull(),
    content: varchar("content", { length: 8192 }).notNull(),
    servings: integer("servings").notNull(),
    slug: varchar("slug", { length: 256 }).notNull().unique(),
    time: integer("time").notNull(), // in minutes
    prepTime: integer("prep_time"), // in minutes
    cookTime: integer("cook_time"), // in minutes
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
    publishedAt: timestamp("publishedAt", { withTimezone: true }),
    // Kept in sync by Postgres. The weights rank a title hit above a
    // description hit above a match buried in the method. Migration 0018 also
    // sets STORAGE MAIN (drizzle can't express it): out-of-line TOAST vectors
    // made every match a TOAST lookup and hid that cost from the planner.
    searchVector: tsvector("search_vector").generatedAlwaysAs(
      (): SQL =>
        sql`setweight(to_tsvector('english', ${recipes.title}), 'A') || setweight(to_tsvector('english', ${recipes.description}), 'B') || setweight(to_tsvector('english', ${recipes.content}), 'C')`,
    ),
  },
  (recipe) => [
    index("recipe_published_created_at_id_idx")
      .on(recipe.createdAt.desc().nullsFirst(), recipe.id.desc().nullsFirst())
      .where(sql`"publishedAt" IS NOT NULL`),
    index("recipe_search_vector_idx").using("gin", recipe.searchVector),
  ],
);

export const recipe_ratings = createTable(
  "recipe_rating",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    recipeId: integer("recipe_id").notNull(),
    score: smallint("score").notNull(),
  },
  (rating) => [
    foreignKey({
      name: "recipe_rating_recipe_id_fk",
      columns: [rating.recipeId],
      foreignColumns: [recipes.id],
    }),
    uniqueIndex("recipe_rating_user_recipe_idx").on(
      rating.userId,
      rating.recipeId,
    ),
    index("recipe_rating_recipe_idx").on(rating.recipeId),
  ],
);

export const comments = createTable(
  "comment",
  {
    id: serial("id").primaryKey(),
    text: varchar("text", { length: 256 }).notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    recipeId: integer("recipe_id")
      .notNull()
      .references(() => recipes.id),
    // Set on replies: the top-level comment they belong to
    parentId: integer("parent_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
  },
  (comment) => [
    foreignKey({
      name: "comment_parent_id_fk",
      columns: [comment.parentId],
      foreignColumns: [comment.id],
    }).onDelete("cascade"),
    index("comment_parent_idx").on(comment.parentId, comment.createdAt),
    index("comment_recipe_idx").on(comment.recipeId, comment.createdAt),
    index("comment_user_idx").on(comment.userId),
    // Dashboard comment search uses ILIKE '%…%'
    index("comment_text_trgm_idx").using(
      "gin",
      comment.text.op("gin_trgm_ops"),
    ),
  ],
);

export const comment_likes = createTable(
  "comment_like",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    commentId: integer("comment_id").notNull(),
  },
  (like) => [
    foreignKey({
      name: "comment_like_comment_id_fk",
      columns: [like.commentId],
      foreignColumns: [comments.id],
    }).onDelete("cascade"),
    uniqueIndex("comment_like_user_comment_idx").on(
      like.userId,
      like.commentId,
    ),
    index("comment_like_comment_idx").on(like.commentId),
  ],
);

export const article_comments = createTable(
  "article_comment",
  {
    id: serial("id").primaryKey(),
    text: varchar("text", { length: 256 }).notNull(),
    userId: text("user_id").notNull(),
    articleId: integer("article_id").notNull(),
    parentId: integer("parent_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
  },
  (comment) => [
    foreignKey({
      name: "article_comment_parent_id_fk",
      columns: [comment.parentId],
      foreignColumns: [comment.id],
    }).onDelete("cascade"),
    index("article_comment_parent_idx").on(comment.parentId, comment.createdAt),
    foreignKey({
      name: "article_comment_user_id_fk",
      columns: [comment.userId],
      foreignColumns: [users.id],
    }),
    foreignKey({
      name: "article_comment_article_id_fk",
      columns: [comment.articleId],
      foreignColumns: [articles.id],
    }),
    index("article_comment_article_idx").on(
      comment.articleId,
      comment.createdAt,
    ),
    index("article_comment_user_idx").on(comment.userId),
    index("article_comment_text_trgm_idx").using(
      "gin",
      comment.text.op("gin_trgm_ops"),
    ),
  ],
);

export const article_comment_likes = createTable(
  "article_comment_like",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    articleCommentId: integer("article_comment_id").notNull(),
  },
  (like) => [
    foreignKey({
      name: "article_comment_like_user_id_fk",
      columns: [like.userId],
      foreignColumns: [users.id],
    }),
    foreignKey({
      name: "article_comment_like_article_comment_id_fk",
      columns: [like.articleCommentId],
      foreignColumns: [article_comments.id],
    }).onDelete("cascade"),
    uniqueIndex("article_comment_like_user_comment_idx").on(
      like.userId,
      like.articleCommentId,
    ),
    index("article_comment_like_comment_idx").on(like.articleCommentId),
  ],
);

export const recipe_bookmarks = createTable(
  "recipe_bookmark",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    recipeId: integer("recipe_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (bookmark) => [
    foreignKey({
      name: "recipe_bookmark_user_id_fk",
      columns: [bookmark.userId],
      foreignColumns: [users.id],
    }),
    foreignKey({
      name: "recipe_bookmark_recipe_id_fk",
      columns: [bookmark.recipeId],
      foreignColumns: [recipes.id],
    }),
    uniqueIndex("recipe_bookmark_user_recipe_idx").on(
      bookmark.userId,
      bookmark.recipeId,
    ),
    index("recipe_bookmark_recipe_idx").on(bookmark.recipeId),
  ],
);

export const collections = createTable(
  "collection",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 64 }).notNull(),
  },
  (collection) => [
    uniqueIndex("collection_user_name_lower_idx").on(
      collection.userId,
      sql`lower(${collection.name})`,
    ),
  ],
);

// Points at the bookmark, not the recipe, so un-saving a recipe or deleting it
// or its reader empties collections in the database, whichever code does it
export const collection_bookmarks = createTable(
  "collection_bookmark",
  {
    collectionId: integer("collection_id").notNull(),
    bookmarkId: integer("bookmark_id").notNull(),
  },
  (item) => [
    primaryKey({
      name: "collection_bookmark_pk",
      columns: [item.collectionId, item.bookmarkId],
    }),
    foreignKey({
      name: "collection_bookmark_collection_id_fk",
      columns: [item.collectionId],
      foreignColumns: [collections.id],
    }).onDelete("cascade"),
    foreignKey({
      name: "collection_bookmark_bookmark_id_fk",
      columns: [item.bookmarkId],
      foreignColumns: [recipe_bookmarks.id],
    }).onDelete("cascade"),
    index("collection_bookmark_bookmark_idx").on(item.bookmarkId),
  ],
);

export const reportReasonEnum = pgEnum("report_reason", REPORT_REASONS);

// Mistakes readers report on recipes. Nothing here says who sent one.
export const recipe_reports = createTable(
  "recipe_report",
  {
    id: serial("id").primaryKey(),
    recipeId: integer("recipe_id").notNull(),
    reason: reportReasonEnum("reason"),
    message: varchar("message", { length: 500 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    // Open until set
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (report) => [
    foreignKey({
      name: "recipe_report_recipe_id_fk",
      columns: [report.recipeId],
      foreignColumns: [recipes.id],
    }).onDelete("cascade"),
    index("recipe_report_recipe_idx").on(report.recipeId),
  ],
);

export const eventTypeEnum = pgEnum("event_type", [
  "view",
  "engaged",
  "print",
  "share",
  "copy",
  "search",
]);

export const eventEntityTypeEnum = pgEnum("event_entity_type", [
  "recipe",
  "article",
]);

// Polymorphic: entityId points at recipes or articles depending on
// entityType, so there is no foreign key. Search events have no entity.
// visitorHash is a salted hash of the IP that rotates daily, so
// raw IPs are never stored and visitors can't be linked across days.
export const events = createTable(
  "event",
  {
    id: serial("id").primaryKey(),
    type: eventTypeEnum("type").notNull(),
    entityType: eventEntityTypeEnum("entity_type"),
    entityId: integer("entity_id"),
    userId: text("user_id").references(() => users.id),
    visitorHash: varchar("visitor_hash", { length: 64 }),
    source: varchar("source", { length: 128 }),
    meta: jsonb("meta").$type<EventMeta>(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (event) => [
    index("event_entity_idx").on(
      event.entityType,
      event.entityId,
      event.createdAt,
    ),
    index("event_type_created_at_idx").on(event.type, event.createdAt),
    index("event_user_idx").on(event.userId, event.createdAt),
    // For the daily cron that anonymizes old events
    index("event_identified_created_at_idx")
      .on(event.createdAt)
      .where(
        sql`${event.userId} IS NOT NULL OR ${event.visitorHash} IS NOT NULL`,
      ),
  ],
);

const recipeViews = sql`${events} WHERE ${events.type} = 'view' AND ${events.entityType} = 'recipe' AND ${events.entityId} IS NOT NULL`;

// Materialized views refreshed by the daily events cron, so home sections and
// "also viewed" don't aggregate the ever-growing events table on every render.
// Their unique indexes (needed for REFRESH ... CONCURRENTLY) live in a custom
// migration, since drizzle can't declare indexes on views.
export const recipeViewStats = pgMaterializedView(
  "easy-and-tasty_recipe_view_stats",
  {
    recipeId: integer("recipe_id").notNull(),
    views: integer("views").notNull(),
    recentViews: integer("recent_views").notNull(),
  },
).as(sql`
  SELECT ${events.entityId} AS recipe_id,
    CAST(COUNT(*) AS int) AS views,
    CAST(COUNT(*) FILTER (WHERE ${events.createdAt} >= now() - interval '7 days') AS int) AS recent_views
  FROM ${recipeViews}
  GROUP BY ${events.entityId}
`);

// Recipes opened by the same visitors (same day, or same account) as each
// recipe in the last 90 days. Visitor hashes rotate daily and identities are
// removed after 90 days, so matching on either is bounded in time.
export const recipeCoViews = pgMaterializedView(
  "easy-and-tasty_recipe_co_views",
  {
    recipeId: integer("recipe_id").notNull(),
    otherRecipeId: integer("other_recipe_id").notNull(),
    viewers: integer("viewers").notNull(),
  },
).as(sql`
  WITH viewer AS (
    SELECT DISTINCT ${events.entityId} AS recipe_id, ${events.userId} AS user_id, ${events.visitorHash} AS visitor_hash
    FROM ${recipeViews}
      AND (${events.userId} IS NOT NULL OR ${events.visitorHash} IS NOT NULL)
  ), recent AS (
    SELECT DISTINCT ${events.entityId} AS recipe_id, ${events.userId} AS user_id, ${events.visitorHash} AS visitor_hash
    FROM ${recipeViews}
      AND ${events.createdAt} >= now() - interval '90 days'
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
`);

export type EventMeta = {
  channel?: "copy_link" | "facebook" | "twitter";
  term?: string;
  resultCount?: number;
  utmMedium?: string;
  utmCampaign?: string;
};

export const audit_log = createTable(
  "audit_log",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    action: varchar("action", { length: 128 }).notNull(),
    entityType: varchar("entity_type", { length: 32 }).notNull(),
    entityId: varchar("entity_id", { length: 128 }),
    summary: jsonb("summary").$type<AuditSummary>(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (entry) => [
    index("audit_log_created_at_idx").on(entry.createdAt),
    index("audit_log_user_idx").on(entry.userId, entry.createdAt),
    index("audit_log_entity_idx").on(entry.entityType, entry.createdAt),
  ],
);

export type AuditSummary = Record<string, string | number | number[]>;

export const recipe_categories = createTable(
  "recipe_category",
  {
    id: serial("id").primaryKey(),
    categoryId: integer("category_id").notNull(),
    recipeId: integer("recipe_id").notNull(),
  },
  (link) => [
    foreignKey({
      name: "recipe_category_category_id_fk",
      columns: [link.categoryId],
      foreignColumns: [categories.id],
    }),
    foreignKey({
      name: "recipe_category_recipe_id_fk",
      columns: [link.recipeId],
      foreignColumns: [recipes.id],
    }),
    uniqueIndex("recipe_category_category_recipe_idx").on(
      link.categoryId,
      link.recipeId,
    ),
    index("recipe_category_recipe_idx").on(link.recipeId),
  ],
);

export const recipe_cuisines = createTable(
  "recipe_cuisine",
  {
    id: serial("id").primaryKey(),
    cuisineId: integer("cuisine_id").notNull(),
    recipeId: integer("recipe_id").notNull(),
  },
  (link) => [
    foreignKey({
      name: "recipe_cuisine_cuisine_id_fk",
      columns: [link.cuisineId],
      foreignColumns: [cuisines.id],
    }),
    foreignKey({
      name: "recipe_cuisine_recipe_id_fk",
      columns: [link.recipeId],
      foreignColumns: [recipes.id],
    }),
    uniqueIndex("recipe_cuisine_cuisine_recipe_idx").on(
      link.cuisineId,
      link.recipeId,
    ),
    index("recipe_cuisine_recipe_idx").on(link.recipeId),
  ],
);

// Derived from the recipe's ingredient list on every save. The ingredients
// themselves live in code, so they are referenced by slug.
export const recipe_ingredients = createTable(
  "recipe_ingredient",
  {
    recipeId: integer("recipe_id").notNull(),
    ingredient: varchar("ingredient", { length: 64 }).notNull(),
    // False for staples (salt), traces (chicken in chicken stock) and garnishes
    main: boolean("main").notNull(),
  },
  (link) => [
    primaryKey({
      name: "recipe_ingredient_pk",
      columns: [link.recipeId, link.ingredient],
    }),
    foreignKey({
      name: "recipe_ingredient_recipe_id_fk",
      columns: [link.recipeId],
      foreignColumns: [recipes.id],
    }).onDelete("cascade"),
    index("recipe_ingredient_ingredient_idx").on(link.ingredient),
  ],
);

export const categories = createTable("category", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull().unique(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  description: varchar("description", { length: 256 }).notNull(),
  publishedAt: timestamp("publishedAt", { withTimezone: true }),
});

export const cuisines = createTable("cuisine", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull().unique(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  description: varchar("description", { length: 256 }).notNull(),
  publishedAt: timestamp("publishedAt", { withTimezone: true }),
});

export const articles = createTable(
  "article",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 256 }).notNull().unique(),
    image: varchar("image", { length: 1024 }),
    slug: varchar("slug", { length: 256 }).notNull().unique(),
    description: varchar("description", { length: 1024 }).notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updatedAt", { withTimezone: true }),
    publishedAt: timestamp("publishedAt", { withTimezone: true }),
  },
  (article) => [
    index("article_published_created_at_idx")
      .on(article.createdAt)
      .where(sql`"publishedAt" IS NOT NULL`),
  ],
);

export const menus = createTable("menu", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull().unique(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  description: varchar("description", { length: 1024 }).notNull(),
  image: varchar("image", { length: 1024 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }),
  publishedAt: timestamp("publishedAt", { withTimezone: true }),
});

export const courseEnum = pgEnum("course", COURSES);

export const menu_recipes = createTable(
  "menu_recipe",
  {
    menuId: integer("menu_id").notNull(),
    recipeId: integer("recipe_id").notNull(),
    course: courseEnum("course").notNull(),
    position: smallint("position").notNull(),
  },
  (item) => [
    primaryKey({
      name: "menu_recipe_pk",
      columns: [item.menuId, item.recipeId],
    }),
    foreignKey({
      name: "menu_recipe_menu_id_fk",
      columns: [item.menuId],
      foreignColumns: [menus.id],
    }).onDelete("cascade"),
    foreignKey({
      name: "menu_recipe_recipe_id_fk",
      columns: [item.recipeId],
      foreignColumns: [recipes.id],
    }).onDelete("cascade"),
    index("menu_recipe_recipe_idx").on(item.recipeId),
  ],
);

export const staticPageTypeEnum = pgEnum("staticPageType", [
  "home",
  "categories",
  "cuisines",
  "recipes",
  "articles",
  "menus",
]);

export const seo = createTable("seo", {
  pageType: staticPageTypeEnum("staticPageType").notNull().unique(),
  title: varchar("title", { length: 256 }).notNull(),
  description: varchar("description", { length: 256 }).notNull(),
  image: varchar("image", { length: 1024 }),
});

export const configTypeEnum = pgEnum("configTypeEnum", [
  "header_navigation",
  "home_page",
  "newsletter",
  "newsletter_broadcast",
]);

export const config = createTable("config", {
  configType: configTypeEnum("configType").notNull().unique(),
  data: json("data").notNull(),
});

export const rateLimits = createTable("rate_limit", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const emailTypeEnum = pgEnum("email_type", EMAIL_TYPES);
export const emailStatusEnum = pgEnum("email_status", EMAIL_STATUSES);

export const emailLog = createTable(
  "email_log",
  {
    id: serial("id").primaryKey(),
    type: emailTypeEnum("type").notNull(),
    recipient: varchar("recipient", { length: 256 }).notNull(),
    subject: varchar("subject", { length: 256 }).notNull(),
    status: emailStatusEnum("status").notNull(),
    error: text("error"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
  },
  (log) => [
    index("email_log_created_at_idx").on(log.createdAt),
    index("email_log_recipient_lower_idx").on(sql`lower(${log.recipient})`),
  ],
);

export const accounts = createTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({ columns: [account.provider, account.providerAccountId] }),
    index("account_user_idx").on(account.userId),
  ],
);

export const sessions = createTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { withTimezone: true }).notNull(),
});

export const verificationTokens = createTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { withTimezone: true }).notNull(),
  },
  (verificationToken) => [
    primaryKey({
      columns: [verificationToken.identifier, verificationToken.token],
    }),
  ],
);

export const authenticators = createTable(
  "authenticator",
  {
    credentialID: text("credentialID").notNull().unique(),
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    providerAccountId: text("providerAccountId").notNull(),
    credentialPublicKey: text("credentialPublicKey").notNull(),
    counter: integer("counter").notNull(),
    credentialDeviceType: text("credentialDeviceType").notNull(),
    credentialBackedUp: boolean("credentialBackedUp").notNull(),
    transports: text("transports"),
  },
  (authenticator) => [
    primaryKey({ columns: [authenticator.userId, authenticator.credentialID] }),
  ],
);
