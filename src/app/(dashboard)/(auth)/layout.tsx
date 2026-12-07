import { Suspense } from "react";

import { ToggleThemeButton } from "@/components/dashboard/ToggleThemeButton";
import { AuthDataProvider } from "@/context/AuthDataProvider";

export default function ({ children }: React.PropsWithChildren) {
  return (
    <AuthDataProvider>
      <ToggleThemeButton className="absolute top-2 right-2" />
      <div className="bg-sidebar flex min-h-dvh flex-col items-center justify-center px-4 py-12">
        <Suspense>{children}</Suspense>
      </div>
    </AuthDataProvider>
  );
}
