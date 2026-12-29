export const preloadOnIntent = (load: () => Promise<unknown>) => {
  // A failed fetch is retried, and reported, when the part is rendered
  const preload = () => void load().catch(() => {});
  return { onPointerEnter: preload, onFocus: preload, onTouchStart: preload };
};
