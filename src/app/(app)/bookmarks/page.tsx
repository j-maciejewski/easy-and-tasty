import { Metadata } from "next";

import { Breadcrumbs } from "@/components/app";
import { APP_NAME } from "@/constants/site";
import { TRPCReactProvider } from "@/trpc/react";

import { BookmarksList } from "./BookmarksList";

export const metadata: Metadata = {
  title: `Saved recipes - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function BookmarksPage() {
  return (
    <>
      <Breadcrumbs
        paths={[{ label: "Saved recipes", href: "/bookmarks", active: true }]}
        structuredData={false}
      />
      <TRPCReactProvider>
        <BookmarksList />
      </TRPCReactProvider>
    </>
  );
}
