"use client";

import { Pause } from "lucide-react";
import {
  lazy,
  Suspense,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  RecipeCardFull,
  type RecipeCardProps,
} from "@/components/app/RecipeCards";
import { cn } from "@/lib/utils";

const EmblaCarousel = lazy(() =>
  import("./EmblaRecipesCarousel").then(
    (m) => ({ default: m.EmblaRecipesCarousel }),
    // The plain row scrolls without embla
    () => ({
      default: ({ recipes }: Props) => (
        <ScrollableRow recipes={recipes} onNear={() => {}} />
      ),
    }),
  ),
);

type Props = {
  recipes: RecipeCardProps["recipe"][];
  /** Load the first slide's image eagerly at high priority */
  priority?: boolean;
};

/**
 * Below the fold, shows a native scrollable row with the carousel's exact
 * layout and swaps in embla when the row nears the viewport.
 */
export const RecipesCarousel = (props: Props) => {
  const [load, setLoad] = useState(props.priority);
  // A transition keeps the row on screen until the chunk has loaded
  const onNear = () => startTransition(() => setLoad(true));

  const row = <ScrollableRow recipes={props.recipes} onNear={onNear} />;
  return (
    <Suspense fallback={row}>
      {load ? <EmblaCarousel {...props} /> : row}
    </Suspense>
  );
};

const ScrollableRow = ({
  recipes,
  onNear,
}: {
  recipes: Props["recipes"];
  onNear: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // A busy browser delivers several changes at once, the latest one last
        if (!entries.at(-1)?.isIntersecting) return;
        observer.disconnect();
        onNear();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onNear]);

  return (
    <div ref={ref} className="space-y-4">
      <div
        className="overflow-hidden rounded-3xl"
        role="region"
        aria-roledescription="carousel"
      >
        <div className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              role="group"
              aria-roledescription="slide"
              className="w-full shrink-0 snap-start md:py-1"
            >
              <RecipeCardFull recipe={recipe} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      {recipes.length > 1 && (
        // Holds the slideshow controls' space so they don't shift the page in
        <div aria-hidden className="flex items-center justify-center">
          <Pause className="text-foreground/70 m-2 size-4 motion-reduce:hidden" />
          {recipes.map((recipe, index) => (
            <span key={recipe.id} className="p-2">
              <span
                className={cn(
                  "bg-foreground/20 block h-2 w-2 rounded-full",
                  index === 0 && "bg-foreground/70 w-6",
                )}
              />
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
