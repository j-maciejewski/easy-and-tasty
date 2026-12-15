import type { DefaultSession } from "next-auth";

import type { categories, cuisines, recipes, seo } from "@/server/db/schema";

declare global {
  // search_vector is a database-side index column, never sent to the client
  type Recipe = Omit<typeof recipes.$inferSelect, "searchVector">;
  type Seo = typeof seo.$inferSelect;
  type Category = typeof categories.$inferSelect;
  type Cuisine = typeof cuisines.$inferSelect;
  type CategoryWithCount = Category & { recipesCount: number };
  type CuisineWithCount = Cuisine & { recipesCount: number };

  type RecipeRatingOptions = {
    avgRating: number;
    ratingsCount: number;
  };

  type HeaderNavigation = {
    label: string;
    href?: string;
    sublinks?: { label: string; href: string }[];
  }[];

  type NavigationItem = {
    id: string;
    label: string;
    href?: string;
    children?: { id: string; label: string; href: string }[];
  };

  type DataColumn<T> = {
    label: string;
    render: (item: T) => React.ReactNode;
    sortKey?: string;
    hidden?: boolean;
  };
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: string;
    } & DefaultSession["user"];
  }

  interface User {
    role?: string;
    preferences?: string | null;
  }
}
