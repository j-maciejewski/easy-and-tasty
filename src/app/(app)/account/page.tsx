import { Metadata } from "next";

import { Breadcrumbs, PageHeading } from "@/components/app";
import { Path } from "@/config/paths";
import { APP_NAME } from "@/constants/site";
import { TRPCReactProvider } from "@/trpc/react";

import { AccountSettings } from "./AccountSettings";

export const metadata: Metadata = {
  title: `Your account - ${APP_NAME}`,
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <>
      <Breadcrumbs
        paths={[{ label: "Your account", href: Path.ACCOUNT }]}
        structuredData={false}
      />
      <div className="w-full">
        <PageHeading title="Your account" />
        <TRPCReactProvider>
          <AccountSettings />
        </TRPCReactProvider>
      </div>
    </>
  );
}
