export const APP_NAME = "Easy and Tasty";
export const APP_DESCRIPTION =
  "Delicious recipes for every occasion. Find your next favorite meal!";
/** Calls one tRPC request can hold: the client splits larger batches, the server refuses them */
export const MAX_BATCH_SIZE = 20;

// Column length in src/server/db/schema.ts
export const COLLECTION_NAME_MAX = 64;

// Match the app --background colours; used for the PWA splash screen and browser UI
export const APP_THEME_COLOR = "#ffffff";
export const APP_THEME_COLOR_DARK = "#171a16";

// Public inbox shown on the contact, FAQ and privacy pages
export const CONTACT_EMAIL = "hello@easyandtasty.com";

/** Length of a user's own name, checked by forms and the server */
export const USER_NAME_MIN = 2;
export const USER_NAME_MAX = 80;
