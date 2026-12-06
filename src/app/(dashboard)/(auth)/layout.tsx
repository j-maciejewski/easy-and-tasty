import { Suspense } from "react";

import { ToggleThemeButton } from "@/components/dashboard/ToggleThemeButton";
import { AuthDataProvider } from "@/context/AuthDataProvider";

export default function ({ children }: React.PropsWithChildren) {
  return (
    <AuthDataProvider>
      <ToggleThemeButton className="absolute top-0.5 right-0.5" />
      <div className="bg-sidebar flex h-screen flex-col items-center justify-center">
        <Suspense>{children}</Suspense>
      </div>
    </AuthDataProvider>
  );
}
