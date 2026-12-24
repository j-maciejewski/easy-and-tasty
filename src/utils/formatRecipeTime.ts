const HOUR = 60;
const DAY = 24 * HOUR;

/** "150 min" below 3 hours, then "3 h 45 min", and "2 days 20 min" from 2 days */
export const formatRecipeTime = (minutes: number) => {
  if (minutes < 3 * HOUR) return `${minutes} min`;

  const days = minutes < 2 * DAY ? 0 : Math.floor(minutes / DAY);
  const rest = minutes - days * DAY;

  return [
    days && `${days} days`,
    rest >= HOUR && `${Math.floor(rest / HOUR)} h`,
    rest % HOUR && `${rest % HOUR} min`,
  ]
    .filter(Boolean)
    .join(" ");
};
