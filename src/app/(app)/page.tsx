import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { cardGridClassName, JsonLd } from "@/components/app";
import { Path } from "@/config/paths";
import type { HomeSection } from "@/constants";
import { getHomeSections, getSeoMetadata } from "@/lib/data";
import { getWebSiteStructuredData } from "@/lib/structuredData";

import { loadSectionFeeds, renderFeedSection } from "./sections";

export const generateMetadata = () =>
  getSeoMetadata("home", "Home cooking recipes", "");

const ctaToneClasses: Record<"tomato" | "sage" | "amber", string> = {
  tomato: "bg-banner text-white",
  sage: "bg-basil text-white",
  amber: "bg-saffron text-ink",
};

export default async function () {
  const homeSections = await getHomeSections();

  const feeds = await loadSectionFeeds(homeSections);

  function renderSection(section: HomeSection, index: number) {
    switch (section.type) {
      case "cta":
        return (
          <section
            key={section.id}
            className={clsx(
              "flex flex-col gap-6 rounded-3xl px-6 py-10 md:flex-row md:items-end md:justify-between md:px-12 md:py-14",
              ctaToneClasses[section.tone],
            )}
          >
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-medium tracking-[-0.01em] md:text-5xl md:tracking-[-0.02em]">
                {section.title}
              </h2>
              {section.subtitle && (
                <p className="mt-3 max-w-xl text-lg">{section.subtitle}</p>
              )}
            </div>
            <Link
              href={Path.ALL_RECIPES}
              className="text-ink inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-6 text-[0.9375rem] font-medium transition-colors hover:bg-white/90"
            >
              Browse all recipes
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </section>
        );
      default:
        return renderFeedSection(section, index, feeds, {
          banner: "first:-mt-4",
          grid: cardGridClassName,
        });
    }
  }

  return (
    <>
      <JsonLd data={getWebSiteStructuredData()} />
      <h1 className="sr-only">Easy and Tasty</h1>
      <h2 className="sr-only">Featured</h2>
      <div className="flex w-full grow flex-col gap-14 md:gap-20">
        {homeSections.map(renderSection)}
      </div>
    </>
  );
}
