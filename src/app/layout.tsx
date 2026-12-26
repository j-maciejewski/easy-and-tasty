import { ServiceWorkerRegistration } from "@/components/app";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_THEME_COLOR,
  APP_THEME_COLOR_DARK,
} from "@/constants/site";
import { ThemeProvider, ThemeScript } from "@/context";
import { env } from "@/env";
import { DEFAULT_OG_IMAGE } from "@/lib/metadata";
import "@/styles/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Metadata, Viewport } from "next";

import { bricolage, geistSans } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(env.APP_URL),
  title: APP_NAME,
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  // Lets Google show full-size photos in results and Discover
  robots: { "max-image-preview": "large" },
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
      className={`${geistSans.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="overflow-x-hidden!">
        <ThemeProvider>
          {children}
          <ServiceWorkerRegistration />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
