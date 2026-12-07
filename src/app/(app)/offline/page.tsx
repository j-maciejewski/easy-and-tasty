import { Metadata } from "next";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { PageHeading } from "@/components/app/PageHeading";
import { APP_NAME } from "@/consts";

import { OfflineRecipes } from "./OfflineRecipes";

export const metadata: Metadata = {
  title: `Available offline - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "Available offline", href: "/offline", active: true }]}
        structuredData={false}
      />
      <PageHeading
        title="Available offline"
        description="Recipes you've opened or saved on this device. They open without a connection."
      />
      <OfflineRecipes />
    </div>
  );
}
