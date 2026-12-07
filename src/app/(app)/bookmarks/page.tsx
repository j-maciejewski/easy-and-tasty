import { Metadata } from "next";

import { APP_NAME } from "@/consts";

import { BookmarksList } from "./BookmarksList";

export const metadata: Metadata = {
  title: `Saved recipes - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function BookmarksPage() {
  return <BookmarksList />;
}
