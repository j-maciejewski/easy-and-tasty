import { getArticlesFeaturing } from "@/lib/data";

import { ArticlesList } from "./ArticlesList";

interface FeaturedInProps {
  recipe: { id: number; slug: string };
  className?: string;
}

export const FeaturedIn = async ({ recipe, className }: FeaturedInProps) => {
  const articles = await getArticlesFeaturing(recipe);

  if (!articles.length) return null;

  return (
    <ArticlesList
      heading="Featured in"
      articles={articles}
      className={className}
    />
  );
};
