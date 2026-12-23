"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { LoadFailed } from "./LoadFailed";
import { useLoadMore } from "./useLoadMore";

// Below the fold, so their code (tRPC hooks, session, auth dialog) loads only
// as the reader scrolls towards them
const RateRecipe = dynamic(() =>
  import("./RateRecipe").then(
    (mod) => mod.RateRecipe,
    () => LoadFailed,
  ),
);
const RecipeComments = dynamic(() =>
  import("./Comments").then(
    (mod) => mod.RecipeComments,
    () => LoadFailed,
  ),
);

export const RecipeFeedback = ({ recipeId }: { recipeId: number }) => {
  const [visible, setVisible] = useState(false);
  const ref = useLoadMore(() => setVisible(true), !visible);

  return (
    // Reserves the height of the smallest loaded state (signed out, no comments)
    <div ref={ref} id="comments" className="min-h-96 scroll-mt-24 print:hidden">
      {visible && (
        <>
          <RateRecipe recipeId={recipeId} />
          <RecipeComments recipeId={recipeId} />
        </>
      )}
    </div>
  );
};
