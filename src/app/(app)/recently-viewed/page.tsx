import { Metadata } from "next";

import { APP_NAME } from "@/consts";

import { RecentlyViewedList } from "./RecentlyViewedList";

export const metadata: Metadata = {
  title: `Recently viewed - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function RecentlyViewedPage() {
  return <RecentlyViewedList />;
}
