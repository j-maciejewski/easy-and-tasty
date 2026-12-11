import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  // Headings swap in from the metric-matched fallback; not preloading keeps
  // this 40 KB file from competing with the LCP image on slow connections
  preload: false,
});

// Latin subset from Google Fonts instead of the `geist` package's full
// variable font (68 KB) to cut bytes competing with the LCP image
export const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

// Only cooking times, servings and ratings use it, so it isn't preloaded
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  preload: false,
});
