import { Metadata } from "next";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { APP_NAME } from "@/consts";

import { RecentlyViewedList } from "./RecentlyViewedList";

export const metadata: Metadata = {
  title: `Recently viewed - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function RecentlyViewedPage() {
  return (
    <>
      <Breadcrumbs
        paths={[
          { label: "Recently viewed", href: "/recently-viewed", active: true },
        ]}
        structuredData={false}
      />
      <RecentlyViewedList />
    </>
  );
}
