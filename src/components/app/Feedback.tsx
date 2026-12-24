"use client";

import dynamic from "next/dynamic";
import { type ReactNode, useState } from "react";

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

const ArticleComments = dynamic(() =>
  import("./Comments").then(
    (mod) => mod.ArticleComments,
    () => LoadFailed,
  ),
);

const NearViewport = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const ref = useLoadMore(() => setVisible(true), !visible);

  return (
    // Reserves the height of the smallest loaded state (signed out, no comments)
    <div ref={ref} id="comments" className="min-h-96 scroll-mt-24 print:hidden">
      {visible && children}
    </div>
  );
};

export const RecipeFeedback = ({ recipeId }: { recipeId: number }) => (
  <NearViewport>
    <RateRecipe recipeId={recipeId} />
    <RecipeComments recipeId={recipeId} />
  </NearViewport>
);

export const ArticleFeedback = ({ articleId }: { articleId: number }) => (
  <NearViewport>
    <ArticleComments articleId={articleId} />
  </NearViewport>
);
