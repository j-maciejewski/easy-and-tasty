"use client";

import Autoplay from "embla-carousel-autoplay";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

import {
  RecipeCardFull,
  type RecipeCardProps,
} from "@/components/app/RecipeCards";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const autoplay = () =>
  Autoplay({
    delay: 6000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
  });

export const EmblaRecipesCarousel = ({
  recipes,
  priority = false,
}: {
  recipes: RecipeCardProps["recipe"][];
  /** Load the first slide's image eagerly at high priority */
  priority?: boolean;
}) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [plugins] = useState(() => [autoplay()]);
  const [paused, setPaused] = useState(false);

  const onApi = (api: CarouselApi) => {
    setApi(api);
    api?.on("select", () => {
      setSelected(api.selectedScrollSnap());
      // The slide left behind turns inert, which would drop focus out of the
      // carousel and stop the arrow keys from working
      const track = api.containerNode();
      if (track.contains(document.activeElement)) {
        track.tabIndex = -1;
        track.focus({ preventScroll: true });
      }
    });
  };

  // Neighbouring slides sit inside an overflow-hidden track, so lazy images
  // would only start loading mid-transition and pop in.
  const isNear = (index: number) => {
    const distance = Math.abs(index - selected);
    return Math.min(distance, recipes.length - distance) <= 1;
  };

  return (
    <div className="space-y-4">
      <Carousel
        className="overflow-hidden rounded-3xl"
        opts={{
          duration: 30,
          loop: true,
          breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
        }}
        // Removed rather than stopped while paused: the plugin restarts itself
        // on mouse leave, focus out and pointer up
        plugins={paused ? [] : plugins}
        setApi={onApi}
      >
        <CarouselContent className="outline-none">
          {recipes.map((recipe, index) => (
            <CarouselItem
              key={recipe.id}
              className="md:py-1"
              inert={index !== selected}
            >
              <RecipeCardFull
                recipe={recipe}
                priority={priority && index === 0}
                loading={api && isNear(index) ? "eager" : "lazy"}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 max-md:hidden" />
        <CarouselNext className="right-4 max-md:hidden" />
      </Carousel>
      {recipes.length > 1 && (
        <div className="flex items-center justify-center">
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
            className="text-foreground/70 hover:text-foreground p-2 motion-reduce:hidden"
          >
            {paused ? (
              <Play className="size-4" aria-hidden />
            ) : (
              <Pause className="size-4" aria-hidden />
            )}
          </button>
          {recipes.map((recipe, index) => (
            <button
              key={recipe.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === selected}
              onClick={() => {
                api?.scrollTo(index);
                api?.plugins().autoplay?.reset();
              }}
              className="group p-2"
            >
              <span
                className={cn(
                  "bg-foreground/20 group-hover:bg-foreground/40 block h-2 w-2 rounded-full transition-[width,background-color] duration-300",
                  index === selected && "bg-foreground/70 w-6",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
