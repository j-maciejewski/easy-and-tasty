import { Toaster } from "sonner";

import { Footer } from "@/components/app/Footer";
import { Header } from "@/components/app/Header/Header";
import { AuthDataProvider } from "@/context/AuthDataProvider";
import { getNavigation } from "@/lib/data";

export default async function ({ children }: React.PropsWithChildren) {
  const navigation = (await getNavigation()) as HeaderNavigation;

  return (
    <div data-view="app" className="flex flex-col items-center justify-center">
      <a
        href="#main"
        className="focus:bg-primary focus:text-primary-foreground focus:ring-ring/50 sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-md focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg focus:ring-[3px] focus:outline-none"
      >
        Skip to content
      </a>
      <AuthDataProvider>
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
          <Header navigation={navigation} />

          <main
            id="main"
            tabIndex={-1}
            className="flex w-full grow flex-col outline-none max-md:mt-16"
          >
            <div className="width-content mx-auto flex w-full grow flex-col px-4 pt-4 pb-16">
              {children}
            </div>
          </main>
        </div>

        <Footer />
      </AuthDataProvider>
      <Toaster position="bottom-center" richColors />
    </div>
  );
}
