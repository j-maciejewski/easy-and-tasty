import { ServiceWorkerRegistration } from "@/components/app";
import { TooltipProvider } from "@/components/ui";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_THEME_COLOR,
  APP_THEME_COLOR_DARK,
} from "@/consts";
import { NextAuthProvider, ThemeProvider, ThemeScript } from "@/context";
import { env } from "@/env";
import { DEFAULT_OG_IMAGE } from "@/lib/metadata";
import { TRPCReactProvider } from "@/trpc/react";
import "@/styles/globals.css";
import { Metadata, Viewport } from "next";

import { bricolage, geistMono, geistSans } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(env.APP_URL),
  title: APP_NAME,
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  icons: {
    icon:
      env.NODE_ENV === "development" ? "/favicon-local.png" : "/favicon.png",
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: APP_NAME,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: { url: DEFAULT_OG_IMAGE },
  },
  twitter: {
    card: "summary",
    images: [DEFAULT_OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: APP_THEME_COLOR },
    { media: "(prefers-color-scheme: dark)", color: APP_THEME_COLOR_DARK },
  ],
};

export default function ({ children }: React.PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="overflow-x-hidden!">
        <ThemeProvider>
          <NextAuthProvider refetchOnWindowFocus={false}>
            <TRPCReactProvider>
              <TooltipProvider delayDuration={300} disableHoverableContent>
                {children}
                <ServiceWorkerRegistration />
              </TooltipProvider>
            </TRPCReactProvider>
          </NextAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
