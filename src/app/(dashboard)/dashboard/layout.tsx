import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

import { Header, Sidebar } from "@/components/dashboard";
import { SidebarProvider, Toaster } from "@/components/ui";
import { Path } from "@/config/paths";
import { APP_NAME } from "@/constants/site";
import {
  CategoriesProvider,
  CuisinesProvider,
  NextAuthProvider,
  PaginationProvider,
} from "@/context";
import { env } from "@/env";
import { authOptions } from "@/lib/auth";
import { isStaff } from "@/lib/roles";
import { api } from "@/trpc/server";

export const metadata: Metadata = {
  title: `Dashboard - ${APP_NAME}`,
  robots: { index: false, follow: false },
  icons: {
    icon:
      env.NODE_ENV === "development"
        ? "/favicon-dashboard-local.png"
        : "/favicon-dashboard.png",
  },
};

// Every dashboard page depends on the session, so there is no useful static
// shell to prerender: block on it instead of streaming.
export const instant = false;

export default async function ({ children }: React.PropsWithChildren) {
  const session = await getServerSession(authOptions);

  if (!session) redirect(Path.LOGIN);
  // The proxy reads the role from the cookie, which can predate a demotion
  if (!isStaff(session.user.role)) redirect(Path.HOME);

  const categories = api.authorized.category.getCategories();
  const cuisines = api.authorized.cuisine.getCuisines();

  return (
    <NextAuthProvider session={session}>
      <SidebarProvider>
        <div className="flex h-svh w-full overflow-hidden">
          <Sidebar />
          {/* relative: absolute children (sr-only text) would otherwise escape the pane and make the page scroll too */}
          <div className="bg-background relative flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto md:my-2 md:mr-2 md:rounded-xl md:border md:shadow-xs">
            <Header />
            <main className="mx-auto w-full max-w-screen-2xl flex-1 px-6 py-8">
              <Suspense>
                <CategoriesProvider categories={categories}>
                  <CuisinesProvider cuisines={cuisines}>
                    <PaginationProvider>{children}</PaginationProvider>
                  </CuisinesProvider>
                </CategoriesProvider>
              </Suspense>
            </main>
          </div>
        </div>
        <Toaster richColors />
      </SidebarProvider>
    </NextAuthProvider>
  );
}
