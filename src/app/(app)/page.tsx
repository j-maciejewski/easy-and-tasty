import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import {
  RecipesGroupPreview,
  SectionHeading,
  TaxonomyGrid,
} from "@/components/app";
import { Path } from "@/config/paths";
import type { HomeSection } from "@/constants";
import {
  getCategories,
  getCuisines,
  getHomeSections,
  getSeoMetadata,
} from "@/lib/data";

import { loadSectionFeeds, renderFeedSection } from "./sections";

export const generateMetadata = () => getSeoMetadata("home", "Home", "");

const ctaToneClasses: Record<"tomato" | "sage" | "amber", string> = {
  tomato: "bg-primary text-primary-foreground",
  sage: "bg-basil text-white",
  amber: "bg-saffron text-ink",
};

export default async function () {
  const homeSections = await getHomeSections();

  const usesTaxonomy = (taxonomy: "categories" | "cuisines") =>
    homeSections.some(
      (section) =>
        (section.type === "taxonomy_grid" ||
          section.type === "recipes_group") &&
        section.taxonomy === taxonomy,
    );

  const [categories, cuisines, feeds] = await Promise.all([
    usesTaxonomy("categories") ? getCategories() : [],
    usesTaxonomy("cuisines") ? getCuisines() : [],
    loadSectionFeeds(homeSections),
  ]);

  const taxonomyItems = { categories, cuisines };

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
                <p className="mt-3 max-w-xl text-lg opacity-85">
                  {section.subtitle}
                </p>
              )}
            </div>
            <Link
              href={Path.ALL_RECIPES}
              className="bg-card text-foreground hover:bg-card/90 inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors"
            >
              Browse all recipes
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </section>
        );
      case "taxonomy_grid": {
        const items = taxonomyItems[section.taxonomy].slice(0, section.limit);
        if (!items.length) return null;

        return (
          <div key={section.id} className="flex flex-col">
            <SectionHeading
              heading={section.heading}
              subheading={section.subheading}
            />
            <TaxonomyGrid items={items} basePath={`/${section.taxonomy}`} />
          </div>
        );
      }
      case "recipes_group": {
        const group = taxonomyItems[section.taxonomy].find(
          ({ slug }) => slug === section.slug,
        );
        if (!group) return null;

        return section.taxonomy === "cuisines" ? (
          <RecipesGroupPreview key={section.id} cuisine={group} />
        ) : (
          <RecipesGroupPreview key={section.id} category={group} />
        );
      }
      default:
        return renderFeedSection(section, index, feeds, {
          banner: "first:-mt-4",
          grid: "grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
        });
    }
  }

  return (
    <div className="flex w-full grow flex-col gap-14 md:gap-20">
      {homeSections.map(renderSection)}
    </div>
  );
}
