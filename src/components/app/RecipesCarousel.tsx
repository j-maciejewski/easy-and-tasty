"use client";

import Autoplay from "embla-carousel-autoplay";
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

export const RecipesCarousel = ({
  recipes,
}: {
  recipes: RecipeCardProps["recipe"][];
}) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [plugins] = useState(() => [autoplay()]);

  const onApi = (api: CarouselApi) => {
    setApi(api);
    api?.on("select", () => setSelected(api.selectedScrollSnap()));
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
        opts={{ duration: 30, loop: true }}
        plugins={plugins}
        setApi={onApi}
      >
        <CarouselContent>
          {recipes.map((recipe, index) => (
            <CarouselItem key={recipe.id} className="md:py-1">
              <RecipeCardFull
                recipe={recipe}
                loading={api && isNear(index) ? "eager" : "lazy"}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 max-md:hidden" />
        <CarouselNext className="right-4 max-md:hidden" />
      </Carousel>
      {recipes.length > 1 && (
        <div className="flex justify-center">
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
