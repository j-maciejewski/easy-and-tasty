"use client";

import Autoplay from "embla-carousel-autoplay";

import {
  RecipeCardFull,
  type RecipeCardProps,
} from "@/components/app/RecipeCards";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui";

export const RecipesCarousel = ({
  recipes,
}: {
  recipes: RecipeCardProps["recipe"][];
}) => (
  <Carousel
    className="overflow-hidden rounded-3xl"
    opts={{ duration: 75, loop: true }}
    plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
  >
    <CarouselContent>
      {recipes.map((recipe) => (
        <CarouselItem key={recipe.id} className="md:py-1">
          <RecipeCardFull recipe={recipe} />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious className="left-4 max-md:hidden" />
    <CarouselNext className="right-4 max-md:hidden" />
  </Carousel>
);
