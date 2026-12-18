const WORDS_PER_MINUTE = 200;

/** Whole minutes to read `text`, at least 1 */
export const readingMinutes = (text: string) => {
  const words =
    text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};
