/** Handlers that fetch a button's lazily loaded code as soon as it is about to be used */
export const preloadOnIntent = (load: () => Promise<unknown>) => {
  // A failed fetch is retried, and reported, when the part is rendered
  const preload = () => void load().catch(() => {});
  return { onPointerEnter: preload, onFocus: preload, onTouchStart: preload };
};
