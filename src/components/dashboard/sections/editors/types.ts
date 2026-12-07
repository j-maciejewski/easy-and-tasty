import type { Dispatch, SetStateAction } from "react";

// Fields the shared section editors read and write. Both the page form and the
// home sections editor drafts are supersets of this shape.
export type SharedSectionDraft = {
  title?: string;
  text?: string;
  image?: string;
  href?: string;
  offset?: number;
  limit?: number;
  heading?: string;
  subheading?: string;
  recipeFeed?: {
    mode:
      | "random"
      | "most_recent"
      | "most_liked"
      | "most_viewed"
      | "most_bookmarked"
      | "trending"
      | "specific";
    recipeIds: number[];
    limit: number;
  };
  articleFeed?: {
    mode: "most_recent" | "specific";
    articleIds: number[];
    limit: number;
  };
};

export interface SectionEditorProps<T extends SharedSectionDraft> {
  draft: T;
  setDraft: Dispatch<SetStateAction<T | null>>;
}
