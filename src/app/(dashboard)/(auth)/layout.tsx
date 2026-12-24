import type { Metadata } from "next";
import { Suspense } from "react";

import { ToggleThemeButton } from "@/components/app";
import { AuthDataProvider } from "@/context";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ({ children }: React.PropsWithChildren) {
  return (
    <AuthDataProvider>
      <ToggleThemeButton className="absolute top-2 right-2" />
      <main className="bg-sidebar flex min-h-dvh flex-col items-center justify-center px-4 py-12">
        <Suspense>{children}</Suspense>
      </main>
    </AuthDataProvider>
  );
}
