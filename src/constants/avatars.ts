/** Emojis a user can pick as their avatar, with the names screen readers announce. */
export const AVATARS = {
  "🍳": "Fried egg",
  "🍕": "Pizza",
  "🍝": "Spaghetti",
  "🍜": "Noodles",
  "🍣": "Sushi",
  "🌮": "Taco",
  "🍔": "Burger",
  "🥗": "Salad",
  "🥐": "Croissant",
  "🥞": "Pancakes",
  "🧀": "Cheese",
  "🍄": "Mushroom",
  "🥑": "Avocado",
  "🍅": "Tomato",
  "🥕": "Carrot",
  "🌶️": "Chilli",
  "🍋": "Lemon",
  "🍓": "Strawberry",
  "🍉": "Watermelon",
  "🍰": "Cake",
  "🍩": "Doughnut",
  "🍪": "Cookie",
  "🍦": "Ice cream",
  "☕": "Coffee",
} as const;

export type AvatarEmoji = keyof typeof AVATARS;

export const AVATAR_EMOJIS = Object.keys(AVATARS) as AvatarEmoji[];

/** Shown until the user picks one */
export const DEFAULT_AVATAR: AvatarEmoji = "🍳";
